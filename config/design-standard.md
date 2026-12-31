# Design Standard

The design twin of `config/house-style.md`. Read it before designing, building, changing, or judging any screen: a prototype, a mockup, an HTML report, the UI section of a PRD.

AI gets design wrong in a predictable way. It takes the most common choice at every step, gives everything equal weight, and builds only the case where all goes well. Three things fix that: a brief before, exact values during, and a measured check after.

**Exact** marks a published limit that passes or fails. Every other number here is a starting value. Change it when the screen shows it is wrong, and say so.

## 1. What wins when rules disagree

1. **The floor** (§5). When the product's own system breaks it, report that and propose the fix at the token or the shared component. Never patch it on one screen in silence.
2. **The shipping product**, per UI Authority in `references/protocols/register.md`, plus its `DESIGN.md` and every ruling the user has made about it. A 15px body token is a decision, even where this file says 14.
3. **This file**, then its catalogs (§8), then taste stated as a reason.

What an edit may change on a screen that already exists is settled in `.claude/skills/prototype/SKILL.md`, Binding Rules.

## 2. The loop

1. **Brief.** Fill `templates/ui-brief-template.md`: who it is for, the one job, the one primary action, content ranked 1 to n, states, what must not change. Draft it from sources, and ask only what no source answers.
2. **Look.** Open two to four real references and write one line each on what to take. Memory says where to look. It never counts as having looked.
3. **Direct.** For anything new or contested, make three to five versions that differ on one named axis: who decides, when it appears, how much is automatic, how people interact. Drop all but one, with a reason each. Skip this for a fix to an existing screen.
4. **Build.** Structure in grayscale, then type, then color, then every state, then motion. Real content from the first draft.
5. **Measure.** `node .claude/skills/design-audit/scripts/measure.mjs <url> --out <dir> --squint --focus` opens the page at 1440, 768, 390, and 320px, runs the checks, and saves the pictures. Behind a sign-in, see the README beside it.
6. **Critique.** Blur the screenshot, score the ten checks, fix the top three, then look again, three rounds at most. Quality comes from the later rounds, so never show the first one.
7. **Break.** Worst-case data, and a set shaped like today's. Every panel, pop-up, menu, and search box open, on a desktop and on a phone. 200% zoom, keyboard only, and every state in `references/design/state-checklist.md`, with every request forced through the five answers that file names. Replay the main tasks with `flows.mjs`, in the same folder, after every round.
8. **Show.** Before and after at the same size, what changed and why, and what nobody has checked.
9. **Keep.** When the user corrects the same thing twice, propose the rule for that product's `DESIGN.md`, or for this file if it is general.

**Before changing a screen that exists,** list every fact, link, action, handler, and route on it. Check afterward that none is gone.

## 3. Pick the mode first

| Mode | Where | Body text | Density | Color and motion |
|---|---|---|---|---|
| **Operate** (default) | Tools, dashboards, settings, admin | 14px | Medium to high: 32 to 40px rows, 16px panel padding | Neutral plus one accent. Almost no motion, and no bounce |
| **Read** | Reports, docs, long pages | 16px | Medium: one column, 60 to 75 characters a line | Neutral. No motion |
| **Persuade** | Marketing and launch pages | 16 to 20px, titles 36px and up | Low | Brand-led. One entrance, once |

## 4. The ten checks

Fix them in this order. Layout problems hide under color work.

| Check | Rule | How to test it |
|---|---|---|
| **1. Focus** | One job per screen, and one thing that wins. Rank the content, then separate the levels with weight and gray before size, and with color last. The answer outweighs the page title. Cut a choice, give it a default, or put it behind one row named for its contents. | Blur by 10px. Apart from the one filled button, the loudest shape is the top-ranked item. Two controls that serve one task become one |
| **2. Layout** | Every gap is a step on one short scale of multiples of 4, up to 96. Gaps between groups are at least twice the gaps inside them. Padding is at least the inner gap. One left edge and one right edge per region. Text left, numbers right. Center only a short, lone message. | 95% of gaps on the 4px grid, no two edges 1 to 3px apart |
| **3. Type** | Four or five sizes on a screen and two weights, with a third only for control labels. Never under 12px, and never lighter than weight 400. Line height 1.4 to 1.6 for text that wraps, 45 to 75 characters a line. | Count the sizes in use |
| **4. Color** | Neutrals plus one accent, spent on action and selection. Status colors only for status. One color, one meaning. Text at 4.5:1. Large text (24px, or 18.66px bold), icons, and control edges at 3:1. **Exact.** | Works in grayscale, three hue families or fewer, zero failing pairs |
| **5. Words** | Sentence case. One word per thing. Buttons say verb plus object. A label makes sense without helper text. | Hide the layout and read only the labels. Each one still says what it is or does |
| **6. Controls** | One filled button per view, and none where every row carries the same action. A control looks like a control, and plain text never does. Icons carry labels. One or two actions per table row. Targets of 24 by 24px, or equivalent spacing. **Exact.** Aim for 40 on desktop and 44 on touch. | Count the filled actions in the first view. Script for the targets |
| **7. Response** | Something changes within 0.1s. "Saving…" becomes "Changes saved". An error sits beside its cause and says how to fix it. | Do it, slow it down, make it fail |
| **8. States** | Ideal, empty, loading, partial, and error, for every region that loads data. AI features have more (`references/design/ai-features.md`). | Each one rendered, never only described |
| **9. Fit** | Tokens, type, components, and icons come from the product. The same action has the same word, look, and place on every screen. Anything new has a reason and is labeled proposed. | Put it beside two shipping screens. Nothing gives away which one is new |
| **10. Motion** | Delete most of it. What stays has a named purpose, ease-out, 300ms at most (a sheet that follows a finger may take longer), transform and opacity only, and a reduced-motion version. | Would you still want it on the 50th use today? |

