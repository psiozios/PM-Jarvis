#!/usr/bin/env node
/*
 * measure.mjs: opens a page in a throwaway Chrome at each width, runs ui-metrics.js and
 * inventory.js in it, and saves screenshots. No packages. Needs Node 22+ and Google Chrome
 * or a Playwright build.
 *
 *   node measure.mjs http://localhost:3001/ --out /tmp/shots --name before
 *   node measure.mjs --diff /tmp/shots/before.json /tmp/shots/after.json     scores, and what went missing
 *   node measure.mjs --selftest          run after any change to these scripts
 *
 * --widths 1440,768,390,320   widths to visit, first one printed in full
 * --height 900                viewport height (844 under 768 wide)
 * --ready "js"                wait until this is true, up to 15 seconds
 * --do "js"                   run this first: open a dialog, fill a field, load long data
 * --fake "/api/things=refused"  answer in place of the server, to see a state: refused, offline,
 *                             never (still loading), slow (3 seconds late), a status number, or the
 *                             JSON to send back, such as "/api/things=[]". Can be given several times
 * --wait 400                  extra milliseconds before measuring
 * --root "main"               measure one region
 * --detail contrast,targets   print these sections in full
 * --focus                     also walk every control by keyboard focus (first width)
 * --squint                    also save a blurred and a gray picture (first width)
 * --zoom                      also look at the first width zoomed to 200%
 * --dark  --reduced  --full   dark scheme, reduced motion, full-page pictures
 * --print                     the page as it prints. Try --widths 794, a sheet of A4
 * --out DIR  --name NAME      save NAME.json, NAME.txt (what it prints) and NAME-<width>.png
 * --quiet                     with --out: print only where the files are, to judge the pictures first
 *
 * The browser profile is empty and deleted afterward, so it is signed in to nothing. For a page
 * behind a sign-in, see README.md. It never clicks or types unless --do does.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { openChrome, sleep } from './chrome.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const { values: opt, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    widths: { type: 'string', default: '1440,768,390,320' }, height: { type: 'string', default: '900' },
    ready: { type: 'string' }, do: { type: 'string' }, wait: { type: 'string', default: '400' }, root: { type: 'string' },
    detail: { type: 'string', default: '' }, focus: { type: 'boolean' }, squint: { type: 'boolean' },
    fake: { type: 'string', multiple: true, default: [] }, zoom: { type: 'boolean' },
    dark: { type: 'boolean' }, reduced: { type: 'boolean' }, full: { type: 'boolean' }, print: { type: 'boolean' },
    out: { type: 'string' }, name: { type: 'string', default: 'page' }, diff: { type: 'boolean' }, selftest: { type: 'boolean' }, quiet: { type: 'boolean' },
  },
});

/* What is in one inventory and not in the other. Text may be split differently, so it counts as
   kept when the words still appear together somewhere. Short pieces and numbers are counted. */
const lost = (from, to) => {
  const flat = (s) => s.toLowerCase().replace(/[\s\u00a0]+/g, ' ').trim();
  const all = flat([to.page, ...to.text, ...to.controls, ...to.fields, ...to.hints].join(' ')), joined = all.replace(/ /g, '');
  const spelled = new Map([...from.text, ...from.controls, ...from.fields, ...from.hints].map((x) => [flat(x), x]));
  const count = (list) => list.reduce((m, x) => m.set(flat(x), (m.get(flat(x)) || 0) + 1), new Map());
  const gone = [], had = count(from.text), have = count(to.text);
  for (const [x, n] of had) {
    const weak = x.length < 4 || /^[\d.,%+-]+$/.test(x);
    if (weak ? (have.get(x) || 0) < n && flat(to.page).split(' ').filter((w) => w === x).length < n : !joined.includes(x.replace(/ /g, ''))) gone.push(`text: "${spelled.get(x).slice(0, 120)}"${n > 1 ? ` (${n} times)` : ''}`);
  }
  for (const kind of ['controls', 'fields', 'hints']) {
    const [p, q] = [count(from[kind]), count(to[kind])];
    for (const [x, n] of p) if ((q.get(x) || 0) < n) gone.push(`${kind.slice(0, -1)}: ${spelled.get(x).slice(0, 140)}${n > 1 ? ` (${n} to ${q.get(x) || 0})` : ''}`);
  }
  return gone;
};

/* Numbers, dates and addresses, whatever words or signs stand around them: "#4,821" and
   "No. 4,821" hold the same one. */
const facts = (inv) => new Set([inv.page, ...inv.text, ...inv.fields].join(' ').match(/[\w.+-]+@[\w.-]+\w|\d[\d.,:/-]*\d|\d/g) || []);

