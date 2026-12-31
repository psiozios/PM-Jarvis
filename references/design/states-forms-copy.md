# States, Forms, and Copy

Values behind the Words, Controls, Response, and States checks in `config/design-standard.md`. Read only the section the task needs. Tags in brackets are source keys, listed in `references/design/sources.md`. No tag means the rule is this repo's own. Every example is invented.

## States

Decide what a region shows in this order: loading, error, empty, content. "No records" while a request is still running is a false statement. [NN] Every state by kind of screen is in `references/design/state-checklist.md`. This section covers how each one looks and reads.

| State | Must show |
|---|---|
| **Ideal** | Real content at real length |
| **Loading** | Nothing for the first 300ms, then a skeleton for a page or a spinner for one block. From 10s, a percentage or step count plus Cancel |
| **Empty, first use** | What will live here, and one button that creates the first one. Its twin in the page header goes |
| **Empty, filtered** | "No orders match your filters", plus Clear filters. The filters stay visible |
| **Empty, finished** | "All caught up". A good result, never styled as a warning |
| **No permission** | If access can be asked for, the control with the reason and who grants it. If not, leave the control out |
| **Partial** | One row, two rows, a half-finished record, a section that failed while the rest loaded |
| **Error** | What failed, whether work was saved, one way out |
| **Changed underneath** | Someone else already did it, or the record moved while it was open |

- A skeleton has the size, row count, and line heights of the content it stands for. A mismatched one causes the jump it exists to prevent. [E] [V]
- Once a loader shows, keep it 300 to 500ms so it never flashes. Vercel starts it at 150 to 300ms, NN/g sees no need before 1s. 300ms serves both. [V] [NN]
- When data refreshes, keep the old data on screen and dim it. Blanking a table on every filter reads as slow. [E] [NN]
- At most one spinner in view. [NN]
- **A part that failed says so in its own place,** with Try again, even when the rest loaded. Left alone, an assistant only logs the failure, and the page then reads as if there were no data. Search for that with `scan-code.mjs`.
- **Not known has its own look.** While data loads, or after it failed, a count shows no number and a status mark shows no color. A 0, or the gray that means "not started", states a fact nobody has.
- **"Try again" is two tests:** it fails again, and it works. Both times the message and the keyboard focus end up somewhere sensible.
- Nothing exists yet: replace the whole table, headers included. Nothing matches: keep the headers and filters. [C]
- Reversible, low-risk actions update at once, and roll back with a message if they fail. [V]
- For AI states, read `references/design/ai-features.md`.

## Stress data

Load these before calling a screen done. [E] [K]

- **Names:** a double surname of 25 characters, one 30-character word with no spaces, a single letter.
- **Figures:** the largest real value, a negative, zero, an unknown, two units side by side.
- **Dates:** Wednesday 30 September 2026, today, eleven years ago.
- **Counts:** 0, 1, 2, 25, and 1,000 rows. "1 items" is a bug.
- **Files and references:** a file name of 45 characters without a space, and a reference of 30.
- **Broken values:** `NaN`, `undefined`, `Invalid Date`, and `-0` never reach the screen.
- **Views:** 320px wide, the widest monitor, 200% zoom, translated text 30% longer.

## Feedback

- Every click changes something at the control within 0.1s. Past 1s, show progress. Past 10s, let people leave and tell them when it ends. [NN]
- A busy button keeps its width and its focus, and ignores the second press. It says "Saving…", or keeps its label beside a spinner. Never a spinner alone. [NN] [V]
- Confirm near where the person acted, and name the thing: "Order 4821 sent to the warehouse". [NN]
- **Match the message to its reach.** One field: inline. One area: a message above it. A finished action: toast. The whole app: one banner. A choice needed now: dialog. [AT]
- Toasts are for success people can already see, and for Undo. Errors stay in the page. If a product only has toasts, one with an error or an action stays until dismissed. Others last 5 seconds, and pause on hover and focus. [K]
- Never insert content above what someone is reading. New rows wait behind "3 new". [E]

## Errors

- Directly under the field or part that caused it, before any help text, with at least two signs (words plus an icon or an edge). [NN]
- **Pattern:** what failed, then what to do. "Order not saved. Reconnect, then press Save again." [K]
- Reuse the label's words: "Enter a postcode", "Quantity must be 1 or more", "The file must be smaller than 2MB". [GOV]
- Keep everything the person typed, right and wrong. [GOV]
- If the cause is unknown, say so and give a reference number. Never invent a reason. [AT]
- A failed background job stays visible with Retry until someone deals with it. [NN] Any other message goes once it is no longer true, because an old error above a later success reads as a new one.
- Never raw codes, "invalid", "illegal", "oops", or blame. Spell out "not" in warnings and errors: "was not saved". People read past "wasn't". [NN] [GOV]

## Destructive actions

- **Undo beats confirm.** Reversible things happen at once and offer Undo, which also lives somewhere other than the toast. [NN]
- Confirm only what cannot be undone, costs money, or touches many records. [NN] If undo needs a new route on the server, build the confirmation now and put the undo to the owner.
- **Name the object and the count.** Title "Delete 3 addresses?", body says what is lost, buttons "Delete addresses" and "Keep addresses". [NN] [K]
- First focus goes to the safe button, and the red one is last. Enter by reflex must not delete. [K]
- Typing a name to confirm is for the rarest, largest deletions only. [NN]
- Keep Delete away from Save and Edit. [NN] A button that adds and one that deletes never look alike.
- "Delete" destroys, "Remove" takes it out of this list. Never swap them. [C]