**Scoring.** 2 meets every part of the rule, 1 misses one part, 0 misses most of it. Out of 20. Ready to show means 17 or more, no zero, and a clean floor. The agent that built the screen never gives the final score, because makers score their own work high. Never report a score without what was left unmeasured.

## 5. The floor

Any one of these is high severity, whatever the score.

- **Reachable.** Every control has a name, works from the keyboard, and shows a visible focus ring. Focus enters a dialog, stays in it, and returns.
- **Readable.** Contrast passes. Nothing is cut, runs out of its box, or scrolls sideways at 320px wide or 200% zoom. A wide table may scroll inside its own box, with the columns that answer the question in view first.
- **Never one signal.** Color never carries meaning alone, and neither does motion.
- **Recoverable.** What deletes, pays, reaches another person, or cannot be reversed has an undo, or a confirmation that names the object. Every error has a way out and keeps what was typed.
- **True.** A failed load never looks empty. Unknown never shows as zero. Totals add up. Every figure has a unit and a period. Sample data is labeled as sample data.
- **Whole.** Numbers, dates, references, and names are never cut off. Wrap them, or make room.

## 6. Tells, and what to do instead

One of these is a choice. Three together read as generated.

| Tell | Do this |
|---|---|
| Equal cards in a row, an icon on top of each | A list or table for equal items, one large block for the main thing |
| Cards inside cards, a box around everything | One container level. Separate with space first, a tint second, a line last |
| The same gap everywhere | Two clearly different gaps, inside and between |
| A row of big numbers that lead nowhere | One lead figure with its period, comparison, and link. The rest in a compact line |
| Tracked capitals above every heading | Delete them, or move the words into the heading |
| A colored stripe down one side of a card | A status word where there is a status, otherwise nothing |
| Purple gradient, glow, glass | The product's own palette on flat surfaces |
| Accent on links, names, icons, and navigation together | Accent on the action and the selected item |
| Helper text under every field and title | Cut it, and fix the label |
| Pills and dots on every row | Plain text, unless the status changes what someone does |
| A sparkle icon for AI | The outcome in words: "Summarize thread" |
| Short, tidy sample data | The longest name, the largest number, one row, and a thousand |

## 7. Findings and words

A finding needs a place, a measurement or a quote, and what it costs the person. If you cannot name the cost, cut it or label it taste. Give the exact change: "raise the gap from 16 to 32px", never "make it more modern".

Never in an interface: "Something went wrong" alone, "Are you sure?", "successfully", "Please", "Oops", or "Submit".

## 8. Catalogs

| Read | When the task touches |
|---|---|
| `references/design/layout-type-color.md` | Spacing, alignment, phones, type, color, depth, cards, icons, dark mode |
| `references/design/states-forms-copy.md` | Any form, button, dialog, message, empty or error state, and stress data |
| `references/design/state-checklist.md` | Any screen that loads, saves, or sends something, before building it and before showing it |
| `references/design/data-and-navigation.md` | A table, dashboard, status, figure, filter, search, menu, or tab |
| `references/design/marketing-pages.md` | A landing page, a launch page, pricing, or anything that explains a product to someone new |
| `references/design/ai-features.md` | A feature where a model answers, suggests, or acts |
| `references/design/motion.md` | Anything that moves |
| `references/design/accessibility.md` | A custom control, keyboard behavior, or a WCAG claim |
| `references/design/critique.md` | Reviewing a screen, briefing a reviewer, or talking to a designer |
| `references/design/sources.md` | Where a rule came from, who gets the credit, and under what license |

**Credits.** The idea of scoring a screen one concept at a time comes from Aakash Gupta's [Crash Course in Design for PMs](https://www.news.aakashg.com/p/design-sense). These ten checks, their order, and their values are this repo's own, built from the sources in `references/design/sources.md`. Several tells are adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, CC BY 4.0, changed and shortened.
