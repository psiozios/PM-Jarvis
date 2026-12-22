---
name: decision-log
description: Keep the decision log current from meeting notes and all of chat since the last run, DMs included. Logs what was decided, queues only real decisions for your review, hands promises and open follow-ups to the action sweep, and flags settled decisions that new evidence undercuts. Optional daily-routine step.
user-invocable: true
disable-model-invocation: false
---

Keeps `{{DECISION_LOG_DB}}` matching what was decided in meetings and chat. The skill reads everything since its last confirmed run, writes one row per decision, and leaves the user a review queue that holds decisions and nothing else. It also checks open rows for follow-ups owed, and settled rows for evidence that undercuts them.

## Quick Start

**What to provide:** Nothing required. The window starts at the last confirmed run.

```
/decision-log               -> since the last confirmed run
/decision-log --since 3d    -> override the window for this run only
```

**What you get:** The rows to review, then one line each for what was superseded or merged and one count for rows enriched. Writes are proposed for approval unless `config/write-surfaces.md` says otherwise.

## Binding Rules

- **Status and `Reviewed?` do different jobs.** Status says where a decision stands: Open, Decided, or Superseded. `Reviewed?` is the review queue. A run may untick it, and only the user ticks it.
- **The queue holds decisions only.** Three things untick `Reviewed?`: a new decision, a re-review flag, and an unresolved conflict. Steps 3 and 4 say which write is which, and every other write keeps the user's tick.
- **A contradiction is a new row.** The old row's fields are never rewritten to fit the new ruling. The most that changes on it is its Status, to Superseded.
- **Supersessions and duplicates are settled by rule.** The user is told about them and never asked to rule on them.
- **Fill only what a source supports.** A field with no source stays empty, Decider and Why included.
- **Fields hold the current state only.** Text a run replaces moves to a dated Record block in the row's body.
- **"It was a DM" is never a reason to hold a decision.** Log it like any other. The row carries the ruling and its link, and leaves the rest of the conversation out.

## Context Routing