## Dialogs, drawers, popovers, tooltips

| Use | When |
|---|---|
| Inline | One field or one small change |
| Popover | A few options about the thing beside it |
| Drawer | The person still needs the page behind, or edits record after record |
| Dialog | An irreversible step, or one missing answer. Fewer than five inputs [C] |
| Full page | More than one step, or anything that needs its own scroll |

- One overlay at a time. Never on page load. [NN]
- Visible close, Escape, a labeled Cancel if there is any input, and typed values survive an accidental close. [NN]
- Tooltips add something the label does not say. Nothing needed for the task lives in one. They open on focus too. [NN]

## Forms

- One column, where short answers that belong together share a line, such as start and end date. Label above the field, always visible, closer to its field than to the one before. [NN]
- **Gaps:** 8 label to field, 24 between fields, 32 before the button. In a dense tool, 4, 16, and 24. Groups of four to six fields under a heading. [PO] [NN]
- **The usual case fits the first view, button included.** Fields with a good default fold into one line that states it and opens: "Ships Monday, standard delivery".
- **Cut first.** Each field has a named use. Never ask for what the system knows or can work out. [NN]
- **Pick the control by the options:** 2 to 5 use radios, 6 to 15 a dropdown or list, more than 15 a type-ahead. A toggle applies at once. In a form with a Save button, use a checkbox. [NN]
- Preselect only settings that are easy to change back, on the most common answer. Leave facts, consent, and money empty. [NN]
- A field that depends on an earlier answer stays hidden until it applies. A choice that exists but is not open to this person is gray, with the reason. [NN] [GOV]
- Check a field when the person leaves it with something in it, unless they left it to press the button (an error that appears then moves the button away from the pointer). Recheck as they type, and clear the error the moment it is fixed. Submit checks everything. [NN]
- **Submit stays enabled.** Pressing it says what is missing and moves focus to the first problem. While sending it looks busy and ignores presses, but is never switched off: that throws the keyboard focus away. The one exception is typing a name to confirm a deletion. [V] [K]
- Reserve one line under each field for the error, so the button never jumps. [E] Keep it outside the `<label>`, tied to the field with `aria-describedby`. Inside the label, a screen reader reads the error as part of the field's name.
- A field is about as wide as its answer. [NN] [GOV] In Chrome a native menu starts its text 4px further in than a text field with the same padding, and a date field 1px (measured in version 148 on a Mac), so take that off their left padding. A closed menu never cuts the chosen name: widen it, or write the choice out below.
- Accept spaces, commas, dashes, and pasted values, then clean them up. Never block paste. [GOV] [V] A number that can be read two ways, such as "1.250", gets a question, never a guess.
- Quantities, codes, and references are text fields with `inputmode`, never `type="number"`. [GOV] [K]
- Mark whichever is rarer, required or optional, in words on the field. A note at the top is not enough. [NN]
- One-way steps get a review screen with a Change link on each line, then a button that names the act: "Send order". [GOV]
- No Reset button. Warn before losing unsaved work. [NN] [V]

## Buttons and actions

- **Three styles:** filled for the one main action, outlined for alternatives, text for the rest. Importance picks the style, availability picks the state. [NN]
- **Order:** main button first on the left in a page form, last on the right in a dialog, panel, or wizard. Keep one order across the product. [NN] [GOV]
- Verb plus object: "Export report". "Next", "OK", and "Submit" say nothing. [NN]
- An ellipsis means more input comes first: "Export…". [NN] [V]
- Same action, same word, same place on every screen. Links share one look too. [NN]
- A disabled control has its reason in visible text beside it. [K]
- More than three secondary actions go in a menu. One or two never do. [K] [NN]
- Name a menu for its contents: "Scheduling and limits", never "More" or "Advanced". [NN]
- Row actions stay visible, or appear on hover and focus with their space already reserved. Touch screens always show them. [K]

## Copy

- **List the nouns and verbs first.** One word per object, one per action, across the product. [K]
- Sentence case everywhere. No full stop on titles, labels, buttons, or tooltips. [AT]
- **In a sentence, the person reading is "you",** never their own name. In lists and menus of people the name stays.
- Digits for numbers, units attached, "Oct 8, 2026" for dates people read. Relative time ends after 7 days, with the exact time one hover or tap away. [AT]
- Three-letter currency code, in place of the symbol, wherever two currencies can appear, and then on every amount of that screen. [AT]
- In a row the object may sit in the accessible name alone: "Remove" on the screen, "Remove Order 4821" for a screen reader. A number stays on one line with its unit: "6 people".
- **Progress and result are a pair:** "Saving changes…" then "Changes saved". Partial results show both counts: "37 of 40 orders exported. Retry the other 3". [K]
- Label a toggle for its on state: "Send receipts". [K]
- Links say where they go. "Learn more" alone says nothing. [NN]
- "We" only where a real team acts. The product itself has no feelings and no "I". [AT]
- Delete helper text and see whether the screen still works. If it does not, fix the label or the layout. [E]
- Everything in `config/house-style.md` applies here too.
