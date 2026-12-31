# Data Screens and Navigation

Tables, figures, status, dashboards, filters, and wayfinding. Read only the section the task needs. Tags in brackets are source keys, listed in `references/design/sources.md`. No tag means the rule is this repo's own. Every example is invented.

## Tables

- **Table when people compare records, list when they read them one at a time.** Three columns at least, otherwise a label and value list. [NN] [C]
- **First column is a readable name,** never a system ID. IDs go last, with a copy control. [NN]
- **Column order follows the question.** The top three questions are answered without scrolling sideways. [NN]
- **One column leads.** The one that answers the question is dark and semibold, the rest regular or gray. It also sets the starting order: what needs someone comes first, zeros last. A number people look things up by keeps a column of its own, because set after names of different lengths it starts somewhere else on every row.
- **A row carries the one fact people would open it for.**
- **Row height:** 32 compact, 40 for most tables, 48 roomy, 64 for two lines. These are steps from Carbon, whose own default is 48. The header row matches the rows. [C]
- Cell text 14/400, header 14/600, 16px side padding, headers of one or two words. Light row lines, no vertical lines. At least 12px between columns on a phone too, or "18 boxes 240 units" reads as one value. Zebra stripes only on wide tables nobody selects from. [C] [PO]
- **Numbers people compare align right, with their header.** Text and IDs align left. Nothing is centered. [PO] [GOV] [EK]
- Sort by clicking the header. The arrow shows only on the sorted column. [C]
- Totals go in one bold row: at the top when the table scrolls, at the bottom when it all fits. [PO] [S]
- Header and first column stay fixed when the table is larger than the screen. [NN]
- Rows highlight on hover, at once and with no fade. [E] [C]
- **To mark one column, such as today, shade its header only.** A tint down the whole column hides every mark of the same tint.
- One or two row actions in view, the rest in a labeled menu. [NN] On a list people come to read, they open when the row is pressed, so the same two words never repeat down the page.
- **Selecting rows** swaps the toolbar for a bar with the count, the actions, and Cancel. Afterward say what happened and offer undo. [C] [NN]
- **"Select all" says which all:** "This page" or "All 312". It survives paging, a new filter clears it, and the confirmation repeats the count. [NN]
- Show the total and the range: "21 to 40 of 142". Page past 50 rows. No endless scroll where people search or compare. [PO] [GE] [NN]
- Sorting and filtering act on the whole set, never only the rows on screen, and return to page 1. [GOV]
- Back returns to the same filters, sort, page, and scroll position. Keep them in the URL. [V] [NN]
- Edit in a side panel that leaves the table in view. [NN]
- Long names wrap. On a phone, turn each row into a block of two or three lines, with the name left, the answer right on the first line, and short facts sharing a line. Or move the least needed columns to the detail page, before shrinking the text. If the table does scroll sideways, the columns that answer the question start in view, and the header and first column stay fixed. [DASH] [NN]
- Do not put a lone table inside a card, or a table inside a table. [PO] [C]

## Figures and dates

- **Same decimals down a column,** tabular figures, thousands separators, minus sign first. [PO] [V]
- Tabular figures come from the interface font. Keep monospace for hashes, IDs, and code. [PO]
- Put the unit in the header when the column shares one. Where a list can hold two currencies, every amount in it takes the three-letter code in place of the symbol, never both. [PO] [AT]
- Some currencies have no decimals. Let `Intl` format numbers, dates, and plurals. [PO] [V]
- **Never shorten a number people act on.** A rounded headline is fine with the exact figure one step away. [E]
- **Unknown is not zero.** One placeholder for missing values across the product: a hyphen in tables, "Not provided" in a record. [GE] [GOV] [UA]
- A number that changes width reserves room for its widest value. [K]
- Long references get spaces or 0.05em letter spacing, so people can check them by eye. [GOV] [WT]
- A range says the shared part once: "May 4 to 9, 2027". Keep the weekdays where people plan by them. Name the year when it is not this one, in the title and not on every row.
- Say the time zone wherever two are possible. [AT] Today is the local date: `toISOString().slice(0, 10)` gives Greenwich's, a day ahead on an evening in the Americas.

