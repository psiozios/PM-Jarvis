---
name: ui-upgrade
description: Improves an existing UI end to end - audits it, plans fixes from the token up, builds them on a branch, and proves by measurement that it got better and lost nothing. Use for "make this UI better", a redesign, or a polish pass on a real codebase. Never pushes.
user-invocable: true
disable-model-invocation: false
---

Takes a working product from its current state to a better one without breaking or losing anything. It works on its own branch, never pushes, and ends with a before and after the user can judge in a minute.

## Quick Start

**What to provide:** a repo or a URL with its repo, and which screen hurts if the user knows.

```
/ui-upgrade <repo or URL> [screen]       audit, plan, build, verify, show
/ui-upgrade --plan <target>              stops after the plan, changes nothing
/ui-upgrade --floor <target>             only contrast, keyboard, names, targets, and overflow
/ui-upgrade --states <target>            only the missing empty, loading, partial, and error states
```

**What you get:** a branch with the new version, side-by-side pictures, a measured table, every removal named, and the open questions with a picture of each option.

## Binding Rules

- **Nothing disappears quietly.** The inventory check runs every time, and each removal is named.
- **Solve it inside the component that is there.** What an edit may change is settled in `.claude/skills/prototype/SKILL.md`, Binding Rules.
- **No new dependency, font, or library** without a yes.
- **Never test on the live app.** No clicking Approve, Send, Retry, or Delete to see what happens.
- **If a check fails, say so** with its output. A skipped check is listed as skipped.
- **Never commit to the main branch, push, or deploy** unless the user asks.

## Context Routing

| Source | Where | What to extract |
|--------|-------|-----------------|
| House rules | The repo's `CLAUDE.md`, `DESIGN.md`, tokens, and global styles | What may be used, what is banned |
| The user's rulings | `memory/`, and past audits in `outputs/prototypes/` | Decisions that are closed |
| The screen's own history | `git log -p -- <its files>` | A label, divider, color, or number someone took out. That is a decision, never a gap to fill |
| The running product | A dev server with invented data, never the live app for testing changes | What people see today |
| The people using it | `context-library/research/`, or a live source through `references/mcp-routing.md` | Which screen hurts, in their words |

All sources degrade to the local files when a tool is not connected. One that is connected but fails is reported by name with its reason (`references/protocols/source-preflight.md`).

## Workflow

Read `config/design-standard.md` first, then the repo's own rules. Where they differ, the repo wins on everything except the floor.

1. **Set up.** Work on a new branch, in its own worktree if anyone else is using the checkout. Run the app with invented data. If it needs a sign-in, find or build a local test page with fake responses. Check that the build and the tests pass before you touch anything, so you know what you broke.
2. **Record the before,** by the first half of `.claude/skills/ui-upgrade/references/verify.md`: pictures, measurements, the main tasks as replayable flows, and a list of what a picture cannot show.
3. **Audit** with `/design-audit`, one screen at a time. Write down which question the screen answers and what should be loudest: both go into the report's first table. **Save that and the findings in a file before you change any code.** Told only to write them down, agents build first.
4. **Plan from the root.** Group findings by cause and fix each at the highest level that holds it: token, then shared component, then the screen. One token change can clear thirty findings.
5. **Split the plan in two.**
   - **Go:** values, spacing, contrast, focus, missing states, copy that is wrong, anything that keeps every component and every fact.
   - **Ask:** removing information, swapping a component type, moving navigation, changing what an action does, changing what people know the product by (its brand color, its logo, its top bar), a new dependency. Show the user a picture of each option, on a desktop and on a phone. Carry on with the rest while you wait.
6. **Build in this order,** and look after each: the floor, then the ten checks from the top down, focus first and motion last. Small steps, one cause at a time. **Run the flows after each pass,** not only at the end.
7. **Verify** by the second half of `verify.md`, all of it, and report what you ran.
8. **Get a second reader.** A clean agent with `sub-agents/designer-reviewer.md`, the before and after pictures labeled A and B by the toss of a coin, and the brief. Do not say which is new, and keep its score per check for both. Response, states, and motion do not show in a picture: score those from your own runs, and give it the target list for Controls, since a picture does not show a hit area. If it prefers the old one anywhere, find out why before you go on. Check each finding against the code and the history, fix what is real, then ask the same reader for one confirming look. Three looks is the most: after that you are polishing for the score.
9. **Show the user** the report below.
10. **Keep what was learned.** A correction that came up twice goes into that product's `DESIGN.md` (`templates/design-md-template.md`), proposed as an exact line.

## Output Template

Copy `.claude/skills/ui-upgrade/references/report-template.md`. Save to `outputs/prototypes/<product>-ui-upgrade-<YYYY-MM-DD>.md`, with its pictures in a folder of the same name. Pictures come from invented data only.

## Output Quality Self-Check

- [ ] Before and after are the same screen, size, and data
- [ ] The inventory diff is explained line by line, from the final build
- [ ] Every "was" and "now" points to a run, a file, or a picture
- [ ] The type check, build, tests, and flows ran after the last change, with results stated
- [ ] No contrast, name, target, or overflow failure is left without a reason
- [ ] Someone other than the maker scored the after
- [ ] Contested changes were asked about, never slipped in
- [ ] "Not checked" is honest

## Formal Eval

After the report, run the self-check, then spawn a separate eval agent in a clean context window. Hand it the report, the saved runs and pictures, this skill's `evals.md`, `config/house-style.md`, and `config/design-standard.md`. Loop until zero FAILs, then log the run in `evals.md`.

See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/design-audit` -> at step 3, and again after the build by someone who did not make it
- `/design-direction` -> when the audit says the concept is wrong
- `/prototype --compare` -> when the user has to choose between layouts before anything is built
- `/create-tickets` -> when engineers own the repo, so the plan becomes tickets
- `/slack-message` -> when the people who use the screen should hear about the change

## When to Use

- "This UI needs work", "make it look better", "clean this up", on something that already runs
- A batch of audit findings needs building, or one or two screens need work before a demo

## When NOT to Use

- Nothing exists yet (`/design-direction`, then `/prototype`), or only a verdict is wanted (`/design-audit`)
- The project's agent cannot read this workspace. Paste `templates/ui-upgrade-prompt-template.md` there: it needs nothing from here

## Common Mistakes

- **Color first** while the layout problem is still there.
- **Thirty screens, one token.** Fixing the symptom everywhere and the cause nowhere.
- **Matching the standard** and losing what people liked about the product.
- **Different is not better.** Compare the numbers and the task, and state what got worse.
- **The feature nobody reopened.** An accessibility repair that breaks what it repaired.
- **The bulk edit nobody read.** A script that changes fifty style rules also hits focus rings and tooltips.
- **Help text cut as clutter.** If it told people what to pick, make it shorter and keep it.
