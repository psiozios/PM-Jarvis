# Accessibility

The detail behind the floor in `config/design-standard.md`. The target is WCAG 2.2 AA. Requirement text was read in the W3C's own source files on 2026-12-30. Tags in brackets are source keys, listed in `references/design/sources.md`.

## Why this gets measured, not trusted

A November 2026 study had coding agents build 90 sites. None was fully accessible, contrast failed on all 90, and no agent ran an accessibility check without being asked. A narrow contrast skill with a script cut contrast failures from 12.5% of elements to 4.0%. A broad "audit everything" skill also helped, but working features fell by 19 points out of 100. [HUQ]

**What failed most,** so look there first: contrast (90 of 90 sites), control names and roles (58), visible words missing from the spoken name (36). By type of site: a missing page language (29 of 30 catalogs), fields with no reliable name (27 of 30 planners), charts with a missing name or a wrong role (25 of 30 travel sites), scroll areas no keyboard reaches (18 of 30 catalogs).

So:

1. **Run the script** and paste its lines. Never judge contrast by eye: in one study a model matched a rule engine on names and roles, and did badly on layout and contrast. [RPR]
2. **Fix the token,** not the element. One bad gray fails in forty places.
3. **Test the feature again after each fix.** If a fix fails once, change the approach.
4. **Read the words yourself.** No script can tell "image" from a real description.

## The floor, with the check

| Need | Exact limit | Check |
|---|---|---|
| Text contrast (1.4.3) | 4.5:1. 3:1 from 24px, or 18.66px bold. Includes placeholders, hover, focus, and error states | Script, then every tint by hand |
| Control and icon contrast (1.4.11) | 3:1 for whatever identifies the control or its state | Script flags field edges |
| Not color alone (1.4.1) | A word, icon, or shape as well | View in grayscale |
| Reflow (1.4.10) | No sideways scroll at 320px. Only the table, map, or chart itself is exempt | Script at 320px |
| Zoom (1.4.4) | Nothing lost at 200% | Zoom the browser |
| Text spacing (1.4.12) | Survives line height 1.5, letters 0.12em, words 0.16em, paragraphs 2em | Force the four values |
| Target size (2.5.8) | 24 by 24px, or a 24px circle on each target that touches no other | Script |
| Focus visible (2.4.7), not hidden (2.4.11) | A ring you can see, never fully under a sticky bar. The page needs `scroll-padding-top` as tall as the bar | Tab to the end of the page, then back with Shift+Tab. Only the way back goes under the bar |
| Keyboard (2.1.1, 2.1.2) | Everything works, nothing traps | Put the mouse away and finish the main task |
| Name and role (4.1.2) | Every control has a name. The visible words are in it (2.5.3) | Script lists unnamed controls |
| Labels (3.3.2) | Visible while typing, not only a placeholder | Type into every field |
| Errors (3.3.1, 3.3.3) | In text, naming the field and the fix | Submit empty, then wrong |
| Money, legal, data (3.3.4) | Reversible, checked, or reviewed before it is final | Walk every step that cannot be taken back |
| Status messages (4.1.3) | "Saved" and "18 results" land in a live region | Trigger each one |
| Hover content (1.4.13) | Escape closes it, the pointer can enter it, no time limit | Try all three |
| Dragging (2.5.7) | A click does the same job | Find the button |
| Asked twice (3.3.7) | Never within one process | Complete the flow |
| Page (2.4.2, 3.1.1) | A title for each route, a language on the page | Script |

Contrast is never rounded up: 4.499 fails.

## Building it

- **Native elements first:** `button` for actions, `a` for links, `dialog`, `select`, `table`. Pages that use ARIA average more errors than pages without it: 59 against 42 in the 2026 WebAIM survey of a million home pages. [WA]
- Icon-only buttons get a name that says what they do. Decorative icons are hidden from screen readers.
- Focus ring: `:focus-visible { outline: 2px solid; outline-offset: 2px; }` in a color at 3:1 against everything it crosses. Use `outline`: high-contrast mode drops a `box-shadow`. On a field already red, the ring needs a second color.
- One `h1`, and no skipped heading levels.
- `role="status"` for routine results, `role="alert"` only for something urgent. The empty region exists before the message arrives. Focus never moves to a toast.
- After a route change, update the title and move focus to the new heading. Back restores the scroll position.
- Never a positive `tabindex`. Fix the order in the markup.
- A scrolling area with nothing focusable inside gets `tabindex="0"` and a name.

## Where the focus goes

Ask it after every press. If the answer is "the top of the page", the person has lost their place.

- **A busy button stays focusable:** `aria-disabled` or the library's pending state, never `disabled`.
- **When the pressed control disappears** (Clear filters, Try again, Show more), move the focus to the region it changed. Give that region `tabindex="-1"` and a short name, such as "Orders". Better still, use a toggle that stays: "Show fewer".
- **Escape cancels only the innermost thing:** the drag, then the menu, then the dialog.
- **A drag library reads out row ids** unless you give it names: "Picked up Order 4821, 2 of 5".
- **A loading outline is silent.** Put `aria-busy` on the region and "Loading orders" in a status line.
- **Thumb sizes follow `pointer: coarse`,** not only the width. Tablets are wide.

## Keyboard patterns

If the library already does these (React Aria, Radix, Base UI), test them and leave them alone.

| Component | Keys | Focus |
|---|---|---|
| Dialog | Tab cycles inside, Escape closes | Goes to the first control, or the safe button when the step is destructive. Returns to the opener |
| Menu | Enter, Space, or Down opens, arrows move, letters jump, Escape closes | First item on open, button on close |
| Tabs | One tab stop, Left and Right move, Home and End jump | Enter to activate when the panel has to load |
| Search picker (combobox) | Type filters, Down enters the list, Enter picks, Escape closes | Stays in the input |
| List of options | Up and Down, Home and End, letters jump | On the selected option |
| Accordion | Enter or Space toggles, every header is a tab stop | Stays on the header |
| Tooltip | Escape closes | Never enters it. Opens on focus too |
| Sortable or draggable list | Move up, move down, or "Move to…" | Stays on the moved item |
| Data grid | Arrows cell by cell, one tab stop for the whole grid | Only for grids people edit. A plain table needs none of this |

Source: W3C ARIA Authoring Practices Guide.