const diff = (a, b) => {
  const [x, y] = [a, b].map((f) => JSON.parse(readFileSync(f, 'utf8')));
  for (const w of Object.keys(x.widths).filter((k) => y.widths[k])) {
    const [p, q] = [x.widths[w], y.widths[w]];
    console.log(`\nAt ${w}px: ${x.name} to ${y.name}`);
    const rows = [...Object.keys(p.marks).map((k) => [`mark: ${k}`, p.marks[k], q.marks[k]]), ...Object.keys(p.counts).map((k) => [k, p.counts[k], q.counts[k]])];
    for (const [k, m, n] of rows) if (m !== n) console.log(`  ${k}: ${m} to ${n}`);
    console.log(`  unchanged: ${rows.filter(([, m, n]) => m === n).map(([k, m]) => `${k} ${m}`).join(', ')}`);
    if (!p.inventory || !q.inventory) continue;
    const kept = facts(q.inventory), missing = [...facts(p.inventory)].filter((x) => !kept.has(x));
    console.log(`  NUMBERS, DATES AND ADDRESSES GONE: ${missing.length ? `${missing.length}. ${missing.join('  ')}` : 'none'}`);
    for (const [title, list] of [['GONE, explain each one', lost(p.inventory, q.inventory)], ['NEW', lost(q.inventory, p.inventory)]]) console.log(`  ${title}: ${list.length || 'nothing'}${list.map((x) => '\n    ' + x).join('')}`);
  }
};
if (opt.diff) { diff(positionals[0], positionals[1]); process.exit(0); }
if (opt.selftest) { positionals[0] = join(here, 'fixture.html'); opt.widths = '1440'; opt.focus = true; }
if (!positionals[0]) { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].replace(/^#!.*\n\/\*\n?/, '').replace(/^ \* ?/gm, '')); process.exit(1); }

const url = /^[a-z]+:/i.test(positionals[0]) ? positionals[0] : pathToFileURL(resolve(positionals[0])).href;
const metrics = readFileSync(join(here, 'ui-metrics.js'), 'utf8'), walk = readFileSync(join(here, 'focus-walk.js'), 'utf8'), list = readFileSync(join(here, 'inventory.js'), 'utf8');
// Text that waits for the scroll is missing from the measures and from a full-page picture. Scroll past everything once,
// let the page settle, and hand over what was waiting. A page with nothing waiting is never scrolled: that could close a menu.
const PAST = `(async () => {
  const up = (e) => { const out = []; for (; e; e = e.parentElement) out.push(e); return out; }, wait = (ms) => new Promise((r) => setTimeout(r, ms)), at = (e) => e.getBoundingClientRect();
  const faded = (e) => up(e).some((n) => getComputedStyle(n).opacity < 0.05), written = (e) => !/^(script|style|option|noscript)$/i.test(e.tagName) && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
  const waiting = [...document.body.querySelectorAll('*')].filter((e) => written(e) && at(e).width > 1 && faded(e)), from = scrollY, end = Math.min(document.documentElement.scrollHeight, innerHeight * 20);
  if (!waiting.some((e) => at(e).top > innerHeight)) return [];
  for (let y = 0; y < end; y += innerHeight * 0.7) { scrollTo({ top: y, behavior: 'instant' }); await wait(60); }
  scrollTo({ top: from, behavior: 'instant' });
  for (let i = 0, was; i < 8 && was !== (was = document.body.innerText); i++) await wait(250);
  await Promise.race([Promise.allSettled(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished)), wait(2000)]);
  return waiting.filter((e) => !faded(e)).map((e) => e.innerText.replace(/\\s+/g, ' ').trim()).filter(Boolean);
})()`;
const saved = { url, name: opt.name, widths: {} };
const report = [], say = (x) => { report.push(x); if (!(opt.quiet && opt.out)) console.log(x); };
let failed = false;
const chrome = await openChrome();
try {
  if (opt.out) mkdirSync(opt.out, { recursive: true });
  const page = await chrome.newPage(), { errors, evaluate, send } = page;
  const picture = async (file, full) => writeFileSync(join(opt.out, file), await page.picture(full));
  let first;
  const views = opt.widths.split(',').map((w) => ({ w, px: +w, title: `${w}px` }));
  if (opt.zoom) views.push({ w: `${views[0].w}-zoomed`, px: views[0].px, zoom: 2, title: `${views[0].w}px zoomed to 200%` });
  await page.fake(opt.fake);
  for (const { w, px, zoom, title } of views) {
    await page.size(px, +opt.height, { dark: opt.dark, reduced: opt.reduced, zoom, print: opt.print });
    await page.go(url);
    if (opt.ready && !await page.until(opt.ready)) throw new Error(`--ready never became true at ${title}`);
    if (opt.do) await evaluate(`(async () => { ${opt.do} })()`);
    await evaluate('document.fonts.ready.then(() => 1)');
    await sleep(+opt.wait);
    // Something halfway through its entrance has a false color and a false size. Wait for it, two seconds at most.
    await evaluate('Promise.race([Promise.allSettled(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished)), new Promise((done) => setTimeout(done, 2000))]).then(() => 1)');
    const untilScroll = await evaluate(PAST);
    await evaluate(`window.__uiOptions = ${JSON.stringify({ ...(opt.root ? { root: opt.root } : {}), ...(zoom ? { touch: false } : {}), untilScroll })}`);
    const summary = await evaluate(metrics);
    const { marks, counts, detail } = await evaluate('({ marks: __ui.marks, counts: __ui.counts, detail: __ui.detail })');
    const inventory = await evaluate(list);
    saved.widths[w] = { summary, marks, counts, detail, inventory, errors: [...new Set(errors)] };
    say(first ? `\nAt ${title}, lines that differ:` : `\nAt ${title}:`);
    summary.forEach((line, i) => { if (!first || first[i] !== line) say('  ' + line); });
    if (first) { const missing = lost(saved.widths[views[0].w].inventory, inventory); if (missing.length) say(`  NOT SHOWN AT THIS WIDTH: ${missing.length}. ${missing.slice(0, 6).join(' | ')}`); }
    else say(`  INVENTORY: ${inventory.text.length} pieces of text, ${inventory.controls.length} controls, ${inventory.fields.length} fields, ${inventory.hints.length} hints`);
    if (errors.length) say(`  CONSOLE: ${new Set(errors).size} errors. ${[...new Set(errors)].slice(0, 3).join(' | ').slice(0, 500)}`);
    if (opt.out) await picture(`${opt.name}-${w}.png`, opt.full);
    if (!first) {
      for (const s of opt.detail.split(',').filter(Boolean)) say(`  [${s}]\n    ${(detail[s] || ['no such section, try: ' + Object.keys(detail).join(', ')]).slice(0, 40).join('\n    ')}`);
      if (opt.squint && opt.out) {
        await evaluate("document.documentElement.style.filter = 'blur(10px)'"); // Chrome's own blurred vision is too faint to judge by
        await picture(`${opt.name}-${w}-squint.png`);
        await evaluate("document.documentElement.style.filter = ''");
        await send('Emulation.setEmulatedVisionDeficiency', { type: 'achromatopsia' });
        await picture(`${opt.name}-${w}-gray.png`);
        await send('Emulation.setEmulatedVisionDeficiency', { type: 'none' });
      }
      if (opt.focus) say('  ' + (saved.widths[w].focus = await evaluate(walk)).join('\n  '));
    }
    if (opt.selftest) {
      const expected = JSON.parse(await evaluate('document.getElementById("expected").textContent'));
      const wrong = Object.entries(expected).filter(([k, v]) => counts[k] !== v).map(([k, v]) => `${k}: expected ${v}, got ${counts[k]}`);
      if (!saved.widths[w].focus.some((x) => x.startsWith('no visible focus: 2,'))) wrong.push('focus walk: expected 2 controls with no visible focus');
      if (['#4,821', 'a@example.com', 'Dec 30, 2026'].flatMap((x) => [...facts({ page: x, text: [], fields: [] })]).join(' ') !== '4,821 a@example.com 30 2026') wrong.push('facts: read wrongly');
      if (lost(inventory, inventory).length || lost(inventory, { ...inventory, controls: inventory.controls.slice(1) }).length !== 1) wrong.push('inventory: expected one missing control');
      console.log(wrong.length ? `\nSELF-TEST FAILED\n  ${wrong.join('\n  ')}` : `\nSELF-TEST PASSED: ${Object.keys(expected).length + 3} checks`);
      failed = wrong.length > 0;
    }
    first ||= summary;
  }
  if (opt.out) {
    const base = join(resolve(opt.out), opt.name);
    writeFileSync(`${base}.json`, JSON.stringify(saved, null, 1));
    writeFileSync(`${base}.txt`, report.join('\n').trim() + '\n');
    console.log(`\nSaved ${base}.json, ${opt.name}.txt and pictures`);
  }
} catch (e) { failed = true; console.error(`\nStopped: ${e.message}`); }
await chrome.close();
process.exit(failed ? 1 : 0);
