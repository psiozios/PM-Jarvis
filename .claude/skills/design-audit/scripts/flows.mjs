#!/usr/bin/env node
/*
 * flows.mjs: replays what a person does on a page, with real key presses and clicks, and checks
 * what happened. Write the flows before a redesign, and run them after every design pass.
 *
 *   node flows.mjs my-flows.mjs
 *   node flows.mjs my-flows.mjs --only sort --out /tmp/shots
 *   node flows.mjs --selftest          run after any change to this script
 *
 * The flows file exports a list. Each flow gets a fresh page, eight at a time:
 *
 *   export const base = 'http://localhost:3001';
 *   export default [
 *     { name: 'Sort by keyboard', url: '/orders', width: 1440, ready: "count('tbody tr') > 0", steps: [
 *       'focus Sort', 'key Enter', 'key ArrowDown', 'key Enter',
 *       "is it re-sorted :: first('tbody th') === 'Order 4821'",
 *       "is the focus back on the button :: at().name.startsWith('Sort')",
 *     ] },
 *   ];
 *
 * Steps   key Tab, key Shift+Tab, key ArrowDown 3    real key presses
 *         type some words                            into whatever has the focus
 *         click NAME, focus NAME                     a control by its name or how the name starts,
 *                                                    or css=SELECTOR. click fails if it is covered
 *         until LABEL :: JS                          wait for it, 5 seconds at most, before the next step
 *         is LABEL :: JS                             pass or fail
 *         show LABEL :: JS                           print the value
 *         fake /api/things=refused                   answer in place of the server from now on:
 *                                                    refused, offline, slow (3 seconds late), never, a
 *                                                    status number, or JSON. "POST /api/things=refused"
 *                                                    covers one method, "fake off" ends it
 *         do JS, wait 400, shot NAME                 shot needs --out
 * In JS   at() what has the focus: { name, tag, role, ring, value }
 *         named(NAME) a control, first(SELECTOR) its text, count(SELECTOR), said() announcements
 * A flow can also set reduced: true, and fake: ['/api/things=never'] to start that way. Under 768 wide, clicks are taps.
 * Give a fake server a real delay, about 400ms. An instant answer hides a button that loses the
 * focus while it waits, and a dialog that opens after the person has moved on.
 *
 * It really clicks. Point it at a local or test copy with invented data, never at a live tool.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { openChrome, sleep } from './chrome.mjs';

const { values: opt, positionals } = parseArgs({
  allowPositionals: true,
  options: { only: { type: 'string' }, out: { type: 'string' }, at: { type: 'string', default: '8' }, selftest: { type: 'boolean' } },
});
const here = dirname(fileURLToPath(import.meta.url));
if (!positionals[0] && !opt.selftest) { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].replace(/^#!.*\n\/\*\n?/, '').replace(/^ \* ?/gm, '')); process.exit(1); }

/* Runs in the page. */
const helpers = () => {
  const text = (e) => (e?.textContent || '').replace(/\s+/g, ' ').trim();
  const nameOf = (e) => {
    const by = (e.getAttribute('aria-labelledby') || '').split(' ').filter(Boolean).map((i) => text(document.getElementById(i))).join(' ').trim();
    return (e.getAttribute('aria-label') || by || (e.labels?.length ? [...e.labels].map(text).join(' ') : '') || text(e) || e.getAttribute('placeholder') || e.getAttribute('title') || '').trim();
  };
  const visible = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const reachable = (e) => visible(e) && !e.closest('[aria-hidden="true"], [inert]');
  const named = (name) => {
    if (name.startsWith('css=')) return [...document.querySelectorAll(name.slice(4))].find(reachable);
    const all = [...document.querySelectorAll('a[href], button, input, select, textarea, summary, [role], [tabindex]')].filter(reachable);
    return all.find((e) => nameOf(e) === name) || all.find((e) => nameOf(e).startsWith(name) && !/^(dialog|region|group|list|listbox|navigation|main)$/.test(e.getAttribute('role') || ''));
  };
  const at = () => {
    const e = document.activeElement, c = getComputedStyle(e);
    return { name: nameOf(e).slice(0, 90), tag: e.tagName.toLowerCase(), role: e.getAttribute('role'), value: e.value ?? '', ring: (c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) > 0) || c.boxShadow !== 'none' };
  };
  const first = (selector) => text([...document.querySelectorAll(selector)].find(visible));
  const count = (selector) => [...document.querySelectorAll(selector)].filter(visible).length;
  const said = () => [...document.querySelectorAll('[role=status], [role=alert], [aria-live]')].map(text).filter(Boolean);
  const spot = (name) => {
    const e = named(name);
    if (!e) throw new Error(`nothing here is called "${name}"`);
    e.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, on = document.elementFromPoint(x, y);
    if (!on || !(e.contains(on) || on.contains(e))) throw new Error(`"${name}" is covered by ${on ? `<${on.tagName.toLowerCase()}> "${text(on).slice(0, 40)}"` : 'nothing it can reach'}`);
    return { x, y };
  };
  window.__flow = { named, at, first, count, said, spot };
};
// Handed to each step by name, so a function of the page's own called "count" cannot hide ours.
const GIVEN = '({ named, at, first, count, said, spot })';
const inPage = (js) => `(${GIVEN} => (${js.replace(/;\s*$/, '')}))(__flow)`;
/* The same, answered yes or no in the page: an element can't be handed back, only counted as a yes. */
const yes = (js) => `(async ${GIVEN} => !!(await (${js.replace(/;\s*$/, '')})))(__flow)`;

