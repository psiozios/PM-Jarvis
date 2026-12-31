# Layout, Type, and Color

Values behind the Focus, Layout, Type, and Color checks in `config/design-standard.md`. Read only the section the task needs. The product's own tokens beat every number here. Tags in brackets are source keys, listed in `references/design/sources.md`. No tag means the rule is this repo's own.

## Order of attention

- **Write the ranking first.** List what is on the screen from 1 to n, then style to match the list. Styling without a ranking gives everything the same weight. [NN]
- **Three ranks.** One dominant element, a few supporting ones, the rest quiet. Two large elements at most in one view. [NN]
- **Weight and gray before size.** Three text grays (dark, secondary, tertiary) and two weights do most of the work. Size alone makes the big too big and the small too small. [RUI]
- **Quiet the neighbors first.** To make A stand out, mute what surrounds it. Making B louder only forces A louder next time. [RUI] [HOB]
- **The page title is a label.** 16 to 24px in an app. The number or record it names is louder. [RUI] The same goes for a group heading where people come for the rows.
- **Labels come last.** Drop "label: value" when the value explains itself: "12 left in stock" beats "In stock: 12". A label you need goes smaller and lighter than its value. [RUI]
- **Emphasize what is unusual.** A quiet gray date turns red when it is late. Normal values stay normal. [EK]
- **Show each fact once.** Two progress bars or totals for the same thing is a common fault in generated layouts. [NN] What is the same on every row goes above the list, so a row shows only what differs.
- **Fix clutter in this order:** remove, lighten, move into a menu, align with neighbors, match the neighbors. [EK]
- **Dim the frame.** Sidebar, tabs, borders, and rails sit a few steps quieter than the work. Content gets the contrast. [L] [HOB]

## Spacing and grouping

| Gap | Use it for |
|---|---|
| 2 to 4 | Icon to its text, inside a badge |
| 8 | Label to field (4 in a dense tool), title to its description, buttons in a group |
| 12 | Between columns, small card padding |
| 16 | Between fields in a dense tool, panel padding, between small groups |
| 24 | Between fields, between groups, roomy card padding |
| 32 | Before the final action, between sections in an app |
| 48 to 64 | Page sections in Read and Persuade |

- **Twice as much between as within.** 8 inside a group means 16 or more to the next one. Equal gaps leave a heading floating between two sections. [K] At 14px on a 20px line, text carries about 3px of air above and below, so 8 and 12 look nearly equal on screen.
- **Nesting tightens inward.** Page 24 to 32, card 16 to 24, inner block 12. Padding is never smaller than the gap between the children. [PO] [HOB]
- **More space above a heading than below it.** [NN] [PT]
- **The parent owns the gap.** One gap value on the container, no outer margins on children. [C]
- **Put a control beside what it changes.** Table filters sit above the table. "Add" is a button beside the list's heading, or a row at its end. An open form above the list pushes down what people came to read. A control far from its effect has to be louder to be found. [EK]
- **A tag sits next to the thing it describes,** 8 to 12px after the title, or under it when there is no room. A tidy column of tags at the far edge makes people match them up by eye.
- **Button padding is wide.** Horizontal is about twice vertical, for example 10 by 20 at 40px high. [HOB]
- **On phones, shrink only the large gaps.** 4 to 16 stay, 64 becomes 40, 32 becomes 24. [GOV], fitted to this scale

## Alignment and width

