---
name: napkin-sketch
description: Sketches a screen in text to settle what goes on it and in what order, before any design exists. Weighs three structures, draws one with its states, and can measure a live page first so the change fits what ships. Feeds PRDs, tickets, and the prototyping skills.
user-invocable: true
disable-model-invocation: false
---

Sketches a screen in text, to decide what goes on it and in what order. It answers structure questions only. Color, type, and polish come later, and arguing about them here wastes the cheapest step.

## Quick Start

**What to provide:** the screen or feature, and who opens it. A PRD helps.

```
/napkin-sketch <screen or feature>       three structures, one drawn in full with its states
/napkin-sketch --match <url>             measures a live page first, then sketches the change
```

**Example:** `/napkin-sketch the list a packing desk works through every morning`

**What you get:** the ranked content, one sketch with its states, a phone version, and the questions a sketch cannot answer.

## Binding Rules

- **Rank before you draw.** A sketch with no ranking shows boxes, not a decision.
- **Structure only.** No colors, no fonts, no icons. A question about the look goes to `/design-direction` and is settled on a rendered page, never in text.
- **Sample data is invented,** and labeled as such.
- **A change to a screen that ships keeps its components** (`.claude/skills/prototype/SKILL.md`, Binding Rules). If the change doesn't fit, sketch two or three layouts and let the user pick.

## Context Routing

| Source | Where | What to extract |
|--------|-------|-----------------|
| PRD or ticket | `outputs/prds/`, `context-library/prds/` | The job, the flow, what is out of scope |
| The product today | The front-end code at the paths in `context-library/design-system.md`, or the live page | The nearest existing screen, to reuse its structure (`references/protocols/register.md`, UI Authority) |
| Research | `context-library/research/`, or a live source through `references/mcp-routing.md` | Where people get stuck, the words they use |
| Reviewers | `context-library/stakeholder-*.md` | What the people who will look at it care about |
| Earlier sketches | `outputs/prototypes/` | Decisions already made |

All sources degrade to the local files when a tool is not connected. One that is connected but fails is reported by name with its reason (`references/protocols/source-preflight.md`).

## Workflow

1. **Say the job in one line:** who opens this, what they came to do, what is true when they leave.
2. **Rank the content.** List everything the screen could show, 1 to n. Cut from the bottom. Name the one primary action.
3. **Try three structures.** Four lines each, no detail: for example a queue with a detail panel, a single focused item, a table with bulk actions. Keep one and give the reason. The first one that came to mind has to win on merit.
4. **Draw it** with the symbols in `.claude/skills/napkin-sketch/references/ascii-kit.md`. The top-ranked item gets the most space and sits first in reading order. Mark ranks in the margin.
5. **Fill it with believable content.** Real-shaped names, numbers, dates, and statuses, including one that is too long.
6. **Draw the states:** empty, loading, partly failed, and error. The empty one says what will appear and how to get the first one. When empty is the goal, it says that everything is done.
7. **Draw it 390px wide** if anyone will open it on a phone. Say what moved and what went into a menu.
8. **Several screens:** draw the path between them, including back and failure.
9. **Check it.** Cover the text. Is the biggest box the most important one? Is there one `[[primary]]`, and none where there is nothing to act on? Does every control serve the job?

**With `--match`:** run `node .claude/skills/design-audit/scripts/measure.mjs <url>` on the page, or read its tokens file. Report the real sizes, gaps, colors, and heights. Never estimate a value from a screenshot when the page can be measured. Then sketch the change inside that structure, and list what must match and what may differ.

## Output Template

````markdown
# [Feature]: napkin sketch

**Job:** [one line]
**Content, ranked:** 1. [ ] 2. [ ] 3. [ ]  Cut: [ ]
**Primary action:** [verb plus object]
**Drawn from:** [PRD, live page, research, earlier sketches, and which of them did not exist]

## Structures considered
| Structure | Good for | Verdict |

## Screen: [name]
```
[sketch, with ranks in the margin]
```
**What people can do:** [actions, and what each one does]

## States
```
[empty, loading, partly failed, error]
```

## 390px
```
[sketch, if it applies]
```

## Flow
[screen 1] --"[action]"--> [screen 2] --back--> [screen 1, with nothing lost]

## Open questions
- [what the sketch cannot answer, and who can]
````

Goes in the reply, and is saved to `outputs/prototypes/[feature]-napkin-sketch.md`.

## Output Quality Self-Check

- [ ] The job, the ranked content, and one primary action are stated
- [ ] Three structures were considered, with a reason for the one drawn
- [ ] The biggest thing on the sketch is the top-ranked item
- [ ] Empty, loading, partly failed, and error are drawn, with real strings
- [ ] Content is believable, includes a worst case, and is labeled as sample data
- [ ] The same symbols are used throughout, and the frames line up
- [ ] Every requested screen is there, with the path between them

## Formal Eval

After the sketch, run the self-check, then spawn a separate eval agent in a clean context window. Hand it the sketch, the PRD or ticket it came from, this skill's `evals.md`, and `config/house-style.md`. Loop until zero FAILs, then log the run in `evals.md`.

See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/journey-map` -> when it is unclear which screens exist at all
- `/design-direction` -> when the structure is chosen and the concept or the look is still open
- `/prototype` -> when people need to click it
- `/generate-ai-prototype` -> when an outside tool will build from it
- `/prd-draft` -> when the sketch belongs in the spec
- `/create-tickets` -> when engineers need the sketch in the ticket

## When to Use

- An idea is still words, and people picture different screens
- A PRD or ticket needs a picture of the structure
- The layout is the open question, and nothing has been built

## When NOT to Use

- The structure is settled (`/prototype`), or the look is what people disagree about (`/design-direction`)

## Common Mistakes

- **Starting from a dashboard** with three number cards and a recent activity list. Nobody asked for either.
- **Every box the same size,** which hides the ranking you were meant to test.
- **Emoji as icons.** They break the alignment and mean nothing in particular. Write the label.
- **Only the full, happy version.**