| Need | Source | Trigger |
|------|--------|---------|
| Rows, their links, and the live field names | `{{DECISION_LOG_DB}}` | every run, before matching and again before each write |
| Meeting notes | `outputs/meeting-notes/`, `context-library/meetings/` | every run: each note filed or changed since the pointer, whatever date the meeting carries |
| Chat | `<CHAT_PLATFORM>`: every channel, thread, DM, and group DM the user is in | every run, with the channel list read live and never stored here |
| Who decides, and who is above them | `context-library/stakeholder-template.md` (Decision authority, Escalation path) | when a new ruling contradicts a row |
| How an accepted risk is recorded | `references/protocols/risk-section.md` | when a decision accepts a risk |
| Pointer | `outputs/state/.last-decision-log` (this skill's own file) | every run, first |
| Run file | `outputs/state/decision-log-run-<YYYY-MM-DD>.md` (this skill's own file) | before any row is written |
| Write mode | `config/write-surfaces.md` | before any row is written |
| Live source data | `references/mcp-routing.md` | when the task wants live tool data |

A source that is connected but fails is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`). A chat tool that cannot list DMs is a failed source for DMs.

## Workflow

### 1. Preflight and window

If `{{DECISION_LOG_DB}}` is unset or retired, say so and stop. Otherwise check the sources, open the run file with a stamp from `date` (a second run the same day adds to that day's file), and read the pointer. If there is none, use yesterday and today and say so. A re-run the user asks for covers the earlier run's window again (`references/protocols/routines.md` discipline #12). Read the log's live fields and map them to the row in `references/templates.md` by what they do, not by name. A field the log lacks is named in the reply and never created.

### 2. Read the notes whole and all of chat

Read each note from top to bottom, because a ruling can sit under discussion or action items as easily as under decisions. Read every channel with activity in the window, threads included. A keyword search never stands in for that read.

**DMs are read as conversations, never as search hits.** List every DM and group DM the user wrote in since the pointer, open each one, and read both sides. Go back past the start of the window until every reference resolves: "the latter" means nothing without the message it answers. Take two things from each conversation, what was decided and what was promised by whom, and give it one line in the run file. Personal conversations appear in every file as a count, with no name or subject.

### 3. Give each candidate one outcome

A row needs a source that says something was decided, or that a decision is pending. A plan nobody ruled on is not a row. Keep one ledger row per candidate, dropped ones included (`references/protocols/evidence-ledger.md`).

| The source shows | Write | `Reviewed?` |
|------------------|-------|-------------|
| A decision the log lacks | New row | Unticked |
| A ruling on an Open row | Same row, Status to Decided | Unticked, since the ruling is new |
| More detail on a logged decision | Enrich the row | Kept |
| One decision logged twice | Merge into the older row and archive the other, never delete it | Kept |
| A contradiction, from the old row's decider or someone above them | New row, and the old row's Status to Superseded | New row unticked, old row kept |
| A contradiction from anyone else, or from someone whose standing the profiles don't settle | New row with `Conflicts with` set, old row untouched | Unticked |

Detail that changes what was decided, or who decided it, is a contradiction and never an enrichment. Order rulings by when they were made, not by when the run read them. An accepted risk is a decision: log who accepted it and why, link its risk row, and propose that row where it is missing, in the format `references/protocols/risk-section.md` sets.

### 4. Check the rows already there

**Open rows.** Look for what has happened since. A ruling goes through step 3. A follow-up someone owes goes in the run file's hand-off.

**Decided rows.** Flag a row for re-review when new evidence undercuts the reason it gives, or its `Revisit if` condition is met. Age alone is neither. A flag fills Re-review with the reason and link, unticks `Reviewed?`, and leaves Status at Decided. The budget is ten searches a run: rows with a `Revisit if` first, then on from where the last run file stopped. Report how many rows were not reached.

### 5. Write the run file, then the rows

Finish the run file before the first row is written. Read the log's mode in `config/write-surfaces.md`. With no standing approval, show the planned writes as a numbered table and wait. Approving that table lets the rows in and does not tick `Reviewed?`. For each write, fetch the row live, write it, read it back, and mark it confirmed or failed.

### 6. Hand off, then advance the pointer

Promises and follow-ups go to `/action-sweep` through the run file. This skill creates no tasks. That sweep re-checks messages just before it goes out, and a ruling it finds comes back through step 3. On a run with no sweep after it, make that re-check here before replying.

Once every write is confirmed or declined, set the pointer to this run's opening stamp, so a message that landed mid-run falls in the next window. One failed or unanswered write holds the pointer.

## Output Template

The row's fields and the run file's layout are in `references/templates.md`: read it at step 1, before the first write to either. The reply shows this run's changes only:

```markdown
**Swept:** <sources that answered>  **Unavailable:** <source, reason; "none">
**To review (<N>)**
1. [<decision>](<row link>), <decider>, <new / re-review: why / conflicts with [<row>](<link>)>, [source](<deep link>)
**Superseded:** [<old row>](<link>) by [<new row>](<link>)  **Merged:** [<row>](<link>)
**Enriched:** <N> rows  **Handed to the sweep:** <N>  **Settled rows not reached:** <N>
**Not logged (<N>):** <candidate>, <why it is not a decision>, [source](<deep link>)
```

## Output Quality Self-Check

- [ ] Every DM and group DM the user wrote in was opened and read both sides, with one run-file line each
- [ ] Only new decisions, re-review flags, and unresolved conflicts were unticked, and nothing was ticked
- [ ] No old row was rewritten to fit a new ruling, and replaced text sits in a dated Record block
- [ ] No question asks the user to settle a supersession or a duplicate
- [ ] Every filled field traces to its source, and the pointer moved only after every write was read back

## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the reply, the run file, the rows written, this skill's `evals.md`, `config/house-style.md`, and the sources cited. Loop until zero FAILs, then log the run in `evals.md`. See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/action-sweep` -> when the run file holds promises or follow-ups on open rows
- `/decision-doc` -> when an Open row needs options and a recommendation before anyone can rule on it
- `/team-digest` -> when the run logged decisions the team channel should hear about
- `/meeting-notes` -> when a meeting in the window has no note to read

## When to Use

- Daily, as the optional step before the action sweep in the daily routine, or on demand after a heavy decision day

## When NOT to Use

- To make or argue for a decision. Use `/decision-doc`
- To pull action items. Use `/action-sweep`, which reads this skill's hand-off

## Common Mistakes

- **Reopening through Status.** A settled row set back to Open to get attention reads as undecided. Untick `Reviewed?` and leave Status alone.
- **Unticking on every write.** Enriched rows bury the few real decisions the user has to read.
- **Reading a few familiar channels.** The ruling is as likely to sit in a DM or a thread nobody listed.

## Reference

- `.claude/skills/decision-log/references/templates.md`: the row's fields and the run file. Read at step 1 of every run.