- Every edge lines up with another edge. Near misses of 1 to 3px read as mistakes: line them up, or part them by 8px. [BT]
- **Words keep the edge, hidden boxes do not.** A text or icon button at the end of a row has padding nobody sees, so its words stop short of the edge everything else keeps. Pull it out with a negative margin as wide as that padding. `measure.mjs` names each one under ALIGNMENT.
- Different text sizes in one row share a baseline. Blocks of very different height align at the top. [HOB]
- Center text only under three lines, and rarely then. [EK]
- **Reading page:** max width and centered. **App with a side nav:** max width, left-aligned. **Dense data:** full width with more columns. [C]
- App content caps near 1440 to 1600px, forms and settings near 1180px. A single field column is 480 to 640px. [U] [DASH]
- Sidebar 240 to 280px, nav rows 32 to 36px, top bar 56 to 64px. [U]
- Write down which region shrinks first, which never shrinks, and which hides. Then test 320, 390, 768, 1280, 1440, and 1920px, on both sides of each breakpoint and container query. [K]
- Grid tracks use `minmax(0, 1fr)`, text children get `min-width: 0`, icons and avatars get `flex-shrink: 0`. Never `100vw`, and never a fixed height on a text box. [K]

## Phones

For a screen people mostly use on a phone. Work out its order at 390px first. A layout that fits there survives a wide screen, and the reverse fails. [EK]

- One column, 16px side margins, main buttons as wide as the column. Nothing depends on hover. [HOB]
- Text and controls 16 to 18px, secondary text 2px smaller. The 14px of a desktop tool is too small here. [EK]
- **Bigger targets must not empty the screen.** A 44px row is the target, with no extra gap around it. Show a value as text and open its controls when the row is pressed, or keep them on the first line, so controls never double the height of every row. Compare MAIN LIST in `measure.mjs` before and after.
- Up to four main links stay on the screen. With more, show the most used and put the rest in a menu. Hiding every link behind one slowed tasks by 15% in one published test. [NN]
- Filters open in a tray over the results, with the count in view. [NN]
- A list or its details, never both. The details page names the list it goes back to. [PF]
- A bar at the bottom adds `env(safe-area-inset-bottom)`, which is 0 without `viewport-fit=cover` in the viewport tag. A full-height app uses `100dvh`. [E]
- `touch-action: manipulation` on what can be pressed, and `enterkeyhint` on the last field. Zoom is never switched off. [E]
- Tap delay, the keyboard over a field, and the notch only show on a real phone. Until someone tries one, list them as not checked. [E]

## Paper

For anything that leaves the product printed or as a PDF, such as a report, a receipt, or a ticket.

- `@media print` shows the document alone: no menu, buttons, filters, or messages, and dark text on white, also from a dark theme.
- No row, figure, or total is cut in two: `break-inside: avoid`. Table headers repeat on each page.
- The paper says what it is, whom it is for, and its date. `measure.mjs --print` shows the page as it prints.

## Type

| Role | Operate | Read |
|---|---|---|
| Key figure | 24 to 32px, line height 1.15, weight 600, tabular | 36 to 48px |
| Page title | 20 to 24px, 1.25 to 1.35, 600 | 30 to 36px, 1.2 |
| Section or card title | 16px, 1.5, 600. May equal the body size if heavier | 20 to 24px, 1.3 |
| Body, controls, table cells | 14px on a 20px line, 400. Labels 500 | 16px on a 24px line |
| Secondary | 12px on an 18px line or 13px on 20, one gray lighter | 14px |
| Floor | 12px for fine print only | 12px |

- **About four sizes.** Title, default, secondary, and one wildcard. Every control shares the default size. [EK]
- **Skip a step between small sizes.** 12, 14, 16 reads as three roles. 13 beside 14 reads as an error. [EK]
- **Weight before size** for a heading inside a component. [PO] Each level still looks different from the one below it.
- **Letter spacing:** about -0.02em from 24px up, 0 for body, 0.05em on short uppercase labels. Never on lowercase text. [K] [PT]
- **Line height falls as size rises:** 1.5 for body, 1.2 to 1.3 for headings, 1.1 for display. Anything that wraps to three lines gets 1.4 or more. [K]
- **Hover and selected never change size, weight, or case.** Text that reflows on hover jumps. [EK]
- `text-wrap: balance` on headings, `pretty` on paragraphs. Load the font weights you use, or the browser fakes them. [K]
- Inputs are 16px on phones, or iOS zooms the page. **Exact.** [V]

## Color

