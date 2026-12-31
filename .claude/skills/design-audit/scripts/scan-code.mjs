#!/usr/bin/env node
// Reads a project's source and lists the patterns that generated UI code gets wrong,
// each with the place and the replacement. It changes nothing and runs nothing.
//
//   node scan-code.mjs <folder or file> [--only motion,keyboard] [--max 5] [--list]
//   node scan-code.mjs --diff <old folder> <new folder>
//   node scan-code.mjs --selftest
//
// A hit is a place to look. Some are right as they are. The rendered page decides.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, extname, join, relative, resolve } from 'node:path';

const STYLE = ['.css', '.scss', '.less'];
const MARKUP = ['.tsx', '.jsx', '.vue', '.svelte', '.html', '.astro'];
const SCRIPT = ['.ts', '.js', '.mjs'];
const ALL = [...STYLE, ...MARKUP, ...SCRIPT];
const SKIP_DIR = /^(node_modules|dist|build|out|coverage|vendor|public|storybook-static|__snapshots__|\..*)$/;
const SKIP_FILE = /(\.min\.|\.test\.|\.spec\.|\.stories\.|\.d\.ts$|\.gen\.|\.config\.)/;
const TOKEN_FILE = /(token|theme|palette|colou?rs?|variables|globals?|tailwind)/i;

