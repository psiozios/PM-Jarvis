---
name: design-audit
description: Audits any UI. Measures the live page, scores ten design checks out of 20, and names the three fixes that matter most, with values and a prompt that applies them. Use on a URL, screenshot, prototype, or competitor, and on any screen you just built. Read-only.
user-invocable: true
disable-model-invocation: false
---

Judges a screen that exists and says exactly what to change. A script measures what can be measured and your eyes do the rest, both against `config/design-standard.md`. It never edits the product.

## Quick Start

**What to provide:** a URL, a local page, a file, or a screenshot.

```
/design-audit <url | file | screenshot>     full audit, saved
/design-audit --quick <target>              verdict and top three fixes, in chat
/design-audit --competitor <name>           full audit plus what it means for us
/design-audit --benchmark <ours> <theirs>   the same task on both, side by side
/design-audit --change <branch or diff>     only what a change introduced
```

**What you get:** a verdict, a score out of 20 with its evidence, the three fixes that matter most with values from and to, and a prompt someone can paste to apply them.

## Binding Rules

- **Never press a live control to see what happens.** No Approve, Send, Retry, Submit, or Delete outside a local or test build. No opening links in bulk while signed in.
- **Stress data goes into local or test pages only.**
- **Every number is measured.** Never claim a business result, a conversion effect, or a user reaction nobody observed.
- **No score without its coverage.** Contrast, targets, motion, and keyboard are "not scored" from a screenshot.
- **The product's own system beats the standard's starting values.** A 15px body token is a decision. A contrast failure is a finding whoever decided it.
- **Settled rulings are not findings.** If you disagree with one, say so in one line under Coverage.
- **Fixes stay inside the components.** One that would swap a component type, drop information, or truncate it is written as layout options (`.claude/skills/prototype/SKILL.md`, Binding Rules).
- **Pictures that show customer data stay in a temporary folder,** never in `outputs/`.

## Context Routing

| Source | Where | What to extract |
|--------|-------|-----------------|
| The screen | The running page first, a screenshot second, the code last | What a person sees |
| Brief or PRD | `outputs/prototypes/`, `outputs/prds/`, `context-library/prds/` | The job, the primary action, promised states |
| The product's system | The front-end code at the paths in `context-library/design-system.md`, then its `DESIGN.md`. For marketing pages, the connected brand system (`references/protocols/register.md`) | The values in force |
| Settled rulings | The project's own notes and `memory/` | What is decided and not up for review |
| People using it | `context-library/research/`, or a live source through `references/mcp-routing.md` | Real complaints about this screen |

All sources degrade to the local files when a tool is not connected. One that is connected but fails is reported by name with its reason (`references/protocols/source-preflight.md`).

## Workflow

1. **Scope it.** One screen or one flow. Write the job in one line and name the one primary action. If no brief says, label it "my read".
2. **Capture.** Run `scripts/measure.mjs` with `--squint --focus --zoom --quiet`. It saves the pictures, and puts the numbers in a text file beside them. The ways to measure, and what to do with only a screenshot, are in `scripts/README.md`. With the source at hand, run `scripts/scan-code.mjs <src>` too: it finds faults no picture shows.
3. **Look before you read the numbers.** Open the blurred picture, then the real one. Write down the first, second, and third thing you see, and what you would do next. Only then read the file.
4. **Score the ten checks,** 0 to 2, each with its evidence. The script's `MARKS` are ceilings: take the lowest across the widths, and let your eyes lower it, never raise it.
5. **Check the floor** item by item: pass, fail, or not tested.
6. **Open the states.** Walk the main task with the four questions in `references/design/critique.md`. Force every line of `references/design/state-checklist.md` for this kind of screen (`--fake` answers in place of the server), and mark it shown, missing, cannot happen, or not reached.
7. **Write findings** by the rules in `critique.md`. Try to disprove each one. One cause is one finding. At most 15, ranked by what they cost the person.
8. **Get a second reader** on a full audit. A clean agent (`sub-agents/designer-reviewer.md`) gets the pictures (every width, the blurred one, each state you forced), the job line, and the standard, and never your notes or scores. Check each thing it reports against the screen yourself before you use it.
9. **Write the fixes as a prompt** that works without the report in hand.
10. **Deliver.** In chat: the verdict, the score with what was not scored, and the top three. Link the file for the rest.

Open the catalog a finding touches before you give a value. The list is at the end of the standard.

## Output Template

Copy `.claude/skills/design-audit/references/report-template.md`. It also holds the extra sections for `--competitor` and `--benchmark`. Save to `outputs/prototypes/<screen>-design-audit-<YYYY-MM-DD>.md`.

`--quick` runs steps 1 to 5 at 1440 and 390px and forces one refused and one empty answer. No second reader, no file. It stays in chat, in this shape:

```
[Verdict in one sentence.] [n]/20, [k] not scored.
1. [Check or floor item]: [what you see, measured]. [Cost]. Change [value] to [value].
2.
3.
Keep: [one thing that works]
```

`--change` reads the removed lines too, reports only what the change touched, marks each finding introduced, regression, or already there, and ends on Block or Approve.

## Output Quality Self-Check

- [ ] The verdict names the job and the one thing to fix first
- [ ] All ten checks scored or marked not scored, and the total adds up
- [ ] Each top fix has a place, a measurement, a cost, and a from-to value
- [ ] Every floor item reads pass, fail, or not tested
- [ ] Missing states are listed by region
- [ ] The prompt works for someone who has not seen the report
- [ ] Coverage says what nobody looked at

## Formal Eval

After a full audit, run the self-check, then spawn a separate eval agent in a clean context window. Hand it the report, its pictures and measurements, the source if you had it, this skill's `evals.md`, `config/house-style.md`, and `config/design-standard.md`. Loop until zero FAILs, then log the run in `evals.md`. `--quick` runs the self-check only.

See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/ui-upgrade` -> when the findings should be fixed in the product, not only listed
- `/design-direction` -> when the concept is wrong, so polishing it will not help
- `/prototype-feedback` -> when several prototypes need comparing, or people have reacted to one
- `/create-tickets` -> when someone else will build the fixes
- `/competitor-analysis` -> when a `--competitor` run needs strategy behind it
- `/design-practice` -> when the user wants to train their own eye for this

## When to Use

- "Does this look right?", "what is wrong with this screen?", or a screen about to be shown to someone
- Before a redesign, to agree on what is wrong, or to learn from a competitor's screen with evidence

## When NOT to Use

- Nothing exists yet (`/design-direction`), or the code itself is the question (`/code-review`)

## Common Mistakes

- **Code before screen.** Reading the code first, then reporting what the code meant to do.
- **Clean run, clean design.** The script cannot tell whether the screen answers the question.
- **Forty symptoms, one cause.** Listing every place a bad token shows up.
- **Adjectives.** "More modern" cannot be applied or checked.
- **Raising your own score.** Someone else scores the version you fixed.
