/*
 * inventory.js: lists what a person can read and do on the page right now, so a redesign can
 * prove that nothing went missing. Read-only. Returns { text, controls, fields, hints, page }.
 *
 *   text      every visible piece of text, in reading order
 *   controls  buttons, links, tabs and so on: "role: name", links with their address
 *   fields    inputs and selects: "type: label", selects with their options
 *   hints     tooltips and descriptions that only appear on hover or to a screen reader
 *   page      all visible text in one string, to find text that was split up differently
 *
 * It sees one state and one width. Open each dialog, menu and tab, and run it again.
 * It cannot see what a button does. Take handlers and routes from the code.
 */
(() => {
  const tidy = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const shown = (e) => { const r = e.getBoundingClientRect(); return e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && r.width > 1 && r.height > 1; };
  const byId = (ids) => tidy((ids || '').split(/\s+/).map((i) => document.getElementById(i)?.textContent || '').join(' '));
  const labelText = (l) => { const c = l.cloneNode(true); c.querySelectorAll('select,textarea,input,button').forEach((x) => x.remove()); return c.textContent; };
  const name = (e) => tidy(byId(e.getAttribute('aria-labelledby')) || e.getAttribute('aria-label') || [...(e.labels || [])].map(labelText).join(' ') || e.innerText || e.querySelector?.('img[alt],svg title')?.getAttribute?.('alt') || e.querySelector?.('svg title')?.textContent || e.getAttribute('title') || e.placeholder || '');
  const CONTROL = 'a[href],button,summary,[role="button"],[role="link"],[role="tab"],[role="menuitem"],[role="option"],[role="switch"],[role="checkbox"],[role="radio"]';
  const FIELD = 'input:not([type="hidden"]),select,textarea,[role="combobox"],[role="slider"],[contenteditable="true"]';
  const text = [], controls = [], fields = [], hints = new Set(), root = document.querySelector(window.__uiOptions?.root || 'body') || document.body;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
  for (let e = walker.currentNode; e; e = walker.nextNode()) {
    if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(e.tagName)) continue;
    if ([...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && shown(e)) {
      const own = tidy([...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join(' '));
      if (own) text.push(own);
    }
    if (e.matches(CONTROL) && shown(e)) {
      const role = e.getAttribute('role') || (e.tagName === 'A' ? 'link' : 'button');
      const state = e.disabled || e.getAttribute('aria-disabled') === 'true' ? ' (disabled)' : '';
      controls.push(`${role}: ${name(e) || '(no name)'}${e.tagName === 'A' ? ' -> ' + e.getAttribute('href') : ''}${state}`);
    }
    if (e.matches(FIELD) && (shown(e) || /^(checkbox|radio|file)$/.test(e.type))) {
      const options = e.tagName === 'SELECT' ? ` [${[...e.options].map((o) => tidy(o.text)).join(', ').slice(0, 300)}]` : '';
      fields.push(`${e.getAttribute('role') || e.type || 'text'}: ${name(e) || '(no name)'}${options}`);
    }
    for (const h of [e.getAttribute('title'), byId(e.getAttribute('aria-describedby')), e.getAttribute('data-tooltip')]) if (tidy(h)) hints.add(tidy(h));
    if (e.tagName === 'IMG' && e.alt && shown(e)) hints.add('image: ' + tidy(e.alt));
  }
  return { text, controls, fields, hints: [...hints], page: tidy(root.innerText) };
})()