const codes = { Enter: 13, Tab: 9, Escape: 27, Space: 32, Backspace: 8, Delete: 46, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Home: 36, End: 35, PageUp: 33, PageDown: 34 };
const press = async (page, combo) => {
  const parts = combo.split('+'), key = parts.pop();
  const modifiers = parts.reduce((n, m) => n + { Alt: 1, Control: 2, Meta: 4, Shift: 8 }[m], 0);
  const text = key === 'Enter' ? '\r' : key === 'Space' ? ' ' : key.length === 1 ? key : undefined;
  const e = { key: key === 'Space' ? ' ' : key, code: key.length === 1 ? `Key${key.toUpperCase()}` : key, windowsVirtualKeyCode: codes[key] ?? key.toUpperCase().charCodeAt(0), modifiers };
  await page.send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', ...e, ...(text ? { text } : {}) });
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', ...e });
};
const click = async (page, { x, y }, touch) => {
  if (touch) {
    await page.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    await page.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    return;
  }
  for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await page.send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: type === 'mouseMoved' ? 0 : 1 });
};

const run = async (chrome, base, flow) => {
  const page = await chrome.newPage(), width = flow.width || 1440, lines = [];
  let fakes = flow.fake || [], checks = 0;
  let failed = 0;
  try {
    await page.send('Emulation.setFocusEmulationEnabled', { enabled: true });
    await page.send('Page.addScriptToEvaluateOnNewDocument', { source: `(${helpers})()` });
    await page.size(width, flow.height || 900, flow);
    await page.fake(fakes);
    await page.go(flow.url ? new URL(flow.url, base).href : base);
    if (flow.ready && !await page.until(inPage(flow.ready))) throw new Error('the page was never ready');
    for (const step of flow.steps) {
      const [, verb, rest] = step.match(/^(\S+)\s*([\s\S]*)$/);
      const [label, js] = rest.split(' :: ');
      if (/^(is|until)$/.test(verb)) checks++;
      try {
        if (verb === 'key') { const [combo, times] = rest.split(' '); for (let n = 0; n < (+times || 1); n++) { await press(page, combo); await sleep(60); } }
        else if (verb === 'type') for (const ch of rest) await page.send('Input.dispatchKeyEvent', { type: 'char', text: ch, key: ch });
        else if (verb === 'click') await click(page, await page.evaluate(inPage(`spot(${JSON.stringify(rest)})`)), width < 768);
        else if (verb === 'focus') await page.evaluate(`(${GIVEN} => { const e = named(${JSON.stringify(rest)}); if (!e) throw new Error(${JSON.stringify(`nothing here is called "${rest}"`)}); e.focus(); })(__flow)`);
        else if (verb === 'do') await page.evaluate(`(async ${GIVEN} => { { ${rest} } })(__flow)`);
        else if (verb === 'wait') await sleep(+rest);
        else if (verb === 'fake') await page.fake(fakes = rest === 'off' ? [] : [rest, ...fakes]);
        else if (verb === 'shot') { if (!opt.out) throw new Error('no folder for pictures, add --out'); writeFileSync(join(opt.out, `${rest}.png`), await page.picture()); }
        else if (verb === 'until') {
          let ok = false;
          for (let t = 0; t < 50 && !(ok = await page.evaluate(yes(js))); t++) await sleep(100);
          if (!ok) throw new Error('it never happened');
          await sleep(300);
        }
        else if (verb === 'show') lines.push(`  .    ${label}: ${JSON.stringify(await page.evaluate(inPage(js)))}`);
        else if (verb === 'is') {
          let ok = false;
          for (let t = 0; t < 12 && !(ok = await page.evaluate(yes(js))); t++) await sleep(100);
          if (!ok) failed++;
          lines.push(`  ${ok ? 'pass' : 'FAIL'} ${label}${ok ? '' : `   (focus: ${JSON.stringify(await page.evaluate(inPage('at()')))})`}`);
        } else throw new Error(`unknown step "${verb}"`);
        if (/^(key|type|click|focus|do)$/.test(verb)) await sleep(300);
      } catch (e) { failed++; lines.push(`  FAIL at "${step.slice(0, 80)}": ${e.message.replace(/^Error: |\s{2,}at [\s\S]*$/g, '')}`); break; }
    }
    if (page.errors.length) { failed++; lines.push(`  FAIL the page logged: ${[...new Set(page.errors)].slice(0, 3).join(' | ').slice(0, 400)}`); }
  } catch (e) { failed++; lines.push(`  FAIL ${e.message}`); }
  await page.close();
  return { name: `${flow.name} (${width}${flow.reduced ? ', reduced motion' : ''})${checks ? '' : ', CHECKS NOTHING: add an "is" step'}`, failed, checks, lines };
};