## Status

- **A word, always.** Color and icon only support it. One or two words, an adjective or past tense: "Approved", never "Approve" or "Status: Approved". [GOV] [PO] [GE]
- **Map color to what the person must do:** nothing (gray), in progress (blue), good (green), look when you can (amber), act now (red). Adapted from [S]
- **Quiet the finished, raise the open.** "Completed" is plain text. A filled tag marks work still to do. [GOV]
- One status per row. A second one gets its own column. Sum up a group by its worst member. [GE] [C]
- Reuse the product's status set. Add a word only when people must tell two cases apart. [PO] [GOV]
- A status tag never looks or acts like a button. Categories get a quieter tag than statuses, and counts a plain number beside their label. [GOV] [AT]
- More than five or six different markers on one screen stops working. [C]

## Dashboards

- **Write the question first.** One question a screen answers in seconds, the three to six numbers that answer it, and the action each number leads to. A number with no action goes. [DASH] [NN]
- **List what needs someone before what is merely recent,** oldest first, with the action beside it. A tracker that opens on "Recent orders" does not say which ones are stuck. [DASH] On a phone, side totals go below that list, or they push it out of the first view.
- **A second list never repeats rows of the first.** It holds only what the first leaves out and looks quieter, or it sits behind one row named for its contents. [NN]
- Decide the type. **Operational:** live, exceptions first, act now. **Analytical:** slower, for comparing and asking why. [NN]
- **One lead figure,** not a row of equal tiles. For example 8 columns for the lead and 4 for the rest. [DASH]
- **Every figure carries** a unit and a period, and one comparison when there is real data for it: "+4 from last week". Below a base of five, show the earlier count, never a percentage. [DASH]
- **Totals agree everywhere:** tile, chart, table, and tooltip. Check with real numbers. [DASH] Rows under a total add up to it, or a line says why they don't.
- **The words beside a figure are true for the reader.** "5 orders to pack" is false for someone who packs none of them. Before you make a figure the lead, read in the code what it counts.
- Color a change by whether it is good, not by whether it went up. [DASH]
- Bars and lines for amounts. No pies, donuts, gauges, or 3D. A dashed line for the unfinished period. [NN] [DASH]
- Missing data has its own look and never draws as zero. A stale figure shows its age. [DASH] [UA]
- Three across at most, none under about 200px wide, the same height in every state. Main column two thirds, side column one third. [S]

## Search, filter, and sort

- Show the count at all times, including zero. Show active filters as removable chips above the results. [NN]
- Update as people choose when results return within 1s. Slower than that, use Apply. [NN]
- While results load, dim the whole results area. Do not blank it, and do not scroll the page. [NN]
- If two searches overlap, the last one asked wins, whichever answers last. [NN]
- Search covers everything by default. If it is scoped, say so and offer the way out. [NN]
- Put a match count beside each filter value where it is cheap to compute. [NN]
- Remember each person's last sort and filters. [NN]

## Navigation

- **Left navigation for a tool with many sections,** icon plus label, current item marked by two cues. No hamburger on desktop. [NN]
- Two levels in the sidebar. A third level becomes tabs on the page. [C]
- Breadcrumbs from three levels down, showing hierarchy, never history. The current page is last and is not a link. [NN]
- The page title matches the link that led to it, and the browser tab names it too. [NN]
- **Tabs** are for parallel views nobody needs side by side. One row, one or two words each, selected tab with two cues, open tab in the URL. [NN] [GOV]
- **Accordions** are for many sections people need a few of. Let several stay open. Nothing essential inside. [NN]
- If more than half the people need it, show it. [GOV]
- Two levels of hiding at most. No accordion inside a tab inside a drawer. [NN] [GOV]
- Links open in the same tab. Middle-click and Cmd-click work, because links are real links. [NN] [V]
- **Steps and wizards** are for rare tasks only. Show every step, save progress, and name the next step on the button. Steps that work in any order are a task list. [NN]
- No product tour by default. Help appears where the person gets stuck. [NN]