// Each rule: group, what it finds, where to look, what to do instead.
// `skip(line, file, text)` drops a hit that is right as it is.
const RULES = [
  // Motion
  ['motion', 'Transition on everything', [...STYLE, ...MARKUP], /transition(-property)?:\s*all\b|\btransition-all\b/g, 'Name each property that changes'],
  ['motion', 'Transition with no property named', [...STYLE, ...MARKUP], /transition:\s*[\d.]+m?s\b/g, 'Name each property that changes'],
  ['motion', 'Slow start (ease-in)', [...STYLE, ...MARKUP, ...SCRIPT], /\bease-in\b(?!-out)|["']easeIn["']/g, 'Ease-out for entering, leaving and opening'],
  ['motion', 'Grows from nothing', [...STYLE, ...MARKUP], /scale\(0\)|\bscale:\s*0\b(?!\.)|\bscale-0\b/g, 'scale(0.95) with opacity 0'],
  ['motion', 'Grows on hover', MARKUP, /hover:-?(scale|translate)-[\w[\].-]+/g, 'Change the background or border color'],
  ['motion', 'Appears on scroll', MARKUP, /whileInView|data-aos|animate-(fade|slide)-?(in|up)\b/g, 'Remove it from product screens'],
  ['motion', 'Never stops moving', [...STYLE, ...MARKUP], /\banimate-(pulse|bounce|ping)\b|animation:[^;]*\binfinite\b/g, 'Keep it for loading only', (l, f, t, i) => /spin|skeleton|shimmer|load|progress/i.test(around(t, i, 160) + f)],
  ['motion', 'Over 300ms', [...STYLE, ...MARKUP], /transition[^;{}\n]*\b(?:[4-9]\d\d|\d{4,})ms|\bduration-(?:500|700|1000)\b/g, '300ms at most. Only a sheet on a phone takes longer'],
  ['motion', 'Exit blocks the entrance', MARKUP, /mode=["{']+wait/g, 'popLayout, or no animation'],
  ['motion', 'Bounce', [...MARKUP, ...SCRIPT], /\bbounce:\s*0?\.\d/g, 'bounce: 0 in a work tool'],

  // Keyboard, names, touch
  ['keyboard', 'Focus ring removed', [...STYLE, ...MARKUP], /outline:\s*(?:none|0)\b|\b(?:focus:)?outline-none\b/g, 'Give the same element a :focus-visible ring', (l, f, t) => /focus-visible|focus-within|data-focus/.test(t)],
  ['keyboard', 'Click handler on a plain box', MARKUP, /<(?:div|span|li|td|tr|p|img)\b[^>]*\bon(?:C|:c|c)lick=/g, '<button> for actions, <a href> for navigation', (l, f, t, i) => /role=["'](?:button|presentation|none)["']/.test(around(t, i, 300)) && /onKey/.test(around(t, i, 300))],
  ['keyboard', 'Tab order forced', MARKUP, /tab[iI]ndex=[{"']+[1-9]/g, 'Fix the order in the markup'],
  ['keyboard', 'Named after the picture', MARKUP, /aria-label=["'](?:x|icon|button|image|trash|pencil|dots|menu icon|close icon)["']/gi, 'Name the action: "Delete project"'],
  ['keyboard', 'Message region created too late', MARKUP, /&&\s*\(?\s*<\w+[^>]*(?:role=["']status["']|aria-live=["']polite["'])/g, 'Keep the empty region on the page and change its text'],
  ['keyboard', 'Busy button drops the focus', MARKUP, /\b(?:isD|d)isabled=\{[^}]*\b(?:is)?(?:loading|pending|submitting|saving|sending)\w*\b[^}]*\}/gi, 'aria-disabled, or the library\'s pending state'],
  ['keyboard', 'Interrupts for a routine message', MARKUP, /aria-live=["']assertive["']/g, 'role="status"'],
  ['keyboard', 'Zoom blocked', MARKUP, /user-scalable=no|maximum-scale=1\b/g, 'Remove it, and use 16px inputs on phones'],
  ['keyboard', 'No page language', ['.html', '.tsx', '.astro'], /<html(?![^>]*\blang=)[^>]*>/g, '<html lang="en">'],

  // Forms and behavior
  ['forms', 'Button locked until valid', MARKUP, /(?:is)?[dD]isabled=\{\s*!(?:\w+\.)*(?:is)?(?:valid|canSubmit|formValid)\w*/gi, 'Keep it enabled, then point at what is missing'],
  ['forms', 'Number spinner for a code or amount', MARKUP, /type=["']number["']/g, 'type="text" with inputmode'],
  ['forms', 'Paste blocked', MARKUP, /onPaste=\{[^}]*preventDefault/g, 'Allow it'],
  ['forms', 'A zero for something not loaded', MARKUP, /\?\.(?:length|size|count|total)\s*\?\?\s*0\b/g, 'No number until the data is in, and none if it failed'],
  ['forms', 'A failure nobody sees', [...MARKUP, ...SCRIPT], /catch\s*(?:\([^)]*\))?\s*\{\s*(?:\/\/[^\n]*\s*)*(?:console\.\w+\([^)]*\);?\s*)?\}/g, 'Tell the person what failed and what to do'],
  ['forms', 'Today by the clock in Greenwich', [...MARKUP, ...SCRIPT], /new Date\(\)\.toISOString\(\)\s*\.(?:slice\(0,\s*10\)|substring\(0,\s*10\)|split\(["']T["']\)\[0\])/g, 'The local date. On an evening in the Americas this is already tomorrow'],
  ['forms', 'Field with no label in the file', MARKUP, /<input\b[^>]*placeholder=/g, 'A visible label tied to the field', (l, f, t) => /<label|aria-label|<Label/.test(t)],

  // Layout
  ['layout', 'Full height breaks on phones', [...STYLE, ...MARKUP], /height:\s*100vh|\bh-screen\b/g, '100dvh for an app, 100svh for a page section', (l) => /min-height|min-h-screen/.test(l)],
  ['layout', 'Wider than the window', [...STYLE, ...MARKUP], /width:\s*100vw|\bw-screen\b/g, 'width: 100%'],
  ['layout', 'Sideways scroll hidden, not fixed', [...STYLE, ...MARKUP], /overflow-x:\s*hidden|\boverflow-x-hidden\b/g, 'Find the element that is too wide'],
  ['layout', 'Text cut off', [...STYLE, ...MARKUP], /text-overflow:\s*ellipsis|line-clamp:\s*\d|\btruncate\b|\bline-clamp-\d/g, 'Wrap it. Never cut an amount, name, date or reference'],
  ['layout', 'Stacking by force', [...STYLE, ...MARKUP], /z-index:\s*9{3,}|z-\[9{3,}\]/g, 'A short, named scale'],

  // Type and color
  ['type', 'Text under 12px', [...STYLE, ...MARKUP], /font-size:\s*(?:\d|1[01])(?:\.\d+)?px|text-\[(?:\d|1[01])px\]/g, '12px at least'],
  ['type', 'Thin text', [...STYLE, ...MARKUP], /font-weight:\s*[123]00\b|\bfont-(?:thin|extralight|light)\b/g, '400 or heavier'],
  ['type', 'Tracked capitals', [...STYLE, ...MARKUP], /text-transform:\s*uppercase|\buppercase\b(?=[^"'`\n]*tracking-)/g, 'Sentence case'],
  ['color', 'Raw color in a component', [...STYLE, ...MARKUP], /(?<![&\w/])#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b(?![\w-])/g, 'A role token', (l, f) => TOKEN_FILE.test(basename(f)) || /href=|url\(|id=|&#/.test(l)],
  ['color', 'Raw palette class', MARKUP, /\b(?:bg|text|border|ring|from|to|via)-(?:gray|slate|zinc|neutral|stone|red|orange|amber|yellow|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/g, 'A role token'],

  // Generated look
  ['tells', 'Stripe down one side', [...STYLE, ...MARKUP], /border-(?:left|inline-start):\s*[2-9]px|\bborder-l-[2-8]\b/g, 'A status word, or nothing'],
  ['tells', 'Gradient text or purple fade', [...STYLE, ...MARKUP], /background-clip:\s*text|\bbg-clip-text\b|\bfrom-(?:purple|violet|indigo|fuchsia)-\d+/g, 'The product\'s own flat color'],
  ['tells', 'Glass', [...STYLE, ...MARKUP], /backdrop-filter:|\bbackdrop-blur/g, 'A solid surface'],
  ['tells', 'Sparkle for AI', MARKUP, /<Sparkles?\b|<Wand\w*\b|✨|🪄/g, 'The outcome in words: "Summarize thread"'],
  ['tells', 'Emoji as an icon', MARKUP, /[\u{1F300}-\u{1F9FF}]/gu, 'The product\'s icon set, or no icon'],

  // Words
  ['words', 'Empty phrase', [...MARKUP, ...SCRIPT], /(?<=[>"'`][^<>"'`\n]{0,80})\b(?:successfully|Oops|Uh-oh|Something went wrong|Are you sure|Click here|An error occurred|Invalid input)\b/g, 'Say what happened, to what, and what to do'],
  ['words', 'Button that says nothing', MARKUP, />\s*(?:Submit|OK|Click here|Learn more|Read more|Yes|No)\s*<\//g, 'Verb plus object'],
  ['words', 'Hand-made plural', [...MARKUP, ...SCRIPT], /[=!]==?\s*1\s*\?\s*["'`]{2}\s*:\s*["'`]s["'`]|\?\s*["'`]s["'`]\s*:\s*["'`]{2}/g, 'One helper, or Intl.PluralRules'],
].map(([group, name, files, find, instead, skip]) => ({ group, name, files, find, instead, skip }));

// Something travels or changes size. A color or an opacity that fades needs no reduced version.
const MOVES = /transition(?:-property)?:[^;}\n]*\b(?:all|transform|translate|scale|rotate|inset|top|left|right|bottom|width|height|margin|padding)\b|transition:\s*[\d.]+m?s|\bmotion\.|\btransition-(?:all|transform)\b|\banimate-(?!none|pulse)\w|@keyframes\s+[\w-]+\s*\{(?:[^{}]*\{[^{}]*\})*?[^{}]*\{[^{}]*\b(?:transform|translate|scale|rotate|left|top|width|height|margin)[^{}]*:/;

// Things that are wrong because they are nowhere in the project.
const MISSING = [
  ['motion', 'Nothing respects reduced motion', (t) => MOVES.test(t) && !/prefers-reduced-motion|reducedMotion|motion-reduce:|motion-safe:/.test(t), 'Add a prefers-reduced-motion version'],
  ['motion', 'No pressed state on anything', (t) => /<button|<Button/.test(t) && !/:active|active:|data-pressed|whileTap/.test(t), 'A color change or scale(0.97) on press'],
  ['motion', 'Hover styles stick on touch screens', (t) => /:hover|\[data-hovered\]/.test(t) && !/hover:\s*hover/.test(t) && !/tailwindcss/.test(t), 'Put them inside @media (hover: hover)'],
  ['keyboard', 'No focus style anywhere', (t) => /<button|<Button|<a /.test(t) && !/focus-visible|data-focus-visible|:focus\b/.test(t), 'One :focus-visible ring for the whole product'],
  ['type', 'Digits change width', (t) => /toFixed\(|toLocaleString\(|Intl\.NumberFormat/.test(t) && !/tabular-nums|"tnum"/.test(t), 'font-variant-numeric: tabular-nums on figures'],
];

function around(text, i, n) { return text.slice(Math.max(0, i - n), i + n); }

function filesIn(path) {
  if (statSync(path).isFile()) return [path];
  const out = [];
  for (const e of readdirSync(path, { withFileTypes: true })) {
    if (e.isSymbolicLink()) continue;
    if (e.isDirectory()) { if (!SKIP_DIR.test(e.name)) out.push(...filesIn(join(path, e.name))); continue; }
    if (ALL.includes(extname(e.name)) && !SKIP_FILE.test(e.name)) out.push(join(path, e.name));
  }
  return out;
}

// Comments are blanked, never removed, so line numbers stay true.
function withoutComments(text, ext) {
  const blank = (m) => m.replace(/[^\n]/g, ' ');
  let t = text.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/<!--[\s\S]*?-->/g, blank);
  if (!STYLE.includes(ext) || ext !== '.css') t = t.replace(/(^|[\s;{}(,])\/\/[^\n]*/g, (m, a) => a + blank(m.slice(a.length)));
  return t;
}

export function scan(sources, only) {
  const wanted = (r) => !only || only.includes(r.group);
  const found = [];
  for (const rule of RULES.filter(wanted)) {
    const places = [];
    for (const { file, text, ext } of sources) {
      if (!rule.files.includes(ext)) continue;
      rule.find.lastIndex = 0;
      for (const m of text.matchAll(rule.find)) {
        const start = text.lastIndexOf('\n', m.index) + 1;
        const end = text.indexOf('\n', m.index);
        const line = text.slice(start, end < 0 ? undefined : end);
        if (rule.skip?.(line, file, text, m.index)) continue;
        places.push({ file, line: text.slice(0, m.index).split('\n').length, what: m[0].replace(/\s+/g, ' ').trim().slice(0, 70) });
      }
    }
    if (places.length) found.push({ ...rule, places });
  }
  const all = sources.map((s) => s.text).join('\n');
  for (const [group, name, test, instead] of MISSING) {
    if (wanted({ group }) && test(all)) found.push({ group, name, instead, places: [], missing: true });
  }
  return found;
}

const load = (path) => {
  const root = resolve(path);
  return filesIn(root).map((f) => ({ file: relative(root, f) || basename(f), ext: extname(f), text: withoutComments(readFileSync(f, 'utf8'), extname(f)) }));
};

function print(found, count, max) {
  const n = found.reduce((s, r) => s + (r.places.length || 1), 0);
  console.log(`${count} files read. ${found.length} patterns, ${n} places to look.\n`);
  let group = '';
  for (const r of found) {
    if (r.group !== group) { group = r.group; console.log(group.toUpperCase()); }
    console.log(`  ${r.name}${r.missing ? '' : ` (${r.places.length})`}. Instead: ${r.instead}`);
    for (const p of r.places.slice(0, max)) console.log(`      ${p.file}:${p.line}  ${p.what}`);
    if (r.places.length > max) console.log(`      and ${r.places.length - max} more`);
  }
  if (!found.length) console.log('Nothing to look at. The rendered page still needs measuring.');
}

function selftest() {
  const src = (file, text) => ({ file, ext: extname(file), text: withoutComments(text, extname(file)) });
  const bad = [
    src('a.css', '.a { transition: all 200ms; }\n.b { transition: opacity 600ms ease-in; }\n.c { height: 100vh; width: 100vw; color: #ff0000; font-size: 11px; font-weight: 300; }\n.d:hover { transform: scale(0); }\n.e { outline: none; border-left: 4px solid; text-transform: uppercase; }'),
    src('b.tsx', 'const A = () => (<>\n<div className="x" onClick={go}>Go</div>\n<button disabled={!isValid}>Submit</button>\n<button disabled={isSaving}>Save order</button>\n<input type="number" placeholder="Amount" />\n<p className="bg-blue-600 truncate hover:scale-105 animate-pulse">Saved successfully</p>\n{msg && <p role="status">{msg}</p>}\n<span>{n} item{n === 1 ? "" : "s"}</span>\n<b>{x.toFixed(2)}</b><i>{data?.length ?? 0}</i></>);\ntry { go(); } catch (e) { console.error(e); }\nconst today = new Date().toISOString().slice(0, 10);'),
  ];
  const good = [
    src('ok.css', '/* transition: all is banned here */\n.a { transition: opacity 150ms ease-in-out; }\n.b { min-height: 100vh; font-variant-numeric: tabular-nums; }\n.c:focus-visible { outline: 2px solid; }\n.c { outline: none; }\n.c:active { opacity: 0.9; }\n@media (hover: hover) { .c:hover { opacity: 0.8; } }\n@media (prefers-reduced-motion: reduce) { .a { transition: none; } }'),
    src('ok.tsx', '// <div onClick> would be wrong\nconst B = () => (<><button onClick={go}>Send order</button><label>Amount<input inputMode="decimal" /></label><b>{x.toFixed(2)}</b>{error && <p role="alert">{error}</p>}</>);\ntry { go(); } catch (e) { setError("The order was not sent."); }\nconst stamp = new Date().toISOString();'),
    src('tokens.css', ':root { --accent: #3f37c9; }'),
  ];
  const names = scan(bad).map((r) => r.name);
  const want = ['Transition on everything', 'Slow start (ease-in)', 'Grows from nothing', 'Grows on hover', 'Never stops moving', 'Over 300ms', 'Focus ring removed', 'Click handler on a plain box', 'Message region created too late', 'Busy button drops the focus', 'Button locked until valid', 'Number spinner for a code or amount', 'A zero for something not loaded', 'A failure nobody sees', 'Today by the clock in Greenwich', 'Field with no label in the file', 'Full height breaks on phones', 'Wider than the window', 'Text cut off', 'Text under 12px', 'Thin text', 'Tracked capitals', 'Raw color in a component', 'Raw palette class', 'Stripe down one side', 'Empty phrase', 'Button that says nothing', 'Hand-made plural', 'Nothing respects reduced motion', 'No pressed state on anything', 'Hover styles stick on touch screens', 'No focus style anywhere', 'Digits change width'];
  const missed = want.filter((w) => !names.includes(w));
  const wrong = scan(good).map((r) => r.name);
  const at = scan(bad).find((r) => r.name === 'Click handler on a plain box')?.places[0];
  const checks = [
    [`finds all ${want.length} planted faults`, !missed.length, missed.join(', ')],
    ['stays quiet on correct code', !wrong.length, wrong.join(', ')],
    ['points at the right line', at?.file === 'b.tsx' && at?.line === 2, JSON.stringify(at)],
    ['--only keeps one group', scan(bad, ['words']).every((r) => r.group === 'words') && scan(bad, ['words']).length > 0, ''],
  ];
  for (const [n, ok, why] of checks) console.log(`${ok ? 'pass' : 'FAIL'}  ${n}${ok || !why ? '' : `: ${why}`}`);
  process.exit(checks.every((c) => c[1]) ? 0 : 1);
}

if (process.argv[1] && resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  const args = process.argv.slice(2);
  const opt = (n) => { const i = args.indexOf(n); return i < 0 ? undefined : args[i + 1]; };
  const only = opt('--only')?.split(',');
  const max = Number(opt('--max') ?? 5);
  if (args.includes('--selftest')) selftest();
  else if (args.includes('--list')) {
    for (const r of RULES) console.log(`${r.group.padEnd(9)} ${r.name}. Instead: ${r.instead}`);
    for (const [g, n, , i] of MISSING) console.log(`${g.padEnd(9)} ${n}. Instead: ${i}`);
  } else if (args[0] === '--diff') {
    const [was, now] = [load(args[1]), load(args[2])].map((s) => new Map(scan(s, only).map((r) => [r.name, r.places.length || 1])));
    for (const name of new Set([...was.keys(), ...now.keys()])) {
      const [a, b] = [was.get(name) ?? 0, now.get(name) ?? 0];
      console.log(`${String(a).padStart(4)} -> ${String(b).padEnd(4)} ${a === b ? '    ' : b < a ? 'less' : 'MORE'}  ${name}`);
    }
  } else if (args[0] && !args[0].startsWith('--')) {
    const sources = load(args[0]);
    print(scan(sources, only), sources.length, max);
  } else console.log('node scan-code.mjs <folder> [--only motion,words] [--max 5] | --diff <old> <new> | --list | --selftest');
}
