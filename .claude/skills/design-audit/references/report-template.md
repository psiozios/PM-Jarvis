# Report Template

Copy the body below. Cut a section only when the mode says so, and never cut Coverage.

````markdown
# Design audit: [screen]

**Date:** [YYYY-MM-DD]
**Target:** [URL or file, widths, theme, which data]
**Mode:** [Operate / Read / Persuade]
**Job:** [who arrives, what they came to do, what done looks like] ([from the brief / my read])

## Verdict

[One sentence a senior designer would say, and the one thing to fix first.]

**[n] out of 20.** Floor: [clean / broken on ___]. [k] checks not scored, because [reason].

[The screenshot, then the blurred one]

## Top three fixes

1. **[Check or floor item]. [What you see, with its measurement.]** [What it costs the person.] Change: [where, from what value to what value].
2.
3.

## Scores

| Check | Score | Evidence |
|---|---|---|
| 1. Focus | [0 / 1 / 2 / not scored] | [measurement, quote, or what the blur showed] |

[All ten, in the standard's order]

## Floor

| Item | Result | Evidence |
|---|---|---|
| Reachable | [pass / fail / not tested] | |
| Readable | | |
| Never one signal | | |
| Recoverable | | |
| True | | |
| Whole | | |

## States

| Region | State | Mark | What it shows |
|---|---|---|---|
| [region] | [a line of `references/design/state-checklist.md`] | [missing / not reached] | [its exact words, or the picture] |

Shown and fine: [the rest, in one line]. Cannot happen here: [in one line, with the reason].

## Every finding

| # | Severity | Where | What you see | What it costs | Change | Certainty | One place or everywhere |
|---|---|---|---|---|---|---|---|
| 1 | High | | | | | [measured / seen / needs a person] | |

## What works

- [Two to four things to protect in the next version, and why each one works]

## Paste-ready prompt

```text
[The top three fixes and any floor failures, written so someone without this report can apply them.
Name files or components, exact values, what must not change, and how to check the result.]
```

## Ask the designer

- [One or two real questions, only where a designer's judgment decides it]

## Coverage

- **Reviewed:** [widths, states, flows]
- **Not reviewed:** [and why]
- **Not measured:** [from the script's last line]
````

## Added for `--competitor`

```markdown
## What it means for us

- **They do this better:** [check, evidence]
- **We do this better:** [check, evidence]
- **Worth taking:** [one pattern, with its values, and which of our screens it fits]
- **Open ground:** [something neither product does, tied to a customer problem with its source]
```

## Added for `--benchmark`

Same task on both sides, never two different tasks. Rate each step: 1 easy, 2 takes effort, 3 some people would fail or leave.

```markdown
## The same task, side by side

| Step | Ours | Theirs | What makes the difference |
|---|---|---|---|
| [step] | [1 to 3] | [1 to 3] | |
| **Total, clicks, time** | | | |

| Check | Ours | Theirs |
|---|---|---|
| [all ten] | [0 to 2] | [0 to 2] |
```
