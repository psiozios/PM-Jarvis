/*
 * ui-metrics.js: measures a rendered page against config/design-standard.md.
 *
 * Ways to run it are in scripts/README.md. It only reads. No network, no storage, no
 * clicks, no DOM writes, nothing left behind except window.__ui.
 *
 * Returns an array of short lines (some tools cut long strings). Full detail:
 *   __ui.get('contrast')      every section below by name, as short lines
 *   __ui.run({ root: 'main' })  measure one region only
 *   __ui.run({ touch: true })   judge targets at the 44px touch size
 *
 * "exact" lines are findings when they fail. "heuristic" lines are where to look.
 * What it could not judge is listed too. Not measured is never a pass.
 *
 * It sees one state, one width and one theme. Run it again for each.
 */
(() => {
  const INTERACTIVE = [
    'a[href]', 'button', 'input:not([type="hidden"])', 'select', 'textarea', 'summary',
    '[role="button"]', '[role="link"]', '[role="checkbox"]', '[role="radio"]', '[role="switch"]',
    '[role="tab"]', '[role="menuitem"]', '[role="option"]', '[role="combobox"]', '[role="slider"]',
  ].join(',');
  const SCALE = new Set([0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128]);

  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const colorCache = new Map();

  /* Any CSS color, including oklch() and color-mix(), to [r, g, b, a]. */
  const rgba = (value) => {
    if (!value || value === 'none' || value === 'transparent') return [0, 0, 0, 0];
    if (colorCache.has(value)) return colorCache.get(value);
    const plain = value.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)$/);
    let out;
    if (plain) {
      const a = plain[4] === undefined ? 1 : plain[4].endsWith('%') ? parseFloat(plain[4]) / 100 : +plain[4];
      out = [+plain[1], +plain[2], +plain[3], a];
    } else {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = '#000';
      ctx.fillStyle = value;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      out = [d[0], d[1], d[2], d[3] / 255];
    }
    colorCache.set(value, out);
    return out;
  };
  const over = (top, under) => {
    const a = top[3];
    return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat(1);
  };
  const channel = (v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const luminance = (c) => 0.2126 * channel(c[0]) + 0.7152 * channel(c[1]) + 0.0722 * channel(c[2]);
  const ratio = (a, b) => {
    const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const stopsOf = (s) => /url\(/.test(s.backgroundImage) ? [] : (s.backgroundImage.match(/(?:rgba?|hsla?|oklch|oklab|lab|lch|color)\([^()]*\)/g) || []).map(rgba); // the colors of a gradient
  const onLetters = (s) => /text/.test(s.webkitBackgroundClip || s.backgroundClip || '');
  const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const oklch = (c) => {
    const [r, g, b] = c.slice(0, 3).map(channel);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return { c: Math.hypot(A, B), h: (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
  };

  const px = (v) => parseFloat(v) || 0;
  const bump = (map, key, by = 1) => map.set(key, (map.get(key) || 0) + by);
  const top = (map, n = 12) => [...map].sort((a, b) => b[1] - a[1]).slice(0, n);
  const clip = (s, n = 60) => {
    const t = (s || '').replace(/\s+/g, ' ').trim();
    return t.length > n ? t.slice(0, n - 1) + '\u2026' : t;
  };
  const name = (el) => {
    const id = el.id && !/\d{3,}|:/.test(el.id) ? '#' + el.id : '';
    const cls = typeof el.className === 'string'
      ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((c) => '.' + c).join('') : '';
    return el.localName + id + (id ? '' : cls);
  };

  const deep = (root, out = []) => {
    for (const el of root.querySelectorAll('*')) {
      out.push(el);
      if (el.shadowRoot) deep(el.shadowRoot, out);
    }
    return out;
  };
  const parentOf = (el) => el.parentElement || (el.getRootNode() instanceof ShadowRoot ? el.getRootNode().host : null);

  const run = (options = {}) => {
    const rootEl = options.root ? document.querySelector(options.root) : document.body;
    if (!rootEl) return ['No element matches ' + options.root];
    const vw = document.documentElement.clientWidth;
    const vh = Math.round(innerHeight * vw / innerWidth); // a phone zooms out to fit wide content
    const touch = options.touch ?? vw < 768;
    const styles = new Map();
    const css = (el) => {
      if (!styles.has(el)) styles.set(el, getComputedStyle(el));
      return styles.get(el);
    };
    // A link for screen readers, cut down to a dot until it gets the focus
    const clippedAway = (s) => { const [t, r, b, l] = (s.clip.match(/-?[\d.]+/g) || []).map(Number); return (s.position === 'absolute' && b - t <= 2 && r - l <= 2) || /^inset\((?:50|100)%/.test(s.clipPath); };
    const shown = new Map();
    const visible = (el) => {
      if (shown.has(el)) return shown.get(el);
      const s = css(el);
      const p = parentOf(el);
      let ok = s.display !== 'none' && s.visibility !== 'hidden' && px(s.opacity) > 0.05 && (!el.checkVisibility || el.checkVisibility()); // the last one knows what a closed <details> hides
      if (ok && s.position === 'absolute' && (px(s.width) <= 1 || px(s.height) <= 1) && s.overflow !== 'visible') ok = false;
      if (ok && clippedAway(s)) ok = false;
      if (ok && p && p !== document.documentElement) ok = visible(p);
      shown.set(el, ok);
      return ok;
    };
    const box = (el) => el.getBoundingClientRect();
    const sized = (el) => { const r = box(el); return r.width > 0 && r.height > 0; };
    const all = deep(rootEl).concat(rootEl).filter((el) => el.namespaceURI !== 'http://www.w3.org/2000/svg' && visible(el) && sized(el));
    const inView = (r) => r.top < vh && r.bottom > 0 && r.left < vw && r.right > 0;
    const detail = {};

    /* Final colors of an element's ink and of what is behind it. Walks from the page down, so a
       faded group fades its background too. `why` is set when the answer cannot be known. */
    const scheme = css(document.documentElement).colorScheme;
    const darkPage = /dark/.test(scheme) && (!/light/.test(scheme) || matchMedia('(prefers-color-scheme: dark)').matches);
    const blend = (a, b, o) => [0, 1, 2].map((i) => a[i] * o + b[i] * (1 - o)).concat(1);
    const paint = (el, ink, rect, light) => { // on a gradient: its darkest color, or its lightest when `light` is set
      const chain = [];
      for (let n = el; n; n = parentOf(n)) chain.unshift(n);
      let why = '', gradient = false;
      const step = (i, under) => {
        const s = css(chain[i]);
        const c = rgba(s.backgroundColor);
        const stops = onLetters(s) ? [] : stopsOf(s);
        const picture = s.backgroundImage !== 'none' && !onLetters(s) && !stops.length;
        const covered = c[3] >= 0.999 || (stops.length > 0 && stops.every((g) => g[3] >= 0.999));
        if (covered && !picture) { why = ''; gradient = false; }
        if (picture) why = 'picture behind';
        if (s.mixBlendMode !== 'normal') why = 'blend mode';
        let mine = c[3] > 0 ? over(c, under) : under;
        if (stops.length) { gradient = true; const laid = stops.map((g) => over(g, mine)).sort((a, b) => luminance(a) - luminance(b)); mine = light ? laid[laid.length - 1] : laid[0]; }
        const inner = i === chain.length - 1 ? { bg: mine, fg: ink ? over(rgba(ink), mine) : mine } : step(i + 1, mine);
        const o = px(s.opacity);
        return o < 1 ? { bg: blend(inner.bg, under, o), fg: blend(inner.fg, under, o) } : inner;
      };
      const out = step(0, darkPage ? [18, 18, 18, 1] : [255, 255, 255, 1]);
      const ownStops = onLetters(css(el)) ? [] : stopsOf(css(el)), ownGround = rgba(css(el).backgroundColor)[3] >= 0.999 || (ownStops.length > 0 && ownStops.every((g) => g[3] >= 0.999));
      if (!why && rect && !ownGround && el.getRootNode() === document) {
        const x = rect.left + Math.min(rect.width / 2, 40), y = rect.top + rect.height / 2;
        if (x >= 0 && y >= 0 && x < vw && y < vh) {
          const stack = document.elementsFromPoint(x, y);
          const at = stack.indexOf(el);
          for (const n of at < 0 ? [] : stack.slice(at + 1)) {
            const c = rgba(css(n).backgroundColor);
            if (n.contains(el)) { if (c[3] >= 0.999 || (stopsOf(css(n)).length && stopsOf(css(n)).every((g) => g[3] >= 0.999))) break; continue; }
            if (/^(img|video|canvas|svg|picture|iframe)$/.test(n.localName) || css(n).backgroundImage !== 'none' || c[3] > 0) { why = 'another layer behind, ' + name(n); break; }
          }
        }
      }
      return { ...out, why, gradient };
    };

    /* Text runs: one entry per element that owns visible text. */
    const texts = [];
    const walker = (root) => {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const seen = new Map();
      while (w.nextNode()) {
        const t = w.currentNode.data.replace(/\s+/g, ' ').trim();
        const el = w.currentNode.parentElement;
        if (!t || !el || /^(script|style|noscript|template|title)$/.test(el.localName)) continue;
        if (el.namespaceURI === 'http://www.w3.org/2000/svg' || !visible(el) || !sized(el)) continue;
        if (seen.has(el)) { seen.get(el).text += ' ' + t; continue; }
        const range = document.createRange();
        range.selectNodeContents(w.currentNode);
        const entry = { el, text: t, rect: range.getBoundingClientRect() };
        seen.set(el, entry);
        texts.push(entry);
      }
    };
    walker(rootEl);
    for (const el of deep(rootEl)) if (el.shadowRoot) walker(el.shadowRoot);
    for (const el of all) { // what a field shows is text too: its value, or the option chosen
      const says = el.localName === 'select' ? el.selectedOptions[0]?.text : el.localName === 'textarea' || (el.localName === 'input' && !/^(checkbox|radio|range|file|color|password|image)$/.test(el.type)) ? el.value : '';
      if (says?.trim() && !el.closest('[aria-hidden="true"]')) texts.push({ el, text: says.replace(/\s+/g, ' ').trim(), rect: box(el), field: true });
    }

    const inert = (el) => !!el.closest('[disabled],[aria-disabled="true"],[data-disabled]');

    /* 1. Type */
    const sizes = new Map(), weights = new Map(), families = new Map();
    const small = [], thin = [], long = [], tight = [], shout = [];
    for (const t of texts) {
      const s = css(t.el);
      const size = Math.round(px(s.fontSize) * 10) / 10;
      const weight = +s.fontWeight;
      bump(sizes, size, t.text.length);
      bump(weights, weight, t.text.length);
      bump(families, s.fontFamily.split(',')[0].replace(/["']/g, ''), t.text.length);
      const line = `${size}px "${clip(t.text, 40)}" ${name(t.el)}`;
      if (size < 12) small.push(line);
      if (weight < 400) thin.push(line);
      const lh = s.lineHeight === 'normal' ? size * 1.2 : px(s.lineHeight);
      const b = box(t.el);
      const inner = b.height - px(s.paddingTop) - px(s.paddingBottom);
      const lines = Math.round(inner / lh);
      if (lines >= 2 && t.el.children.length === 0 && !t.field) {
        const per = Math.round(t.text.length / lines);
        if (per > 80) long.push(`${per} characters a line, "${clip(t.text, 40)}" ${name(t.el)}`);
        if (lines >= 3 && lh / size < 1.35) tight.push(`line height ${(lh / size).toFixed(2)} on ${lines} lines, "${clip(t.text, 40)}"`);
      }
      if (s.textTransform === 'uppercase' && t.text.length > 24) shout.push(`"${clip(t.text, 50)}" ${name(t.el)}`);
    }
    detail.type = [
      `sizes (px, by characters): ${top(sizes, 16).map(([k, v]) => `${k} (${v})`).join(', ')}`,
      `weights: ${top(weights).map(([k, v]) => `${k} (${v})`).join(', ')}`,
      `families: ${top(families, 6).map(([k, v]) => `${k} (${v})`).join(', ')}`,
      ...small.map((x) => 'under 12px: ' + x), ...thin.map((x) => 'weight under 400: ' + x),
      ...long.map((x) => 'long line: ' + x), ...tight.map((x) => 'tight: ' + x), ...shout.map((x) => 'long uppercase: ' + x),
    ];

    /* 2. Contrast: text, icon-only controls, field edges */
    const pairs = new Map();
    const unsure = [];
    const onLayer = (el) => { // a picture or a panel under the text that is not one of its parents, anywhere on the page
      let base = el; while (base !== rootEl && parentOf(base) && ![rgba(css(base).backgroundColor), ...(onLetters(css(base)) ? [] : stopsOf(css(base)))].some((c) => c[3] > 0.95)) base = parentOf(base);
      const r = box(el), x = r.left + r.width / 2, y = r.top + r.height / 2;
      return all.find((n) => base.contains(n) && !n.contains(el) && !el.contains(n) && (/^(img|video|canvas|picture|iframe)$/.test(n.localName) || css(n).backgroundImage !== 'none' || rgba(css(n).backgroundColor)[3] > 0.5) && box(n).left <= x && box(n).right >= x && box(n).top <= y && box(n).bottom >= y);
    };
    const judge = (el, ink, text, size, weight, kind, rect) => { // ink is one color, or the colors of a gradient on the letters
      if (inert(el)) return;
      const say = (why) => unsure.push(`"${clip(text, 28)}" ${name(el)}: ${why}`);
      const inks = Array.isArray(ink) ? ink : [ink], ground = inks === ink ? parentOf(el) : el, first = paint(ground, inks[0], rect);
      if (first.why) return say(first.why);
      const need = kind === 'text' ? (size >= 24 || (size >= 18.66 && weight >= 700) ? 3 : 4.5) : 3;
      const tries = inks.flatMap((one, i) => (first.gradient ? [0, 1] : [0]).map((light) => i || light ? paint(ground, one, rect, light) : first)).map((p) => ({ ...p, got: ratio(p.fg, p.bg), lighter: luminance(p.fg) > luminance(p.bg) })).sort((a, b) => b.got - a.got);
      const [p] = tries, got = p.got; // the best place along a gradient
      if (got >= need) { if (tries[tries.length - 1].got < need || tries.some((t) => t.lighter !== p.lighter)) say('passes on part of a gradient'); return; }
      const layer = onLayer(el);
      if (layer) return say('another layer behind, ' + name(layer));
      const key = `${hex(p.fg)} on ${hex(p.bg)} ${(Math.floor(got * 100) / 100).toFixed(2)}:1${tries.length > 1 ? ' at best along a gradient' : ''}, needs ${need}:1 (${kind}${size ? `, ${size}px` : ''})`;
      const e = pairs.get(key) || { n: 0, sample: `"${clip(text, 32)}" ${name(el)}` };
      e.n++;
      pairs.set(key, e);
    };
    for (const t of texts) {
      const s = css(t.el);
      if (onLetters(s) && rgba(s.webkitTextFillColor || s.color)[3] < 0.05) {
        const colors = s.backgroundImage.match(/(?:rgba?|hsla?|oklch|oklab|lab|lch|color)\([^()]*\)/g);
        if (colors) judge(t.el, colors, t.text, px(s.fontSize), +s.fontWeight, 'text', t.rect); else unsure.push(`"${clip(t.text, 28)}" ${name(t.el)}: a picture on the letters`);
        continue;
      }
      judge(t.el, s.webkitTextFillColor && s.webkitTextFillColor !== s.color ? s.webkitTextFillColor : s.color, t.text, px(s.fontSize), +s.fontWeight, 'text', t.rect);
    }
    for (const el of all) {
      if (/^(input|textarea)$/.test(el.localName) && el.placeholder && !el.value) {
        const p = getComputedStyle(el, '::placeholder');
        judge(el, p.color, 'placeholder: ' + el.placeholder, px(p.fontSize), +p.fontWeight, 'text');
      }
    }
    for (const el of all.filter((e) => e.matches(INTERACTIVE) && !(e.innerText || '').trim())) {
      const svg = el.querySelector('svg');
      if (!svg) continue;
      const mark = svg.querySelector('[stroke]:not([stroke="none"]),[fill]:not([fill="none"]),path') || svg;
      const s = getComputedStyle(mark);
      const ink = s.stroke !== 'none' ? s.stroke : s.fill;
      if (ink && ink !== 'none') judge(el, ink, el.getAttribute('aria-label') || 'icon', 0, 400, 'icon');
    }
    const edges3 = [];
    for (const el of all.filter((e) => e.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="submit"]):not([type="button"]):not([type="file"]):not([type="hidden"]),select,textarea') && !inert(e))) {
      let best = 1, unknown = false;
      for (let n = el; n && parentOf(n) && box(n).height <= box(el).height + 24; n = parentOf(n)) { // the line may sit on a wrapper that holds the field and its icon
        const s = css(n), inside = paint(n), outside = paint(parentOf(n));
        if (inside.why || outside.why) { unknown = true; break; }
        const sides = ['Top', 'Right', 'Bottom', 'Left'].filter((d) => px(s[`border${d}Width`]) > 0).map((d) => ratio(over(rgba(s[`border${d}Color`]), inside.bg), outside.bg));
        best = Math.max(best, ratio(inside.bg, outside.bg), ...sides);
      }
      if (unknown && best < 3) continue;
      if (best < 3) edges3.push(`field edge ${best.toFixed(2)}:1, aim for 3:1 unless a label or icon inside marks it: ${name(el)}`);
    }
    detail.contrast = [...pairs].sort((a, b) => b[1].n - a[1].n).map(([k, v]) => `${k}, ${v.n}x, ${v.sample}`).concat(edges3);
    detail.unsure = unsure;

    /* 3. Controls, names and targets */
    const isField = (el) => el.matches('select,textarea,input:not([type="submit"]):not([type="button"]):not([type="reset"])');
    const ownWords = (label) => { const c = label.cloneNode(true); c.querySelectorAll('select,textarea,input,button').forEach((x) => x.remove()); return c.textContent; };
    const accName = (el) => { // a menu's options and a field's value are never its name
      const by = el.getAttribute('aria-labelledby');
      const from = by ? by.split(/\s+/).map((id) => document.getElementById(id)?.textContent || '').join(' ') : '';
      const label = el.labels && el.labels.length ? [...el.labels].map(ownWords).join(' ') : '';
      const alt = isField(el) ? '' : [...el.querySelectorAll('img[alt],svg title,[aria-label]')].map((x) => x.alt || x.getAttribute('aria-label') || x.textContent).join(' ');
      return clip([el.getAttribute('aria-label'), from, label, isField(el) ? '' : el.innerText, alt, el.title, el.localName === 'input' && !isField(el) ? el.value : ''].find((x) => x && x.trim()) || '');
    };
    const hidden = (el) => !!el.closest('[aria-hidden="true"],[inert]');
    const controls = all.filter((el) => el.matches(INTERACTIVE) && !hidden(el));
    const unnamed = controls.filter((el) => !accName(el) && !el.placeholder).map((el) => `${name(el)} at ${Math.round(box(el).left)},${Math.round(box(el).top)}`);
    const placeholderOnly = controls.filter((el) => el.matches('input,textarea') && el.placeholder && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby') && !(el.labels && el.labels.length)).map((el) => `"${clip(el.placeholder, 40)}" ${name(el)}`);
    const fake = all.filter((el) => css(el).cursor === 'pointer' && !el.matches('label,option') && !el.closest(INTERACTIVE + ',label') && !el.querySelector(INTERACTIVE) && css(parentOf(el) || el).cursor !== 'pointer').map((el) => `${name(el)} "${clip(el.innerText, 32)}"`);

    const reach = (el) => {
      const r = box(el);
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const hits = (x, y) => { const e = document.elementFromPoint(x, y); return !!e && (e === el || el.contains(e) || (el.labels && [...el.labels].some((l) => l.contains(e)))); };
      if (!hits(cx, cy)) return [r.width, r.height];
      const out = (dx, dy) => { let n = 0; while (n < 44 && hits(cx + dx * (n + 1), cy + dy * (n + 1))) n++; return n; };
      return [Math.max(r.width, out(-1, 0) + out(1, 0) + 1), Math.max(r.height, out(0, -1) + out(0, 1) + 1)];
    };
    const inlineLink = (el) => el.localName === 'a' && css(el).display === 'inline' && parentOf(el) && parentOf(el).innerText.trim().length > el.innerText.trim().length + 12;
    const targets = controls.filter((el) => !inlineLink(el)).map((el) => {
      let [w, h] = [box(el).width, box(el).height];
      if ((w < 44 || h < 44) && inView(box(el))) [w, h] = reach(el);
      const around = el.labels && [...el.labels].find((l) => l.contains(el)); // all of a label around a checkbox can be pressed
      if (around) [w, h] = [Math.max(w, box(around).width), Math.max(h, box(around).height)];
      return { el, w, h, x: box(el).left + box(el).width / 2, y: box(el).top + box(el).height / 2 };
    });
    const under24 = targets.filter((t) => t.w < 24 || t.h < 24);
    const tooSmall = under24.filter((t) => targets.some((o) => {
      if (o.el === t.el || o.el.contains(t.el) || t.el.contains(o.el)) return false;
      const r = box(o.el);
      const dx = Math.max(r.left - t.x, 0, t.x - r.right), dy = Math.max(r.top - t.y, 0, t.y - r.bottom);
      const smallToo = o.w < 24 || o.h < 24;
      return Math.hypot(dx, dy) < 12 || (smallToo && Math.hypot(o.x - t.x, o.y - t.y) < 24);
    }));
    const line = (t) => `${Math.round(t.w)}x${Math.round(t.h)} "${accName(t.el) || '(no name)'}" ${name(t.el)}`;
    const under44 = targets.filter((t) => t.w < 44 || t.h < 44);
    detail.targets = [
      ...tooSmall.map((t) => 'fails 24px with spacing: ' + line(t)),
      ...under24.filter((t) => !tooSmall.includes(t)).map((t) => 'under 24px, passes on spacing: ' + line(t)),
      ...(touch ? under44.map((t) => 'under 44px on touch: ' + line(t)) : []),
    ];
    const noAlt = all.filter((el) => el.localName === 'img' && !el.hasAttribute('alt') && !el.getAttribute('aria-label') && !el.title && !hidden(el)).map((el) => name(el));
    const atRest = deep(rootEl).filter((el) => el.matches(INTERACTIVE) && !visible(el) && sized(el) && !hidden(el) && css(el).display !== 'none' && inView(box(el)))
      .filter((el) => { let n = el; for (let i = 0; n && i < 4; i++, n = parentOf(n)) if (css(n).visibility !== 'hidden' && px(css(n).opacity) <= 0.05) return true; return false; });
    detail.names = [...unnamed.map((x) => 'no accessible name: ' + x), ...noAlt.map((x) => 'image without alt: ' + x), ...placeholderOnly.map((x) => 'placeholder is the only label: ' + x), ...fake.map((x) => 'looks clickable, is not a control: ' + x), ...atRest.slice(0, 12).map((el) => `invisible at rest, check focus and touch: ${accName(el) || name(el)}`)];
    detail.forms = [
      ...controls.filter((el) => el.type === 'number' && /amount|price|fee|balance|limit|value/i.test([el.name, el.id, accName(el)].join(' '))).map((el) => `amount as type="number", use text with inputmode="decimal": ${accName(el) || name(el)}`),
      ...all.filter((el) => el.matches('button[type="submit"]:disabled,input[type="submit"]:disabled')).map((el) => `submit is disabled, check that the reason is visible: ${accName(el) || name(el)}`),
      ...(vw < 768 ? controls.filter((el) => el.matches('input:not([type="checkbox"]):not([type="radio"]),select,textarea') && px(css(el).fontSize) < 16).map((el) => `${px(css(el).fontSize)}px field text on a phone, iOS zooms under 16px: ${accName(el) || name(el)}`) : []),
    ];

    /* 4. Color families and the filled actions */
    const hues = [];
    const grays = new Map();
    const note = (raw, el, where, area) => {
      const c = rgba(raw);
      if (c[3] < 0.15) return;
      const o = oklch(c);
      if (o.c < 0.035) { bump(grays, hex(c)); return; }
      const live = !!el.closest(INTERACTIVE);
      let f = hues.find((h) => Math.min(Math.abs(h.h - o.h), 360 - Math.abs(h.h - o.h)) <= 22);
      if (!f) hues.push(f = { h: o.h, n: 0, live: 0, still: 0, area: 0, shades: new Map(), where: new Map(), sample: '' });
      f.n++;
      f.area += area;
      live ? f.live++ : f.still++;
      bump(f.shades, hex(c));
      bump(f.where, where);
      if (!f.sample) f.sample = `${name(el)} "${clip(el.innerText, 24)}"`;
    };
    for (const t of texts) note(css(t.el).color, t.el, 'text', 0);
    for (const el of all) {
      const s = css(el), r = box(el);
      note(s.backgroundColor, el, 'fill', r.width * r.height);
      if (px(s.borderTopWidth) && s.borderTopStyle !== 'none') note(s.borderTopColor, el, 'border', 0);
      if (px(s.borderLeftWidth) && s.borderLeftStyle !== 'none' && s.borderLeftColor !== s.borderTopColor) note(s.borderLeftColor, el, 'border', 0);
    }
    for (const svg of deep(rootEl).filter((e) => e.localName === 'svg' && visible(e) && sized(e))) {
      const inner = svg.querySelector('[stroke]:not([stroke="none"]),[fill]:not([fill="none"])') || svg;
      const s = getComputedStyle(inner);
      note(s.stroke !== 'none' ? s.stroke : s.fill, svg.closest(INTERACTIVE) || parentOf(svg) || svg, 'icon', 0);
    }
    hues.sort((a, b) => b.n - a.n);
    detail.color = [
      ...hues.map((f) => `hue ${Math.round(f.h)}: ${f.n} uses (${f.live} on controls, ${f.still} on static), ${top(f.where, 4).map(([k, v]) => `${k} ${v}`).join(', ')}, shades ${top(f.shades, 5).map(([k]) => k).join(' ')}, first seen ${f.sample}`),
      `grays: ${grays.size} distinct, ${top(grays, 12).map(([k, v]) => `${k} (${v})`).join(', ')}`,
    ];

    const filled = controls.filter((el) => {
      if (el.matches('input:not([type="submit"]):not([type="button"]),select,textarea,[role="option"],[role="switch"],[role="checkbox"],[role="radio"]')) return false;
      if (el.matches('[aria-selected="true"],[aria-pressed="true"],[aria-current]:not([aria-current="false"]),[data-selected]')) return false;
      const stops = onLetters(css(el)) ? [] : stopsOf(css(el)), own = stops.length ? stops : [rgba(css(el).backgroundColor)];
      if (onLetters(css(el)) || own.some((c) => c[3] < 0.5)) return false;
      const under = paint(parentOf(el) || el).bg;
      return own.some((c) => ratio(over(c, under), under) >= 3 || (oklch(c).c > 0.08 && ratio(over(c, under), under) > 1.6));
    });
    const filledView = filled.filter((el) => inView(box(el)));
    detail.actions = filled.map((el) => `filled: "${accName(el)}" ${name(el)}${inView(box(el)) ? ' (first view)' : ''}`);

    /* 4b. Values in use */
    const inks = new Map(), radii = new Map(), shadows = new Map();
    let boldChars = 0, chars = 0;
    for (const t of texts) {
      const s = css(t.el), c = rgba(s.color);
      if (c[3] > 0.05) bump(inks, hex(c));
      chars += t.text.length;
      if (+s.fontWeight >= 600) boldChars += t.text.length;
    }
    for (const el of all) {
      const s = css(el), rad = px(s.borderTopLeftRadius);
      if (rad > 0) bump(radii, rad >= Math.min(box(el).width, box(el).height) / 2 ? 'pill' : rad + 'px');
      if (s.boxShadow !== 'none') bump(shadows, clip(s.boxShadow, 56));
    }
    const inkList = [...inks.keys()], twins = [];
    const rgb = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
    inkList.forEach((a, i) => inkList.slice(i + 1).forEach((b) => { if (Math.max(...rgb(a).map((v, k) => Math.abs(v - rgb(b)[k]))) <= 10) twins.push(`${a} and ${b}`); }));
    const boldShare = Math.round(100 * boldChars / (chars || 1));
    detail.values = [
      `text colors: ${inks.size}, ${top(inks, 10).map(([k, v]) => `${k} (${v})`).join(', ')}`,
      `radii: ${radii.size}, ${top(radii, 8).map(([k, v]) => `${k} (${v})`).join(', ')}`,
      `shadows: ${shadows.size}, ${top(shadows, 4).map(([k, v]) => `${k} (${v})`).join(' ; ')}`,
      `bold: ${boldShare}% of the text`,
      ...twins.map((x) => 'nearly the same text color: ' + x),
    ];

    /* 5. Spacing */
    const gaps = new Map();
    const off = new Map();
    const record = (v, el, what) => {
      const n = Math.round(v * 10) / 10;
      if (n < 2) return;
      bump(gaps, n);
      if (n % 4 !== 0 && n !== 2 && n !== 6) {
        const e = off.get(n) || { n: 0, sample: `${what} on ${name(el)}` };
        e.n++;
        off.set(n, e);
      }
    };
    const grouping = [];
    for (const el of all) {
      const s = css(el);
      const kids = [...el.children].filter((k) => visible(k) && sized(k));
      const flexy = /flex|grid/.test(s.display);
      if (flexy && kids.length > 1) {
        if (s.rowGap !== 'normal') record(px(s.rowGap), el, 'row gap');
        if (s.columnGap !== 'normal' && s.columnGap !== s.rowGap) record(px(s.columnGap), el, 'column gap');
      }
      for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
        record(px(s['padding' + side]), el, 'padding');
        // An automatic margin is whatever space is left over, so nobody chose it.
        if (/Top|Bottom/.test(side) && el.computedStyleMap?.().get('margin-' + side.toLowerCase())?.value !== 'auto') record(px(s['margin' + side]), el, 'margin');
      }
      const column = /flex/.test(s.display) && /column/.test(s.flexDirection) || /grid/.test(s.display) && s.gridTemplateColumns.split(' ').length === 1;
      if (column && kids.length > 1 && s.rowGap !== 'normal') {
        const outer = px(s.rowGap);
        for (const k of kids) {
          const ks = css(k);
          const inner = px(ks.rowGap);
          const framed = px(ks.borderTopWidth) > 0 || rgba(ks.backgroundColor)[3] > 0.05;
          if (/flex|grid/.test(ks.display) && /column/.test(ks.flexDirection) && k.children.length > 1 && inner > 0 && outer <= inner && !framed) {
            grouping.push(`${outer}px between groups, ${inner}px inside: ${name(el)} > ${name(k)}`);
          }
        }
      }
      const bordered = px(s.borderTopWidth) > 0 && px(s.borderBottomWidth) > 0 || (px(s.borderTopLeftRadius) > 0 && rgba(s.backgroundColor)[3] > 0.5);
      if (bordered && flexy && kids.length > 1) {
        const pad = Math.min(px(s.paddingTop), px(s.paddingLeft));
        const g = Math.max(px(s.rowGap), /column/.test(s.flexDirection) ? 0 : px(s.columnGap));
        if (pad > 0 && g > pad + 4) grouping.push(`padding ${pad}px is smaller than the ${g}px gap inside: ${name(el)}`);
      }
    }
    const total = [...gaps.values()].reduce((a, b) => a + b, 0) || 1;
    const onGrid = [...gaps].filter(([k]) => k % 4 === 0 || k === 2 || k === 6).reduce((a, [, v]) => a + v, 0);
    detail.spacing = [
      `values (px): ${top(gaps, 20).map(([k, v]) => `${k} (${v})`).join(', ')}`,
      `off the 4px grid: ${[...off].sort((a, b) => b[1].n - a[1].n).slice(0, 12).map(([k, v]) => `${k}px x${v.n} (${v.sample})`).join(', ') || 'none'}`,
      `on the grid but off the common steps: ${[...gaps].filter(([k]) => k % 4 === 0 && !SCALE.has(k)).map(([k, v]) => `${k} (${v})`).join(', ') || 'none'}`,
      ...[...new Set(grouping)].map((x) => 'grouping: ' + x),
    ];

    /* 6. Alignment: left edges, and pairs that miss each other by 1 to 3px */
    const edges = new Map();
    for (const t of texts) {
      if (t.el.closest('td,th,[role="cell"],[role="gridcell"]') || /center|right|end/.test(css(t.el).textAlign) || !inView(t.rect)) continue;
      const x = Math.round(t.rect.left);
      const e = edges.get(x) || { n: 0, sample: `"${clip(t.text, 24)}"` };
      e.n++;
      edges.set(x, e);
    }
    const xs = [...edges.keys()].sort((a, b) => a - b);
    const near = [];
    xs.forEach((x, i) => {
      const y = xs[i + 1];
      if (y - x >= 1 && y - x <= 3 && edges.get(x).n + edges.get(y).n >= 3) near.push(`${x}px and ${y}px: ${edges.get(x).sample} and ${edges.get(y).sample}`);
    });
    // A card, panel or table also has a side: a title at 21px above a table that starts at 24px reads as a mistake.
    const follows = (el) => [el, el.parentElement, el.parentElement?.parentElement].some((n) => {
      const a = n?.previousElementSibling && box(n.previousElementSibling), b = n && box(n);
      return a?.width && a.height < 40 && a.top < b.bottom && a.bottom > b.top && Math.abs(b.left - a.right) < 25;
    });
    const sides = new Map();
    const side = (x, el, big) => sides.set(Math.round(x), [...(sides.get(Math.round(x)) || []), { el, big, top: Math.round(box(el).top) }]);
    for (const t of texts) if (css(t.el).display !== 'inline' && getComputedStyle(t.el, '::before').content === 'none' && !/center|right|end/.test(css(t.el).textAlign) && !follows(t.el)) side(t.rect.left, t.el);
    for (const el of all) {
      const s = css(el), b = box(el);
      if (b.width > 120 && b.height > 40 && (rgba(s.backgroundColor)[3] > 0.04 || px(s.borderLeftWidth) > 0 || s.boxShadow !== 'none')) side(b.left, el, true);
    }
    const kept = (g) => g.some((a) => a.big) || new Set(g.map((a) => a.top)).size > 2;
    for (const [x, a] of sides) for (const d of [2, 3]) {
      const b = sides.get(x + d);
      if (!b || !(a.some((p) => p.big) || b.some((q) => q.big)) || !kept(a) || !kept(b) || a.some((p) => b.some((q) => p.el.contains(q.el) || q.el.contains(p.el)))) continue;
      near.push(`${x}px and ${x + d}px: ${name(a[0].el)} and ${name(b[0].el)}`);
    }
    const strays = texts.filter((t) => css(t.el).textAlign === 'center' && t.text.length > 90).map((t) => `long centered text: "${clip(t.text, 40)}"`);
    detail.alignment = [`left edges in view: ${[...edges].sort((a, b) => b[1].n - a[1].n).slice(0, 14).map(([k, v]) => `${k} (${v.n})`).join(', ')}`, ...near.map((x) => 'near miss: ' + x), ...strays];

    /* 7. What is loudest in the first view, as a rough squint test */
    const loud = texts.filter((t) => inView(t.rect)).map((t) => {
      const s = css(t.el);
      const { bg, fg } = paint(t.el, s.color);
      const pull = px(s.fontSize) ** 1.4 * (+s.fontWeight >= 600 ? 1.35 : 1) * (0.35 + ratio(fg, bg) / 21) * (oklch(fg).c > 0.08 ? 1.15 : 1);
      return { pull, text: clip(t.text, 40), size: px(s.fontSize) };
    });
    for (const el of filledView) loud.push({ pull: 90 + Math.min(box(el).width * box(el).height, 9000) / 120, text: `[button] ${accName(el)}`, size: px(css(el).fontSize) });
    loud.sort((a, b) => b.pull - a.pull);
    detail.loudest = loud.slice(0, 10).map((l, i) => `${i + 1}. ${l.text} (${l.size}px)`);

    /* 8. Motion and focus, from computed styles and readable stylesheets */
    const motion = new Map();
    const LAYOUT = /^(width|height|top|left|right|bottom|margin|padding|inset|border-width|max-height|min-height|font-size)/;
    for (const el of all) {
      const s = css(el);
      const props = s.transitionProperty.split(/,\s*/), times = s.transitionDuration.split(/,\s*/), curves = s.transitionTimingFunction.split(/,\s*(?![^(]*\))/);
      props.forEach((p, i) => {
        const raw = times[i % times.length];
        const ms = raw.endsWith('ms') ? px(raw) : px(raw) * 1000;
        if (!ms) return;
        const curve = curves[i % curves.length];
        const add = (why) => bump(motion, `${why} (${name(el)})`);
        if (p === 'all') add('transition on every property');
        if (LAYOUT.test(p)) add(`animates ${p}, which moves layout`);
        if (/^(ease-in|cubic-bezier\(0\.42, 0, 1, 1\))$/.test(curve)) add('ease-in curve');
        if (ms > 300 && !el.closest('[role="dialog"],dialog,[role="alertdialog"]')) add(`${ms}ms transition on ${p}`);
      });
    }
    for (const a of document.getAnimations ? document.getAnimations() : []) {
      const el = a.effect && a.effect.target;
      if (!el || !rootEl.contains(el) || a.effect.getTiming().iterations !== Infinity || el.closest('[role="progressbar"],[aria-busy="true"]')) continue;
      bump(motion, `endless animation ${a.animationName || 'from script'} (${name(el)})`);
    }
    const late = options.untilScroll || []; // measure.mjs scrolls past everything first and hands over what was waiting
    if (late.length) bump(motion, 'text nobody sees until they scroll to it', late.length);
    /* Movement needs a reduced-motion version. A color or an opacity that fades does not. */
    const TRAVEL = /\b(all|transform|translate|scale|rotate|inset|top|left|right|bottom|width|height|margin|padding|grid-template)\b/;
    const travels = new Set(), playing = [], movingFrames = new Set();
    let reduced = false, focusStyle = false, killsOutline = 0, hidSheets = 0, hoverRules = 0, hoverGated = 0;
    const rules = (list, gated) => {
      for (const r of list) {
        const cond = r.conditionText || (r.media && r.media.mediaText) || '';
        if (/prefers-reduced-motion/.test(cond)) reduced = true;
        if (r.type === 7 && /[\s{;](transform|translate|scale|rotate|inset|top|left|right|bottom|width|height|margin[a-z-]*|background-position[a-z-]*|stroke-dashoffset):/.test(r.cssText)) movingFrames.add(r.name);
        if (r.selectorText) {
          if (/[1-9]/.test(r.style.transitionDuration) && TRAVEL.test(r.style.transitionProperty)) travels.add(r.selectorText);
          if (/[1-9]/.test(r.style.animationDuration)) playing.push([r.style.animationName, r.selectorText]);
          if (/:focus-visible|\[data-focus-visible/.test(r.selectorText) && !/outline:\s*(none|0)/.test(r.cssText.replace(/outline-offset[^;]*;/g, ''))) focusStyle = true;
          if (/:focus/.test(r.selectorText) && /outline:\s*(none|0(px)?)\b/.test(r.cssText)) killsOutline++;
          if (/:hover/.test(r.selectorText)) gated ? hoverGated++ : hoverRules++;
        }
        if (r.cssRules && r.cssRules.length) rules(r.cssRules, gated || /hover:\s*hover/.test(cond));
      }
    };
    for (const sheet of [...document.styleSheets, ...(document.adoptedStyleSheets || [])]) { try { rules(sheet.cssRules, false); } catch { hidSheets++; } }
    for (const [frames, where] of playing) if (frames.split(/,\s*/).some((f) => movingFrames.has(f))) travels.add(where);
    for (const el of all) { const s = css(el); if (s.transitionDuration.split(',').some((d) => px(d) > 0) && TRAVEL.test(s.transitionProperty)) travels.add(name(el)); }
    for (const a of document.getAnimations ? document.getAnimations() : []) if (a.effect?.getKeyframes?.().some((k) => ['transform', 'translate', 'scale', 'rotate', 'left', 'top', 'width', 'height'].some((p) => p in k))) travels.add(a.animationName || 'an animation from script');
    const fades = all.some((el) => css(el).transitionDuration.split(',').some((d) => px(d) > 0));
    detail.motion = [
      ...top(motion, 30).map(([k, v]) => `${k} x${v}`),
      ...(late.length ? [`waiting for the scroll: ${late.slice(0, 6).map((x) => `"${clip(x, 32)}"`).join(', ')}`] : []),
      `reduced motion rule: ${reduced ? 'present' : travels.size ? `MISSING while ${travels.size} things move or scale: ${clip([...travels].slice(0, 3).join(', '), 90)}` : fades ? 'not needed, only color and opacity change' : 'not needed, nothing animates here'}`,
      `focus-visible style: ${focusStyle ? 'present' : killsOutline ? 'NONE, and the browser ring is taken away' : 'none of its own, so the browser ring shows'}, rules that remove an outline: ${killsOutline}`,
      `hover rules outside a (hover: hover) query: ${hoverRules}, inside: ${hoverGated}`,
      ...(hidSheets ? [`${hidSheets} stylesheets could not be read (another origin)`] : []),
    ];

    /* 9. Overflow and cut text */
    const cut = [], ownCut = new Set();
    for (const el of all) {
      const s = css(el);
      const over1 = el.scrollWidth > el.clientWidth + 1, tall = el.scrollHeight > el.clientHeight + 2;
      const txt = clip(el.innerText, 48);
      if (!txt) continue;
      const backup = el.title || el.getAttribute('aria-label') || el.closest('[title]')?.title ? '' : ', no way to the full text found';
      const money = /[\d][\d,.]*\s?(k|m|bn|%|usd|eur|gbp)?\b|[$\u20ac\u00a3]/i.test(txt) ? ', holds a number' : '';
      const already = cut.length;
      if (s.textOverflow === 'ellipsis' && over1 && /hidden|clip/.test(s.overflowX)) cut.push(`ellipsis: "${txt}" ${name(el)}${money}${backup}`);
      else if (s.webkitLineClamp !== 'none' && s.webkitLineClamp && tall) cut.push(`line clamp ${s.webkitLineClamp}: "${txt}" ${name(el)}${money}${backup}`);
      else if (/hidden|clip/.test(s.overflowX) && over1 && el.children.length === 0) cut.push(`cut off: "${txt}" ${name(el)}${money}`);
      if (cut.length > already) ownCut.add(el);
    }
    const pen = document.createElement('canvas').getContext('2d');
    const wideAs = (t) => { const s = css(t.el); pen.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; return pen.measureText(t.text).width; };
    for (const t of texts.filter((x) => x.field)) {
      const s = css(t.el), arrow = t.el.localName === 'select' && s.appearance !== 'none' ? 20 : 0, room = t.el.clientWidth - px(s.paddingLeft) - px(s.paddingRight) - arrow; // a native menu keeps 20px for its arrow
      const over1 = t.el.localName === 'textarea' ? t.el.scrollHeight > t.el.clientHeight + 2 : t.el.localName === 'select' ? wideAs(t) > room + 1 : t.el.scrollWidth > t.el.clientWidth + 1;
      if (over1) cut.push(`the field shows part of its value: "${clip(t.text, 48)}" ${name(t.el)}`);
    }
    /* A word broken in the middle: its column got too narrow. Addresses, references with a hyphen
       and very long words may break. Names, plain words and amounts may not. */
    const WHOLE = /(?<!\S)[^\s@/_:\u00ad\u200b\u2010-\u2015\u2e80-\uffff-]{4,20}(?!\S)/g;
    for (const t of texts.filter((x) => !x.field)) {
      const s = css(t.el), r = document.createRange();
      if (s.hyphens === 'auto' || !/anywhere|break/.test(s.overflowWrap + s.wordBreak)) continue;
      const split = [...t.el.childNodes].filter((n) => n.nodeType === 3).flatMap((n) => [...n.data.matchAll(WHOLE)].filter((m) => {
        r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        const q = r.getClientRects();
        return q.length > 1 && q[q.length - 1].top - q[0].top > px(s.fontSize) / 2;
      }).map((m) => m[0]));
      if (split.length) cut.push(`split inside a word: "${split[0]}"${split.length > 1 ? ` and ${split.length - 1} more` : ''} ${name(t.el)}, ${Math.round(box(t.el).width)}px wide`);
    }
    /* Text that leaves the box around it, or that a container cuts through. Text wholly outside its
       container, like the next slide or a closed panel, is meant to be there and is not counted. */
    const spilled = [];
    const inkOf = (nodes) => {
      const r = document.createRange(), rects = nodes.map((node) => { r.selectNodeContents(node); return r.getBoundingClientRect(); }).filter((q) => q.width);
      return { left: Math.min(...rects.map((q) => q.left)), right: Math.max(...rects.map((q) => q.right)), top: Math.min(...rects.map((q) => q.top)), bottom: Math.max(...rects.map((q) => q.bottom)) };
    };
    for (const t of texts.filter((x) => !x.field)) {
      const ink = inkOf([...t.el.childNodes].filter((node) => node.nodeType === 3 && node.data.trim())), slack = px(css(t.el).fontSize) * 0.35;
      let block = t.el;
      while (/^(inline|contents)$/.test(css(block).display) && parentOf(block)) block = parentOf(block);
      const wide = ink.right > box(block).right - px(css(block).paddingRight) + 2; // wider than its own line, so not a row that is meant to reach the edge
      for (let n = t.el; n && n !== document.body && n !== document.documentElement; n = parentOf(n)) {
        const s = css(n), b = box(n);
        if (ownCut.has(n) || /auto|scroll/.test(s.overflowX + s.overflowY)) break;
        const right = ink.right > b.right + 1 && ink.left < b.right - 1, below = ink.bottom > b.bottom + slack && ink.top < b.bottom - 1;
        const clips = /hidden|clip/.test(s.overflowX + s.overflowY);
        const drawn = (px(s.borderRightWidth) > 0 && rgba(s.borderRightColor)[3] > 0.05) || rgba(s.backgroundColor)[3] > 0.5 || s.boxShadow !== 'none' || /^t[dh]$/.test(n.localName);
        if ((right || below) && s.display !== 'inline' && (clips || drawn)) {
          (clips ? cut : spilled).push(`${clips ? 'cut by its container' : `runs out of its box ${right ? `by ${Math.round(ink.right - b.right)}px on the right` : `by ${Math.round(ink.bottom - b.bottom)}px at the bottom`}`}: "${clip(t.text, 48)}" ${name(t.el)} in ${name(n)}`);
          break;
        }
        const pad = px(s.paddingRight), into = ink.right - (b.right - px(s.borderRightWidth) - pad);
        if (drawn && wide && pad >= 6 && into > 2 && s.display !== 'inline') { spilled.push(`runs ${Math.round(into)}px into the padding: "${clip(t.text, 48)}" ${name(t.el)} in ${name(n)}`); break; }
        if (clips || /absolute|fixed/.test(s.position) || s.transform !== 'none') break;
      }
    }
    /* Text printed over other text with nothing solid in between */
    const rows = [], onTop = new Map();
    for (const t of texts) {
      const s = css(t.el), r = document.createRange();
      if (rgba(s.color)[3] < 0.05) continue;
      const b = box(t.el), from = /right|end/.test(s.textAlign) ? b.right - px(s.paddingRight) - wideAs(t) : b.left + px(s.paddingLeft);
      const parts = t.field ? [{ left: from, right: Math.min(from + wideAs(t), b.right), top: b.top + px(s.paddingTop), bottom: b.bottom - px(s.paddingBottom) }]
        : [...t.el.childNodes].filter((n) => n.nodeType === 3 && n.data.trim()).flatMap((n) => { r.selectNodeContents(n); return [...r.getClientRects()]; });
      for (const q of parts) {
        const seen = { el: t.el, text: t.text, left: q.left, right: q.right, top: q.top, bottom: q.bottom };
        for (let n = t.el; n && n !== document.body && n !== document.documentElement; n = parentOf(n)) {
          if (n !== t.el || !t.field) if (/hidden|clip|auto|scroll/.test(css(n).overflowX + css(n).overflowY)) { const c = box(n); seen.left = Math.max(seen.left, c.left); seen.right = Math.min(seen.right, c.right); seen.top = Math.max(seen.top, c.top); seen.bottom = Math.min(seen.bottom, c.bottom); }
          if (css(n).position === 'fixed') break;
        }
        if (seen.right - seen.left > 2 && seen.bottom - seen.top > 2) rows.push(seen);
      }
    }
    rows.sort((a, b) => a.top - b.top);
    const solidUpTo = (el, stop) => { for (let n = el; n && n !== stop; n = parentOf(n)) if (rgba(css(n).backgroundColor)[3] > 0.9 || css(n).backgroundImage !== 'none' || /blur/.test(css(n).backdropFilter)) return true; return false; };
    rows.forEach((a, i) => {
      for (let j = i + 1; j < rows.length && rows[j].top < a.bottom; j++) {
        const b = rows[j];
        if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
        const wide = Math.min(a.right, b.right) - Math.max(a.left, b.left), high = Math.min(a.bottom, b.bottom) - b.top;
        if (wide < 3 || high < 0.5 * Math.min(a.bottom - a.top, b.bottom - b.top)) continue;
        let both = a.el;
        while (both && !both.contains(b.el)) both = parentOf(both);
        if (!solidUpTo(a.el, both) && !solidUpTo(b.el, both)) onTop.set(a.el, `printed over other text: "${clip(a.text, 32)}" and "${clip(b.text, 32)}", ${Math.round(wide)}px, ${name(a.el)}`);
      }
    });
    /* Columns someone has to scroll sideways to find out about */
    const away = [];
    for (const el of all.filter((e) => /auto|scroll/.test(css(e).overflowX) && e.scrollWidth > e.clientWidth + 1)) {
      const edge = box(el).left + el.clientLeft + el.clientWidth;
      const cells = [...el.querySelectorAll('th, [role="columnheader"]')].filter((h) => h.getAttribute('scope') !== 'row' && !h.closest('tbody') && visible(h) && h.innerText.trim());
      const lost = cells.filter((h) => inkOf([h]).right > edge + 1).map((h) => clip(h.innerText, 20));
      if (lost.length) away.push({ n: lost.length, line: `${lost.length} of ${cells.length} columns start out of view: ${lost.join(', ')} ${name(el)}` });
    }
    const awayColumns = away.reduce((sum, a) => sum + a.n, 0);
    const sideways = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    detail.overflow = [`sideways scroll: ${Math.max(sideways, 0)}px at ${vw}px wide`, ...cut, ...spilled, ...onTop.values(), ...away.map((a) => a.line)];

    /* Words of a button without a visible box that stand inside the edge everything else keeps,
       because its hidden padding pushes them in. Tabs and menus keep their padding on purpose. */
    const same = (a, b) => Math.abs(a - b) <= 1.5, setIn = new Map();
    const inner = (el) => { const b = box(el), s = css(el); return { left: b.left + px(s.borderLeftWidth) + px(s.paddingLeft), right: b.right - px(s.borderRightWidth) - px(s.paddingRight) }; };
    for (const c of controls) {
      const s = css(c), sides = ['Top', 'Right', 'Bottom', 'Left'].filter((d) => px(s[`border${d}Width`]) > 0 && rgba(s[`border${d}Color`])[3] > 0.05);
      if (!c.innerText?.trim() || sides.length > 1 || rgba(s.backgroundColor)[3] > 0.04 || s.backgroundImage !== 'none' || s.boxShadow !== 'none') continue;
      if (c.matches('input,select,textarea,summary') || !/^(none|normal|"")$/.test(getComputedStyle(c, '::before').content) || c.closest('nav,[role="tablist"],[role="menu"],[role="listbox"],[role="radiogroup"]')) continue;
      const b = box(c);
      let n = c, p = parentOf(c);
      while (p && p !== document.body && same(inner(p).left, b.left) && same(inner(p).right, b.right)) { n = p; p = parentOf(n); } // wrappers no wider than the button
      if (!p || p === document.body) continue;
      const room = inner(p), right = same(room.right, b.right), left = same(room.left, b.left), ink = inkOf([c]);
      if (right === left) continue;
      // The edge counts only where words outside any button share it. A segmented control keeps its padding.
      const hasWords = (el) => texts.some((t) => el.contains(t.el) && !controls.some((k) => k.contains(t.el)));
      const boxed = (el) => rgba(css(el).backgroundColor)[3] > 0.04 || px(css(el).borderRightWidth) > 0 || css(el).boxShadow !== 'none';
      while (p && p !== document.body && !hasWords(p)) { const q = parentOf(p); p = !boxed(p) && q && same(right ? inner(q).right : inner(q).left, right ? box(p).right : box(p).left) ? q : null; }
      if (!p || p === document.body) continue;
      const off = Math.round(right ? room.right - ink.right : ink.left - room.left);
      if (off < 5 || off > 60 || px(s[right ? 'paddingRight' : 'paddingLeft']) < 4) continue; // with no padding it is only text aligned the other way
      const key = `"${clip(c.innerText, 24)}" ${off}px inside the ${right ? 'right' : 'left'} edge`;
      setIn.set(key, (setIn.get(key) || 0) + 1);
    }
    detail.alignment.push(...[...setIn].map(([k, v]) => `pushed in by its own padding: ${k}${v > 1 ? `, ${v} times` : ''}`));

    /* How much of the main list fits the first view, to compare before and after. Bigger rows cost some.
       Rows are elements of one kind stacked down the page. Groups of rows, such as days, count by the rows inside. */
    const kinds = new Map(), kindOf = (el) => `${el.localName}.${(el.getAttribute('class') || '').split(/\s+/)[0]}`;
    for (const el of all) {
      if (!el.parentElement || box(el).height < 28 || box(el).width < 200 || !el.innerText?.trim() || /^(td|th|option|br)$/.test(el.localName)) continue;
      const kind = `${kindOf(el.parentElement)} > ${kindOf(el)}`;
      kinds.set(kind, [...(kinds.get(kind) || []), el]);
    }
    const sizeOf = (rows) => rows.reduce((sum, r) => sum + box(r).width * box(r).height, 0);
    const lists = [...kinds.values()].filter((rows) => rows.length >= 3 && rows.every((r, k) => !k || box(r).top >= box(rows[k - 1]).bottom - 2))
      .map((rows) => ({ rows, size: sizeOf(rows) })).sort((a, b) => b.size - a.size);
    const within = (outer) => lists.reduce((m, l) => (l.rows.length > m.rows.length && l.size >= m.size * 0.4 && l.rows.every((r) => m.rows.some((o) => o.contains(r))) ? l : m), outer);
    const main = lists.map(within).find((l) => l.rows.reduce((sum, r) => sum + box(r).height, 0) / l.rows.length <= vh / 2) || { rows: [] }; // sections of a page are no rows
    const fitting = main.rows.filter((r) => box(r).top >= 0 && box(r).bottom <= vh).length;

    /* 10. Copy and structure tells */
    const tells = new Map();
    const say = (why, t) => { const e = tells.get(why) || { n: 0, s: t }; e.n++; tells.set(why, e); };
    for (const t of texts) {
      const x = t.text;
      if (/something went wrong|an error (has )?occurred|\boops\b/i.test(x)) say('vague error', x);
      if (/are you sure/i.test(x)) say('"Are you sure" instead of naming the action', x);
      if (/\bsuccessfully\b/i.test(x)) say('"successfully"', x);
      if (/^please\b/i.test(x)) say('"Please" in an instruction', x);
      if (/\bclick here\b/i.test(x)) say('"Click here"', x);
      if (/\blorem\b|\b(john|jane) doe\b|\btest user\b/i.test(x)) say('filler content', x);
      if (/\u2014/.test(x)) say('em dash in interface copy', x);
      if (/(?![\u00a9\u00ae\u2122\u203c\u2049\u2139\u2194-\u21aa\u231a-\u23ff\u25aa-\u25fe\u2600-\u2604\u2611\u2660-\u2666\u2692-\u269c\u2713-\u2716])\p{Extended_Pictographic}/u.test(x)) say('emoji in the interface', x);
      const s = css(t.el);
      if (/text/.test(s.webkitBackgroundClip || s.backgroundClip) && /gradient/.test(s.backgroundImage)) say('gradient text', x);
    }
    for (const t of texts) {
      const s = css(t.el), size = px(s.fontSize);
      if (size <= 13 && px(s.letterSpacing) / size >= 0.04 && (s.textTransform === 'uppercase' || (/[A-Z]{4}/.test(t.text) && t.text === t.text.toUpperCase()))) say('small tracked capitals', t.text);
      if ((t.text.match(/\s\u00b7\s/g) || []).length >= 2) say('facts joined by dots', t.text);
      if (/[\u2192\u2197]\s*$/.test(t.text) && t.el.closest(INTERACTIVE)) say('arrow stuck to a label', t.text);
    }
    const pills = all.filter((el) => { const s = css(el), b = box(el), x = (el.innerText || '').trim(); return x && x.length < 28 && b.height < 36 && px(s.borderTopLeftRadius) >= b.height / 2 && (rgba(s.backgroundColor)[3] > 0 || px(s.borderTopWidth) > 0) && !el.matches(INTERACTIVE); });
    if (pills.filter((el) => inView(box(el))).length > 6) tells.set('status pills in the first view', { n: pills.filter((el) => inView(box(el))).length, s: pills.slice(0, 3).map((el) => clip(el.innerText, 14)).join(', ') });
    const body = rootEl.innerText || '';
    // "1 orders", but not "Step 1 adds", "1 status" or "ORD-1 has"
    const ONE_MANY = /(?<![\w.,/-])(?<!\b(?:step|option|phase|level|tier|day|week|month|version|chapter|page|part|figure|table|section|priority|type|group|line|stage|round|number)\s)1 (?!\w*(?:ss|us|is)\b|(?:as|was|has|does|always|series|species|lens|news|gas|its)\b)[a-z]{2,}s\b/gi;
    const broken = [...body.matchAll(/\b(?:NaN|undefined|Infinity|Invalid Date)\b|\[object Object\]|[-\u2212][$\u20ac\u00a3]?0(?:\.0+)?(?![\d.,])/g), ...body.matchAll(ONE_MANY)]
      .map((m) => `${m[0]} in "${clip(body.slice(Math.max(0, m.index - 16), m.index + m[0].length + 12), 48)}"`);
    // Marks meant for a writer or a parser that reached the reader. Real code samples are left alone.
    for (const t of texts) {
      const m = !t.el.closest('pre,code,kbd,samp,textarea,[contenteditable]') && /`[^`]{1,60}`|\*\*[^*]{1,80}\*\*|\]\(https?:|&(?:amp|nbsp|lt|gt|quot|#39);|\{\{[^}]{1,40}\}\}/.exec(t.text);
      if (m) broken.push(`raw markup ${clip(m[0], 24)} in "${clip(t.text.slice(Math.max(0, m.index - 16)), 40)}"`);
    }
    let title = 0, sentence = 0;
    const casing = [];
    for (const el of controls) {
      const label = clip(el.innerText, 40);
      if (el.matches('button,[role="button"],input[type="submit"]') && /^(ok|yes|no|submit|confirm)$/i.test(label)) say('button that does not name its action', label);
      // Days and months are capitalized in any style, so they say nothing about it.
      const words = label.split(' ').filter((w) => /^[a-z]/i.test(w) && w.replace(/\W+$/, '').length > 3 && !/^((mon|tues?|wed(nes)?|thu(rs?)?|fri|sat(ur)?|sun)(day)?|jan(uary)?|feb(ruary)?|march|april|june|july|aug(ust)?|sept?(ember)?|oct(ober)?|nov(ember)?|dec(ember)?)\b/i.test(w));
      if (el.matches('button,[role="button"]') && words.length > 1 && css(el).textTransform === 'none') {
        if (words.every((w) => /^[A-Z]/.test(w))) { title++; casing.push(label); } else sentence++;
      }
    }
    if (title && sentence) tells.set('mixed button case', { n: Math.min(title, sentence), s: casing.slice(0, 3).join(', ') });
    let nested = 0, sideStripe = 0, violet = 0, glow = 0;
    const isCard = (el) => { const s = css(el); return px(s.borderTopLeftRadius) >= 4 && px(s.paddingTop) >= 8 && box(el).width > 160 && box(el).height > 56 && !el.matches(INTERACTIVE) && ((px(s.borderTopWidth) > 0 && px(s.borderBottomWidth) > 0) || s.boxShadow !== 'none'); };
    const cards = all.filter(isCard);
    for (const c of cards) if (cards.some((o) => o !== c && o.contains(c) && !o.matches('[role="dialog"],dialog'))) nested++;
    for (const el of all) {
      const s = css(el);
      if (px(s.borderLeftWidth) >= 3 && px(s.borderRightWidth) <= 1 && px(s.borderTopLeftRadius) > 0 && oklch(rgba(s.borderLeftColor)).c > 0.06) sideStripe++;
      if (/gradient/.test(s.backgroundImage)) {
        const cols = (s.backgroundImage.match(/(rgba?|oklch|oklab|color)\([^()]*\)|#[0-9a-f]{3,8}/gi) || []).map((c) => oklch(rgba(c)));
        if (cols.some((o) => o.c > 0.1 && o.h > 270 && o.h < 325)) violet++;
      }
      const sh = s.boxShadow.match(/(rgba?\([^)]*\)|oklch\([^)]*\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/);
      if (sh && +sh[4] >= 20 && oklch(rgba(sh[1])).c > 0.08) glow++;
    }
    if (nested) tells.set('card inside a card', { n: nested, s: '' });
    if (sideStripe) tells.set('colored stripe on one side of a rounded box', { n: sideStripe, s: '' });
    if (violet) tells.set('violet gradient', { n: violet, s: '' });
    if (glow) tells.set('colored glow shadow', { n: glow, s: '' });
    detail.tells = [...tells].map(([k, v]) => `${k} x${v.n}${v.s ? `: "${clip(v.s, 60)}"` : ''}`);

    const heads = all.filter((el) => /^h[1-6]$/.test(el.localName) || el.getAttribute('role') === 'heading').map((el) => ({ l: +(el.getAttribute('aria-level') || el.localName[1]), s: px(css(el).fontSize), t: clip(el.innerText, 36) }));
    const headIssues = [];
    heads.forEach((h, i) => { if (i && h.l > heads[i - 1].l + 1) headIssues.push(`jumps from h${heads[i - 1].l} to h${h.l} at "${h.t}"`); });
    const h1s = heads.filter((h) => h.l === 1).length;
    if (h1s !== 1) headIssues.unshift(`${h1s} h1 headings`);
    const page = document.title.trim();
    if (!document.documentElement.lang) headIssues.push('no language on the page');
    if (!page || /^(vite( \+ \w+)?|react app|create next app|next\.js|document|untitled|app)$/i.test(page)) headIssues.push(`page title is "${page}"`);
    if (!document.querySelector('main,[role="main"]')) headIssues.push('no main landmark');
    if (/maximum-scale=1(\.0)?\b|user-scalable=(no|0)/.test(document.querySelector('meta[name="viewport"]')?.content || '')) headIssues.push('zoom is turned off');
    const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
    const twice = [...new Set(ids.filter((v, i) => ids.indexOf(v) !== i))];
    if (twice.length) headIssues.push(`ids used twice: ${twice.slice(0, 4).join(', ')}`);
    detail.headings = [...headIssues, ...heads.slice(0, 24).map((h) => `h${h.l} ${h.s}px "${h.t}"`)];

    const NUMBER = /^[\s(+\-\u2212]*(?:[A-Z]{3}\s?|[$\u20ac\u00a3\u00a5]\s?)?[\d.,\s]*\d\)?\s?(?:%|[A-Z]{3}|[kKmMbB]n?)?$/;
    const tables = [];
    for (const table of all.filter((el) => el.localName === 'table')) {
      const rows = [...table.tBodies].flatMap((b) => [...b.rows]).filter((r) => visible(r));
      if (!rows.length) continue;
      const head = table.tHead ? [...(table.tHead.rows[table.tHead.rows.length - 1]?.cells || [])] : [];
      const say2 = (x) => tables.push(`${name(table)}: ${x}`);
      if (!table.querySelector('th')) say2('no header cells');
      if (!table.caption && !table.getAttribute('aria-label') && !table.getAttribute('aria-labelledby')) say2('no caption or label');
      if (rows.length > 15 && ![...table.querySelectorAll('th,thead')].some((h) => css(h).position === 'sticky')) say2(`${rows.length} rows and the header does not stay`);
      // On a phone a row is often stacked into lines. Then there are no columns to line up.
      const lines = [...rows[0].cells].filter(visible).map(box);
      const stacked = lines.some((a) => lines.some((b) => b.top >= a.bottom - 1));
      const cols = stacked ? 0 : Math.max(...rows.slice(0, 40).map((r) => r.cells.length));
      for (let i = 0; i < cols; i++) {
        const cells = rows.slice(0, 40).map((r) => r.cells[i]).filter((c) => c && c.innerText.trim());
        const nums = cells.filter((c) => NUMBER.test(c.innerText.trim()));
        if (cells.length < 2 || nums.length / cells.length < 0.7) continue;
        const leaf = [...nums[0].querySelectorAll('*')].reverse().find((k) => /\d/.test(k.textContent) && !k.children.length) || nums[0];
        const range = document.createRange();
        range.selectNodeContents(leaf);
        const cell = box(nums[0]);
        const right = cell.right - px(css(nums[0]).paddingRight) - range.getBoundingClientRect().right < 24;
        const s = css(leaf);
        const bad = [
          right ? '' : 'not right-aligned',
          /tabular/.test(s.fontVariantNumeric) || /tnum/.test(s.fontFeatureSettings) || /mono/i.test(s.fontFamily.split(',')[0]) ? '' : 'digits not equal width',
          head[i] && /right|end/.test(css(nums[0]).textAlign) !== /right|end/.test(css(head[i]).textAlign) ? 'header aligned differently' : '',
        ].filter(Boolean);
        if (bad.length) say2(`column "${clip(head[i]?.innerText || String(i + 1), 20)}" ${bad.join(', ')}`);
      }
      // "18 boxes 240 units" reads as one value when nothing separates the columns.
      const ink = (c) => { const range = document.createRange(); range.selectNodeContents(c); return range.getBoundingClientRect(); };
      const near = (stacked ? [] : rows.slice(0, 40)).flatMap((r) => {
        const cells = [...r.cells].filter((c) => visible(c) && c.innerText.trim()).map((c) => [c.innerText.trim(), ink(c)]);
        return cells.slice(1).map(([t, b], i) => ({ gap: Math.round(b.left - cells[i][1].right), pair: `"${clip(cells[i][0], 20)}" and "${clip(t, 20)}"` }));
      }).filter((n) => n.gap < 12).sort((a, b) => a.gap - b.gap);
      if (near.length) say2(`columns ${near[0].gap}px apart, needs 12: ${near[0].pair}`);
    }
    const divGrids = all.filter((el) => el.matches('[role="grid"],[role="table"],[role="treegrid"]') && el.localName !== 'table').length;
    if (divGrids) tables.push(`${divGrids} grids built from divs were not checked`);
    detail.tables = tables;
    detail.broken = [...new Set(broken)];

    /* Provisional marks for the checks a script can judge. The rest need eyes. */
    const share = Math.round(100 * onGrid / total);
    const band = (v, two, one) => (v <= two ? 2 : v <= one ? 1 : 0);
    const marks = {
      spacing: share >= 95 ? 2 : share >= 80 ? 1 : 0,
      type: Math.min(small.length || thin.length || weights.size > 3 ? 1 : 2, band(sizes.size, 6, 9)),
      color: band(hues.length, 3, 5),
      contrast: Math.min(edges3.length ? 1 : 2, band(pairs.size, 0, 3)),
      targets: band(tooSmall.length + (touch ? under44.filter((t) => filled.includes(t.el)).length : 0), 0, 3),
      motion: band([...motion.keys()].length + (travels.size && !reduced ? 1 : 0), 0, 3),
    };

    const list = (section, n = 4) => detail[section].slice(0, n).join(' | ') || 'none';
    const summary = [
      `PAGE ${clip(location.pathname.split('/').pop() || '/', 40)} at ${vw}x${vh}${touch ? ', touch' : ''}, ${all.length} elements, ${texts.length} text runs, ${controls.length} controls (${controls.filter((c) => inView(box(c))).length} in the first view)`,
      `MARKS (0 to 2, measured) ${Object.entries(marks).map(([k, v]) => `${k} ${v}`).join(', ')}`,
      `ONE JOB, exact: ${filledView.length} filled actions in the first view: ${filledView.slice(0, 6).map((el) => accName(el)).join(', ') || 'none'}`,
      `LOUDEST, heuristic: ${detail.loudest.slice(0, 5).join(' ')}`,
      `TYPE: ${sizes.size} sizes, ${weights.size} weights, ${families.size} families, under 12px ${small.length}, long lines ${long.length}`,
      `SPACING: ${share}% on the 4px grid, ${gaps.size} distinct values, grouping problems ${new Set(grouping).size}`,
      `ALIGNMENT: ${edges.size} left edges in view, ${near.length} near misses, ${[...setIn.values()].reduce((a, b) => a + b, 0)} text buttons pushed off their edge by hidden padding${setIn.size ? `. ${[...setIn.keys()].slice(0, 3).join(' | ')}` : ''}`,
      `MAIN LIST: ${main.rows.length ? `${fitting} of ${main.rows.length} rows fit the first view, about ${Math.round(main.rows.reduce((sum, r) => sum + box(r).height, 0) / main.rows.length)}px each` : 'none found'}`,
      `COLOR: ${hues.length} hue families, ${grays.size} grays, ${inks.size} text colors (${twins.length} nearly the same), ${radii.size} radii, ${shadows.size} shadows, ${boldShare}% bold`,
      `CONTRAST, exact: ${pairs.size} failing pairs, ${edges3.length} faint field edges, ${unsure.length} not measurable. ${list('contrast', 3)}`,
      `TARGETS, exact: ${tooSmall.length} fail 24px, ${under44.length} under 44px${detail.targets.length ? '. ' + list('targets', 3) : ''}`,
      `NAMES, exact: ${unnamed.length} controls without a name, ${noAlt.length} images without alt, ${placeholderOnly.length} labeled by placeholder only, ${fake.length} look clickable but are not controls, ${atRest.length} invisible at rest`,
      `FORMS: ${detail.forms.slice(0, 4).join(' | ') || 'no problem found'}`,
      `MOTION: ${motion.size} flags, ${list('motion', 3)}`,
      `OVERFLOW, exact: ${Math.max(sideways, 0)}px sideways, ${cut.length} texts cut, ${spilled.length} run out of their box, ${onTop.size} printed over other text, ${awayColumns} table columns start out of view. ${[...cut.slice(0, 2), ...spilled.slice(0, 2), ...[...onTop.values()].slice(0, 2), ...away.slice(0, 2).map((a) => a.line)].join(' | ')}`,
      `TELLS: ${detail.tells.join(' | ') || 'none'}`,
      `PAGE BASICS: ${headIssues.join(', ') || 'in order'}`,
      `TABLES: ${tables.slice(0, 5).join(' | ') || 'no problem found'}`,
      `BROKEN VALUES: ${detail.broken.slice(0, 5).join(' | ') || 'none'}`,
      'NOT MEASURED: other states, widths and themes, feedback after an action, keyboard order and focus rings (run focus-walk.js), real screen reader output, whether the layout answers the question.',
    ];
    const counts = {
      'filled actions in first view': filledView.length, 'font sizes': sizes.size, 'font weights': weights.size, 'text under 12px': small.length,
      'spacing on the 4px grid, %': share, 'spacing values': gaps.size, 'grouping problems': new Set(grouping).size, 'near-miss edges': near.length, 'text buttons off their edge': [...setIn.values()].reduce((a, b) => a + b, 0), 'rows in the first view': fitting,
      'hue families': hues.length, 'text colors': inks.size, 'corner radii': radii.size, 'shadows': shadows.size, 'bold text, %': boldShare,
      'contrast failures': pairs.size, 'faint field edges': edges3.length, 'targets failing 24px': tooSmall.length, 'targets under 44px': under44.length,
      'controls without a name': unnamed.length, 'not real controls': fake.length, 'invisible at rest': atRest.length, 'form problems': detail.forms.length,
      'motion flags': motion.size, 'text hidden until scrolled': late.length, 'sideways scroll, px': Math.max(sideways, 0), 'cut texts': cut.length, 'text out of its box': spilled.length, 'text over text': onTop.size, 'table columns out of view': awayColumns, 'tells': tells.size,
      'page basics problems': headIssues.length, 'table problems': tables.length, 'broken values': detail.broken.length,
    };
    const api = { run, marks, counts, detail, summary, get: (section) => (detail[section] || [`sections: ${Object.keys(detail).join(', ')}`]).map((x) => clip(x, 400)) };
    window.__ui = api;
    return summary.map((x) => clip(x, 700));
  };

  return run(window.__uiOptions || {});
})();