/* Two planted faults: a button under a layer, and a dialog that forgets where the focus was. */
const planted = {
  base: 'about:blank',
  default: [{ name: 'self-test', steps: [
    `do document.body.innerHTML = '<button id=a>Open</button> <input aria-label=Name> <button id=c style="position:fixed;left:0;top:200px;width:90px;height:30px">Under</button><div style="position:fixed;left:0;top:190px;width:200px;height:60px">layer</div>'; const a = document.getElementById('a'); a.onclick = () => { a.blur(); setTimeout(() => { a.textContent = 'Opened'; }, 1500); };`,
    "do const s = document.createElement('script'); s.textContent = 'const count = () => \"mine\"'; document.body.append(s); const first = 1; void first", "is helper not hidden :: count('button') === 2", "until an element counts :: document.querySelector('#a')", "is element is a yes :: document.querySelector('#a')",
    'focus Open', 'key Enter', "until open :: first('#a') === 'Opened'", "is pressed :: first('#a') === 'Opened'", "is focus kept :: at().name === 'Opened'",
    'focus Name', 'type Zed', "is typed :: at().value === 'Zed'", 'key Shift+Tab', "is moved back :: at().name === 'Opened'",
    "do window.ask = (path, more) => fetch('http://nowhere.test' + path, more).then(async (r) => r.status + ' ' + await r.text(), () => 'no connection')",
    'fake /api/list$=[1,2]', 'fake /api/list/7=refused', 'fake DELETE /api/list$=offline',
    "is answered :: ask('/api/list?q=a').then((x) => x === '200 [1,2]')", "is refused :: ask('/api/list/7').then((x) => x.startsWith('500'))",
    "is offline :: ask('/api/list', { method: 'DELETE' }).then((x) => x === 'no connection')", 'click Under',
  ] }],
};

const { base, default: flows } = opt.selftest ? planted : await import(pathToFileURL(resolve(positionals[0])).href);
const chosen = flows.filter((f) => !opt.only || f.name.toLowerCase().includes(opt.only.toLowerCase()));
if (opt.out) mkdirSync(opt.out, { recursive: true });
const chrome = await openChrome(), results = [];
let next = 0;
await Promise.all(Array.from({ length: Math.min(+opt.at, chosen.length) }, async () => { while (next < chosen.length) { const n = next++; results[n] = await run(chrome, base, chosen[n]); } }));
await chrome.close();
if (opt.selftest) {
  const got = results[0].lines.map((l) => l.split(' (')[0].trim());
  const want = ['pass helper not hidden', 'pass element is a yes', 'pass pressed', 'FAIL focus kept', 'pass typed', 'pass moved back', 'pass answered', 'pass refused', 'pass offline', 'FAIL at "click Under": "Under" is covered by <div> "layer"'];
  const ok = JSON.stringify(got) === JSON.stringify(want);
  console.log(ok ? `SELF-TEST PASSED: ${want.length} checks` : `SELF-TEST FAILED\n  got  ${JSON.stringify(got)}\n  want ${JSON.stringify(want)}`);
  process.exit(ok ? 0 : 1);
}
for (const r of results) console.log(`${r.failed ? 'FAIL' : 'ok  '} ${r.name}\n${r.lines.join('\n')}`);
const bad = results.filter((r) => r.failed).length;
console.log(`\n${results.length - bad} of ${results.length} flows work, ${results.reduce((n, r) => n + r.checks, 0)} checks`);
process.exit(bad ? 1 : 0);
