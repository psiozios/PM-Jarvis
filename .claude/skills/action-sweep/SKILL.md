---
name: action-sweep
description: Sweep every connected source for the user's open action items since the last sweep, reconcile against the task tracker, and either execute internal-tool items end-to-end or propose the rest.
user-invocable: true
disable-model-invocation: false
---

## Quick Start

**What to provide:** Nothing required — it sweeps since the last run by default.

```
/action-sweep               → sweep since the last run, reconcile against the task tracker
/action-sweep --since 3d    → override the window
```

**What you get:** A numbered table of proposed new tasks and verified-done items. On approval, new tasks are created and done items are marked done in the task tracker end-to-end; anything outward-to-others stays a draft you send yourself.

**Time:** A few minutes, most of it reading sources in parallel.

## Binding Rules

Defers to `config/house-style.md` for voice and word choice. This skill carries no house voice rules of its own.

## Context Routing

| Source | Location | What to Extract |
|--------|----------|------------------|
| Meeting notes | `outputs/meeting-notes/`, `context-library/meetings/` | Action items assigned to the user since last sweep |
| Chat platform | `<CHAT_PLATFORM>` | Both directions: asks directed at the user, and commitments the user made |
| Email | `<EMAIL_SOURCE>` | Threads where the user owes a reply or a deliverable |
| Calendar | `<CALENDAR>` | Meetings that likely produced commitments (cross-check against notes), re-listed before the sweep so late-ending ones get filed (step 2) |
| Decision log hand-off | `outputs/state/decision-log-run-<YYYY-MM-DD>.md`, each one written since the last sweep (`/decision-log`) | Promises made in DMs, and follow-ups owed on open decisions |
| Issue tracker | `<TASK_TRACKER>` | Current open tasks, for dedupe and mark-done matching |
| Call-transcript source | `<CALL_TRANSCRIPT_SOURCE>` | Action items surfaced in calls not yet in meeting notes |
| Sweep state | `outputs/state/.last-sweep` (this skill's own file) | Window start for "since last sweep" |
| Carried-item counter | `outputs/state/carried-action-sweep.json` | How many consecutive runs each item has been carried, for the third-run park-or-drop (`references/protocols/evidence-ledger.md`). The user's rulings sit beside it in `outputs/state/rulings-action-sweep.md` |

For live tool data (task tracker, chat platform, issue tracker, metrics source), route through `references/mcp-routing.md` — read it when the task wants data no local file holds. All sources degrade to the files above when a tool is not connected. A source that is connected but fails — an expired credential, a revoked scope, an OAuth refresh with no browser — is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

## Workflow

### 1. Determine the window

Read `outputs/state/.last-sweep`. If present, sweep from that timestamp to now. If absent (first run, or first run of the day with no prior timestamp), fall back to yesterday + today so nothing from an unswept prior day is silently missed. The window narrows discovery only: every carried item is re-read every run, whatever the window says (`references/protocols/surfacing.md` §1).

### 2. Preflight, re-list the calendar, then sweep every source that answered, both directions

Check the sources before reading them (`references/protocols/source-preflight.md`). Keep the two lists the coverage line needs: what answered, and what came back `bad` or `missing` with its reason. **Re-list the calendar before anything else is swept.** Check each meeting that ended since the window opened against the notes on file. Match on end time: a call that ran past the last filing is the one with no note. File it now per `/meeting-notes`, and if its transcript has not landed, work from the secondary notes tool and say so (`references/mcp-routing.md`, Source Hierarchy per Domain). A meeting still running, or ended with nothing to file from, goes in the heads-up line and is carried until its note is filed.

Then pull candidate action items from every source that answered. For the chat platform and email specifically, sweep **both directions**: things asked of the user, and things the user committed to doing. Read every candidate thread to resolution — a search hit is a pointer, not an answer (see `references/protocols/skill-patterns.md` discipline #1). DMs and group DMs the user wrote in are opened and read both sides, by the method in `.claude/skills/decision-log/SKILL.md` step 2. Where that skill has already run in this window, take its hand-off for the conversations it read and open only what came after. A handed-off item is a candidate like any other: its own ledger row, its own checks.

### 3. Apply exclusions, on the record

Open the log and the ledger now, before any candidate is dropped — one appended line per lookup as it returns, one ledger row per candidate carrying its own targeted lookup, verbatim evidence, and verdict (`references/protocols/evidence-ledger.md`). FYI-only mentions, items explicitly delegated away, items closed out in the same thread, and items the user has ruled out in `outputs/state/rulings-action-sweep.md` (`references/protocols/surfacing.md` §6) are `KILL` rows **with the evidence that killed them**. Anything you believe is excluded but cannot show is `UNPROVEN`, and an unproven kill is not a kill — it ships as a one-line question, since the run cannot show the item is live either.

### 4. Verify live state

For each remaining candidate, check whether it's already been handled since it arose — cross-reference the task tracker (filtered on updated or resolved date, never created), later messages in the same thread, and calendar follow-ups. An item resolved after the fact is marked **verified-done**, not surfaced as still-open (see `skill-patterns.md` discipline #2 — verify before surfacing). An item with only chat silence behind it is checked for where it was settled (`references/protocols/evidence-ledger.md` §4): a meeting with that person on that topic that day, the same office, or a concession in the thread makes it `UNPROVEN`, a "still open?" question rather than a proposed task.

### 5. Dedupe against the task tracker

Fuzzy-match each remaining candidate against currently open tasks in `<TASK_TRACKER>` by title/description similarity. A near-match is treated as the same item, not a duplicate proposal. Fuzzy-matching is a pointer, not a verdict: record the matched task in the ledger row as the evidence, and where the match is only plausible, the row is `UNPROVEN` rather than `KILL`.

**Query the tracker one noun at a time.** This is where the false zeros bite: a tracker that ANDs every term turns a multi-word query into zero hits with no error, and a run then proposes an item already sitting open on the board. Send the candidate's most distinctive noun alone, punctuation variants as separate queries, and **treat any zero-hit query containing a space as suspect until it has been re-run one term at a time** (`references/protocols/evidence-ledger.md`). Check this tracker's verified dialect in `references/mcp-routing.md` rather than assuming a boolean works.

### 6. Deliver the questions, then the reconciliation table

Send the questions the moment they exist, each one past the three tests in `references/protocols/surfacing.md` §4 — they are what the user, and only the user, can answer, and they should not wait on the verification still running (`references/protocols/skill-patterns.md` discipline #10). Then show proposed new tasks and verified-done items as one numbered table (see Output Template), after the render-time re-read and cross-check in `references/protocols/surfacing.md` §1, with a deep link on every row (§2). Just before the table goes out, re-check chat for messages that landed since step 2, DMs included, and run any new ask or promise through steps 3 to 5. A ruling that turns up goes to `/decision-log` where that skill is in the chain. Nothing is written until that table is approved.

### 7. Execute on approval

- **New tasks:** create in `<TASK_TRACKER>`.
- **Verified-done:** mark done in `<TASK_TRACKER>`.
- **Fully internal-tool-doable items** (the fix is entirely within a tool the user has authorized end-to-end use of): carry out the action, then mark done.
- **Outward-to-others** (a message, an email, a ticket reply, an invite): produce a draft only. Never send automatically.

### 8. Stamp

After the reconciliation is applied (or explicitly declined), write `outputs/state/.last-sweep` with `date` in the writing command, never a typed time — not before, so a partial or aborted run retries the same window next time.

## Output Template

```markdown
# Action Sweep — <DATE> (since <WINDOW START>)

**Swept:** <the sources that answered>
**Unavailable:** <source — state, reason, and what repairs it; "none" when every source answered>
**Heads-up:** <a meeting still running, or ended with no note yet: its commitments are not in this sweep; omit when none>

## Questions (shipped first — each is one line, and the run is blocked on nothing else)
- <the `UNPROVEN` item, as a question only the user can answer; "Still open? <item> — <signal>" where a settlement signal made it unproven> — [<source>](<deep link>)

## Proposed New Tasks
| # | Item | Source | Checked | Proposed Task |
|---|---|---|---|---|
| 1 | <what's owed> | [<meeting notes / chat / email / call>](<deep link>) | <cross-ref confirming it's still open> | <task title> |

## Verified-Done (no longer open)
| # | Item | Source | Resolved Via |
|---|---|---|---|
| 1 | <item> | [<original source>](<deep link>) | <where the resolution was found> |

## Drafts (outward-to-others — review before sending)
- <draft 1, ready to copy/send manually or via confirm> — replying to [<source>](<deep link>)
```

## Runs as a Routine

This is a strong candidate for a scheduled routine — see `references/protocols/routines.md` and `setup/routine-setup.md`. `routines/example-daily-digest/SKILL.md` chains this skill after `meeting-prep`.

## Output Quality Self-Check

- [ ] Window correctly resolved from `outputs/state/.last-sweep`, with the first-run-of-day fallback applied when relevant, and the calendar re-listed before the sweep
- [ ] Coverage line present, naming what was swept and what was unavailable with its reason — it ships even when nothing failed, and both directions were swept on chat and email, with DMs read both sides and messages re-checked just before the table went out
- [ ] Every verified-done item cites where the resolution was found
- [ ] Lookup log appended as each lookup returned, and every evidence cell joined back to a query in it
- [ ] Dedupe checked against currently open tracker items before proposing anything new, one noun per query, with every spaced zero re-run term by term
- [ ] Questions shipped ahead of the table, and no item appears in two sections
- [ ] Nothing was created or marked done without the reconciliation table being approved first
- [ ] Outward-to-others items are drafts, not sent messages
- [ ] `outputs/state/.last-sweep` only advanced after the run completed or was explicitly declined

## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the output (or its absolute path), this skill's `evals.md`, `config/house-style.md`, and the sources the output cites — E7 cannot be scored without them, and scoring it from plausibility is a vacuous PASS. It returns a PASS / PARTIAL / FAIL / N-A table with remediation for every FAIL. Loop until zero FAILs, then log the run in the Eval Results Log in `evals.md`. See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/loose-threads` -> when a swept item is a stalled conversation rather than an action; dedupe against its output before flagging either
- `/create-tickets` -> when a swept item needs to become a tracked ticket rather than a reply
- `/meeting-notes` -> when the sweep surfaces meeting commitments that were never written up
- `/decision-log` -> when the messages read for the sweep hold a ruling the decision log does not carry
- `/daily-plan` -> when the surviving items need sequencing into today

## When to Use

- Daily or every few days, to catch action items scattered across sources before they slip

## When NOT to Use

- For a one-off "what did I commit to in this meeting" — use `meeting-notes` directly, it's cheaper for a single meeting

## Common Mistakes

- Sweeping only inbound asks and missing the user's own outbound commitments, or reading a DM hit without the message it answers
- Claiming "every source" when one was dead, or killing a candidate on the silence of a source that never answered
- Surfacing an item as open when it was already resolved elsewhere
- Creating tasks or marking items done before the reconciliation table was approved
- Sending an outward message automatically instead of drafting it
