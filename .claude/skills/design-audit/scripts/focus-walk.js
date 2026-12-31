/*
 * focus-walk.js: focuses each control in page order and reports what a keyboard user would see.
 *
 * It MOVES FOCUS and may scroll, then puts both back. Some apps open menus or load
 * suggestions on focus, so use a local or test page. It presses no keys, clicks nothing,
 * sends nothing and stores nothing. Returns a promise of short lines.
 *
 * A focus style is judged only when the browser reports :focus-visible. If the page was
 * last used with a mouse it may not: press Tab once in the page and run it again.
 */
(async () => {
  const LIMIT = 200;
  const KEYS = ['outlineStyle', 'outlineWidth', 'outlineColor', 'boxShadow', 'borderTopColor', 'borderTopWidth', 'backgroundColor', 'color', 'textDecorationLine'];
  const FOCUSABLE = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[tabindex],[contenteditable=true]';
  const start = document.activeElement, sx = scrollX, sy = scrollY;
  const shown = (e) => e.checkVisibility({ visibilityProperty: true }) && e.getBoundingClientRect().width > 0;
  const all = [...document.querySelectorAll(FOCUSABLE)].filter((e) => e.tabIndex >= 0 && !e.matches(':disabled') && !e.closest('[inert]') && shown(e));
  const snap = (e) => {
    const s = getComputedStyle(e), p = e.parentElement && getComputedStyle(e.parentElement);
    return KEYS.map((k) => s[k]).concat(p ? [p.outlineStyle, p.outlineWidth, p.boxShadow, p.borderTopColor] : []);
  };
  const label = (e) => (e.getAttribute('aria-label') || e.innerText || e.placeholder || e.name || e.id || '').replace(/\s+/g, ' ').trim().slice(0, 30) || '(no name)';
  const at = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : e.classList[0] ? '.' + e.classList[0] : '');
  const frame = () => new Promise((done) => { const t = setTimeout(done, 60); requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); done(); })); });
  const still = document.createElement('style'); // a transition would hide the change for a moment
  still.textContent = '*,*::before,*::after{transition:none!important;animation-duration:0s!important}';
  document.head.append(still);
  const found = { 'no visible focus': [], 'covered when focused': [], 'invisible when focused': [], 'cannot take focus': [], 'not judged': [], 'jumps up the page': [] };
  const add = (kind, e, more = '') => found[kind].push(`"${label(e)}" ${at(e)}${more}`);
  let checked = 0, last = null;
  try {
    for (const e of all.slice(0, LIMIT)) {
      if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
      const before = snap(e);
      e.focus({ focusVisible: true });
      await frame();
      if (document.activeElement !== e) { add('cannot take focus', e); continue; }
      checked++;
      if (!e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) add('invisible when focused', e);
      if (!e.matches(':focus-visible')) add('not judged', e);
      else {
        // An outline with no style, no width or a transparent color shows nothing, so ignore it.
        const s = getComputedStyle(e), after = snap(e);
        const none = s.outlineStyle === 'none' || parseFloat(s.outlineWidth) === 0 || /^transparent$|(?:,|\/)\s*0\)$/.test(s.outlineColor);
        if (!after.some((v, i) => v !== before[i] && !(none && i < 3))) add('no visible focus', e);
      }
      const r = e.getBoundingClientRect();
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (top && top !== e && !e.contains(top) && !top.contains(e) && !(e.labels && [...e.labels].some((l) => l.contains(top)))) add('covered when focused', e, ` by ${at(top)}`);
      const y = r.top + scrollY;
      if (last !== null && y < last - 200) add('jumps up the page', e); // often a second column, which is fine
      last = y;
    }
  } finally {
    still.remove();
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    if (start && start !== document.body) start.focus({ preventScroll: true });
    scrollTo(sx, sy);
  }
  const forced = all.filter((e) => e.tabIndex > 0).map(at);
  return [
    `KEYBOARD: ${all.length} controls, ${checked} focused${all.length > LIMIT ? `, ${all.length - LIMIT} not reached` : ''}`,
    ...Object.entries(found).filter(([, v]) => v.length).map(([k, v]) => `${k}: ${v.length}, ${v.slice(0, 6).join(' | ')}`),
    ...(forced.length ? [`tab order forced with tabindex: ${forced.join(', ')}`] : []),
    'Compares styles before and after focus. It can miss a ring drawn by a child or a pseudo-element, and cannot tell whether a change is strong enough. Confirm with Tab and a screenshot.',
  ];
})();
