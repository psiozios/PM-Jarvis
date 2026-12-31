---
name: design-practice
description: Trains the user's eye for UI in 15 to 30 minutes - they look and commit to an answer first, then see it measured. Six short exercises and a log of what they keep missing. Use for design practice, never for reviewing work that ships.
user-invocable: true
disable-model-invocation: false
---

Practice for the user's own judgment. They look first, commit to an answer, and only then see yours. A script can measure a screen. Choosing well between two good ones takes a trained eye, and that comes from repetition.

## Quick Start

**What to provide:** nothing, or a screen you want to study.

```
/design-practice                     picks the exercise done least
/design-practice look [screen]       five seconds, then say what you saw
/design-practice measure [screen]    guess six values, then see them measured
/design-practice rebuild [screen]    copy one screen by hand, compare by script
/design-practice write [screen]      one finding, tested on someone who can't see the screen
/design-practice argue <screen>      three versions, and the case for the one you like least
/design-practice fix                 find and fix one small thing in a product of yours
```

**What you get:** one exercise, one screen, a straight answer on what you caught and missed, and one line in your log.

## Binding Rules

- **They answer first.** Giving the answer early ends the exercise.
- **Public screens or their own products only,** never a page showing customer data.
- **Say how long it takes before they start:** 15 minutes, or 30 for `rebuild`, `argue`, and `fix`.
- **Values shown as the answer are measured,** never estimated from a picture.
- **A rebuild is for learning** and stays out of their work.

## Context Routing

| Source | Where | What to extract |
|--------|-------|-----------------|
| Past sessions | `outputs/design-practice/log.md` | Which exercises, and which checks they miss most |
| Screens to study | `.claude/skills/design-practice/references/screens.md` | Kinds of screens, and what each one teaches |
| Their own products | Whatever they name | Real screens with real tradeoffs |
| The rules | `config/design-standard.md` | The ten checks and their values |

No live tool data needed beyond the page being studied.

## Workflow

1. **Pick the exercise** from the log: the one done least, on the check they miss most. First time, `look`.
2. **Pick the screen.** One they name, one of their products, or the next kind in `references/screens.md`. Take the picture yourself, or ask for one if the screen sits behind their account. Crop out anything that gives the answer away. Write down your own answer before they start, so theirs cannot change it.
3. **Run the exercise** below, one question at a time.
4. **Compare.** Say what they caught, what they missed, and what that costs the person using the screen. If the screen is good, say so and ask what they would protect.
5. **End on one thing to watch for** until the next session, in any app they open.
6. **Log it,** one line. No report.

### Look

Send the picture, ask for five seconds, then have them close it. What did you see first, second, third? What is this screen for? What would you press? Then show the blurred picture (`.claude/skills/design-audit/scripts/measure.mjs --squint`) next to their answer. Where the two disagree, the screen is loud in the wrong place.

### Measure

Pick six things: a title size, the body size, a gap inside a group, a gap between groups, the contrast of the secondary text, a control height. They guess all six. Then run `measure.mjs`, or `ui-metrics.js` in the browser tool, and show both columns. Within one step of the scale counts as right. Ask which value they would not have picked themselves. That one is the lesson.

### Rebuild

They rebuild the screen in half an hour, in code or a design tool, making every decision by hand. Run `measure.mjs` on the original and on the copy, then `--diff`: sizes, weights, text colors, spacing values, and edges come out side by side. Three differences are enough to talk about. For each, ask what the original gained by doing it that way.

### Write

They write one finding with the four parts the standard asks for: the place, a measurement or quote, what it costs the person, and the change in values. Then a clean agent gets the finding without the screen and says what it would change. If its answer is not what they meant, the finding was not exact enough. Rewrite it together, then add one problem they did not see.

### Argue

Agree on one axis, such as who decides, when it appears, or how much is automatic. Make three versions of the same screen with the same content. They name the one they like least and argue for it as well as they can, tied to the job and to a check. Then test the argument. If it wins, that is worth knowing. If it loses, they can now say why, and not only that they prefer the other one.

### Fix

Half an hour, once a week. They open a product they own and find one small thing that is wrong: a label, a misaligned edge, an error with no way out, a jump while loading. If it is theirs to change, it gets fixed that day. Otherwise it becomes one ticket.

## Output Template

One line at the top of `outputs/design-practice/log.md`. Create the file with this header on the first session:

```markdown
# Design practice log

| Date | Exercise | Check | Screen | Caught | Missed | Watch for |
|---|---|---|---|---|---|---|
```

Screens worth keeping go in `outputs/design-practice/references.md`: the link, the one move with its value, and where they might use it. Before a new design starts, look there first.

## Output Quality Self-Check

- [ ] They committed to an answer before seeing yours
- [ ] Measured values were really measured
- [ ] Every loose answer got a sharper version and a reason
- [ ] It ended on one thing to watch for
- [ ] The log has a new line

## Formal Eval

An exercise is a conversation, so run the self-check only. When one produces a file the user will keep or share, such as the versions from `argue`, spawn a separate eval agent in a clean context window with that file, this skill's `evals.md`, and `config/house-style.md`.

See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/design-audit` -> when an exercise turned up something real in a product of theirs
- `/ui-upgrade` -> when the flaw from `fix` is worth more than half an hour
- `/design-direction` -> when a version from `argue` is good enough to pursue
- `/interview-prep` -> when they are practicing for a product sense round

## When to Use

- A spare quarter hour, or a weekly slot
- Before a design review, as a warm-up on a similar screen

## When NOT to Use

- The screen is real work that has to ship (`/design-audit`, `/ui-upgrade`)

## Common Mistakes

- **Praise for a loose answer.** Kind and exact beats kind.
- **Trivia.** The question is always what a choice does for the person using it.
- **The hidden audit.** Fifteen findings is a report, not practice.
- **Only beautiful screens.** Ordinary ones teach more about tradeoffs.
