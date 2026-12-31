/*
 * chrome.mjs: starts a throwaway headless Chrome and talks to it. Shared by measure.mjs and
 * flows.mjs. The profile is empty and deleted on close, so it is signed in to nothing.
 */
import { spawn } from 'node:child_process';
import { existsSync, globSync, mkdtempSync, rmSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';

export const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

export const openChrome = async () => {
  const chrome = [
    process.env.CHROME_PATH,
    ...['Library/Caches', '.cache'].flatMap((dir) => globSync(join(homedir(), dir, 'ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell'))).sort().reverse(),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ].find((p) => p && existsSync(p));
  if (!chrome) { console.error('No Chrome found. Set CHROME_PATH to the full path of Chrome or Chromium.'); process.exit(1); }
  const profile = mkdtempSync(join(tmpdir(), 'measure-'));
  const child = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  process.on('exit', () => child.kill()); // a script that crashes takes its browser with it
  const endpoint = await new Promise((done, fail) => {
    let text = '';
    const late = setTimeout(() => fail(new Error('Chrome did not start: ' + text.slice(-300))), 15000);
    child.stderr.on('data', (d) => { text += d; const m = text.match(/ws:\/\/\S+/); if (m) { clearTimeout(late); done(m[0]); } });
  });
  const ws = new WebSocket(endpoint);
  await new Promise((done, fail) => { ws.onopen = done; ws.onerror = () => fail(new Error('Could not connect to Chrome')); });
  let id = 0;
  const waiting = new Map(), pages = new Map();
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (!m.id) { pages.get(m.sessionId)?.(m); return; }
    const w = waiting.get(m.id); waiting.delete(m.id);
    m.error ? w.fail(new Error(`${w.method}: ${m.error.message}`)) : w.done(m.result);
  };
  const send = (method, params, sessionId) => new Promise((done, fail) => { waiting.set(++id, { done, fail, method }); ws.send(JSON.stringify({ id, method, params: params || {}, sessionId })); });

  /* 'POST /api/orders$=refused' in parts. A $ means the address ends there. */
  const rule = (text) => {
    const m = text.match(/^(?:(GET|POST|PUT|PATCH|DELETE)\s+)?(\S+?)(\$)?=(slow|never|refused|offline|\d{3}|[[{"].*)$/s);
    if (!m) throw new Error(`cannot read the fake "${text}". Write it as part-of-the-address=slow, never, refused, offline, a status number, or the JSON to answer with`);
    const [, method, part, ends, answer] = m;
    return { answer, hits: (url, how) => (!method || !how || method === how) && (ends ? url.split('?')[0].endsWith(part) : url.includes(part)) };
  };

  /* A tab with its own cookies and storage, so tasks that run side by side never see each other's
     data. `errors` collects what the page logs as an error, and `go` returns once it is quiet. */
  const newPage = async () => {
    const { browserContextId } = await send('Target.createBrowserContext');
    const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const errors = [], open = new Set();
    let loaded = false, quietSince = Date.now(), fakes = [];
    /* A request that a fake covers gets the fake answer. A slow one no longer counts as open, so
       the page can be looked at while it waits. */
    const answer = async ({ requestId, networkId, request, resourceType }) => {
      const go = () => page.send('Fetch.continueRequest', { requestId });
      const say = (status, body) => page.send('Fetch.fulfillRequest', { requestId, responseCode: status, body: Buffer.from(body).toString('base64'), responseHeaders: Object.entries({ 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': request.headers.Origin || '*', 'Access-Control-Allow-Credentials': 'true' }).map(([name, value]) => ({ name, value })) });
      const fake = request.method !== 'OPTIONS' && resourceType !== 'Document' && fakes.find((f) => f.hits(request.url, request.method));
      if (!fake) return go();
      if (/^(slow|never)$/.test(fake.answer)) { open.delete(networkId); if (fake.answer === 'never') return; await sleep(3000); return go(); }
      if (fake.answer === 'offline') return page.send('Fetch.failRequest', { requestId, errorReason: 'InternetDisconnected' });
      return /^(refused|\d{3})$/.test(fake.answer) ? say(+fake.answer || 500, '{"error":"The test refused this request"}') : say(200, fake.answer);
    };
    const forced = (url) => fakes.some((f) => f.hits(url || '', ''));
    pages.set(sessionId, (m) => {
      if (m.method === 'Fetch.requestPaused') answer(m.params).catch(() => { /* the page moved on */ });
      if (m.method === 'Page.loadEventFired') loaded = true;
      if (m.method === 'Network.requestWillBeSent') open.add(m.params.requestId);
      if (/Network\.loading(Finished|Failed)/.test(m.method)) { open.delete(m.params.requestId); quietSince = Date.now(); }
      if (m.method === 'Runtime.exceptionThrown') errors.push((m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).split('\n')[0]);
      if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error' && !fakes.length) errors.push(m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').split('\n')[0]);
      if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !forced(m.params.entry.url)) errors.push(`${m.params.entry.text} ${m.params.entry.url || ''}`);
    });
    const page = { errors, send: (method, params) => send(method, params, sessionId) };
    page.evaluate = async (expression) => {
      const r = await page.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text).split('\n').slice(0, 2).join(' '));
      return r.result.value;
    };
    page.fake = async (rules) => {
      fakes = rules.map(rule);
      await page.send(fakes.length ? 'Fetch.enable' : 'Fetch.disable', fakes.length ? { patterns: [{ urlPattern: '*' }] } : {});
    };
    page.size = async (width, height, { dark, reduced, zoom = 1, print } = {}) => {
      const touch = zoom === 1 && width < 768;
      await page.send('Emulation.setDeviceMetricsOverride', { width: Math.round(width / zoom), height: Math.round((touch ? 844 : height) / zoom), deviceScaleFactor: zoom, mobile: touch });
      await page.send('Emulation.setTouchEmulationEnabled', { enabled: touch });
      await page.send('Emulation.setEmulatedMedia', { media: print ? 'print' : '', features: [{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }, { name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] });
    };
    page.go = async (url) => {
      errors.length = 0; open.clear(); loaded = false; quietSince = Date.now();
      const nav = await page.send('Page.navigate', { url });
      if (nav.errorText) throw new Error(`${url}: ${nav.errorText}`);
      for (let t = 0; t < 150 && !(loaded && open.size === 0 && Date.now() - quietSince > 400); t++) await sleep(100);
    };
    page.until = async (expression) => {
      for (let t = 0; t < 150; t++) { if (await page.evaluate(`!!(${expression})`)) return true; await sleep(100); }
      return false;
    };
    page.picture = async (full) => {
      const clip = full ? await page.evaluate('({ x: 0, y: 0, width: document.documentElement.clientWidth, height: Math.min(document.documentElement.scrollHeight, 12000), scale: 1 })') : undefined;
      const { data } = await page.send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip, captureBeyondViewport: true } : {}) });
      return Buffer.from(data, 'base64');
    };
    page.close = () => send('Target.disposeBrowserContext', { browserContextId });
    for (const d of ['Page', 'Runtime', 'Network', 'Log']) await page.send(`${d}.enable`);
    return page;
  };

  const close = async () => {
    try { await Promise.race([send('Browser.close'), sleep(2000)]); } catch { /* already closing */ }
    ws.close();
    await Promise.race([new Promise((done) => child.once('exit', done)), sleep(3000)]);
    if (child.exitCode === null) child.kill();
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  };
  return { newPage, close };
};