- **Start in grayscale.** Get order from space, size, and weight. Then add the accent to the main action and the selected item, then status colors where a status exists. [EK]
- **Three groups:** 8 to 10 grays, one accent, a few status hues. Define the shades up front and use role tokens in components, never raw hex. [RUI] [C]
- **Neutrals carry 80 to 90% of the surface.** [K]
- **Status meanings are fixed:** red blocked or failed, amber needs a person, green done, blue in progress or information, gray draft or not started. [C] [PO] Where the accent is blue, write "In progress" as plain text, so blue still means "press this".
- **Color what needs action and leave done items quiet.** A page of green "Complete" pills hides the open ones. [GOV]
- **Hover moves half a step on the ramp, selected one step, pressed two.** States gain contrast and never lose it. [C] [V]
- **Selected and focused look different.** Selected persists and has a second cue. The ring belongs to focus alone. [AT]
- **Disabled is one gray everywhere,** never a faded brand color or an opacity. [C] [PO]
- **On a colored fill,** use white or a tint of the same hue for secondary text, never gray. [RUI]
- **Red fill only on the final confirmation** of something hard to undo. The button that opens it is words without a box, away from its neighbors, so red keeps one meaning beside an overdue tag. [GOV] [RUI] In a list, an action nobody can take back is outlined, and gets its fill in the confirmation.
- Build ramps in OKLCH. In HSL, yellow looks lighter than blue at the same number. [L] [S]

**Stock colors that fail on white. Exact, computed with the WCAG formula.**

| Pair | Ratio | Use instead |
|---|---|---|
| gray-400 `#9CA3AF` text | 2.54 | gray-500 `#6B7280`, 4.83 |
| gray-500 text on gray-100 | 4.39 | gray-600 |
| gray-300 `#D1D5DB` as the only input edge | 1.47 | An edge at 3:1 or darker |
| White on blue-500 `#3B82F6` | 3.68 | blue-600 `#2563EB`, 5.17 |
| White on red-500 `#EF4444` | 3.76 | red-600 `#DC2626`, 4.83 |
| White on green-500 `#22C55E` | 2.28 | green-700 `#15803D`, 5.02 |
| White on amber-500 `#F59E0B` | 2.15 | Dark text on amber |

These are Tailwind's version 3 values. Version 4 fails in the same places. Check text on every tint it sits on, not only on white. Never round a ratio up.

## Depth, borders, and corners

- **Try removing each border and box.** If spacing still shows the groups, leave it out. [NN]
- **Pick one depth technique** and keep it: tint, border, or shadow. Four elevation levels at most: sunken, flat, raised, overlay. [HOB] [AT]
- **Shadows** come from above, in at least two layers, with blur about twice the offset. Borders are for structure and inputs, shadows for things that float. [HOB] [V] [K]
- **Never two hard edges side by side,** such as a border next to a background change. [HOB]
- **Inner radius = outer radius minus the padding.** Radius grows with the box: about 4px on tags, 6 on controls, 8 on cards, 12 on dialogs. [HOB] [AT]
- **Lines are 1px.** 2px means selected or focused. [AT]
- The focus ring is 2px wide, 2px outside the element, and follows its curve. [AT] [K]

## Cards and icons

- Items of one type get a list or a table. Cards are for mixed content or browsing. [NN]
- A clickable card is one target with a visible edge. A static panel has no shadow. Never wrap a lone table in a card. [NN] [PO]
- One icon family, one stroke. 1.5px beside regular text, 2px beside semibold, one gray lighter than the text. Filled means selected. [K] [HOB]
- Icon alone only for add, close, and search. Everything else has a text label. [HOB] [NN]
- Remove an icon that repeats on every row. Never enlarge a 16 to 24px icon to fill a space. [NN] [RUI]

## Dark mode

- Higher surfaces get lighter. Shadows barely show. [HOB] [AT]
- Start near-black and step up by small amounts, base plus three layers at most. Never pure black. [C] [HOB]
- Accents and status colors need their own dark values, less saturated. Recheck every pair. [HOB]
- Use tokens for every color, or do not offer dark mode. [C]
