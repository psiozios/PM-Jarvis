---
name: sprint-sync
description: Weekly sprint changeover on your board. Closes out the sprint that ended, sets the next goal from standup commitments, and fixes tickets that no longer match reality. Proposes one numbered list and writes only what you approve inline. Moves a ticket to Done only on merged-PR evidence.
user-invocable: true
disable-model-invocation: false
---

Runs the weekly changeover on `{{SPRINT_BOARD}}`: close out the sprint that ended, set the next sprint's goal as one line per work stream, and fix tickets the week has overtaken. Everything goes into one numbered list, and only the numbers the user approves get written.

## Quick Start

**What to provide:** Nothing required. Both sprints are read from the board.

```
/sprint-sync     -> close out the ended sprint and set up the next one
```

**What you get:** A numbered list of proposed writes, with everything held back and why. You answer with the numbers. After the writes, you get one line per item.

## Binding Rules

- **Nothing is written before the reply, and only what the reply names.** An item the reply doesn't cover stays unwritten. Silence approves nothing.
- **Done needs ship evidence.** Every PR carrying the ticket's key is merged, and its title matches the ticket. Keys get reused, so a merged PR with the right key and an unrelated title proves nothing about this ticket. An open PR, a title that doesn't match, or no PR at all means no Done item: the ticket goes under Held with the reason. Merged code is still not proof that customers use it (`references/protocols/freshness-provenance.md` rule 5).
- **Goal lines come from the standup.** One line per work stream, each traced to a commitment somebody made there. A stream with no commitment gets no line and is listed as a gap. Never fill one from the plan, the backlog, or last sprint's goal. A date said aloud is written as an estimate (`references/protocols/freshness-provenance.md` rule 8).
- **Stale means contradicted, not old.** Fix a ticket only where a source read this run disagrees with what the ticket says.
- **New work passes the gate.** Unfinished work moving forward keeps its earlier commitment. A ticket entering a sprint for the first time goes through `references/protocols/commitment-gate.md` before it's proposed.
- **No estimates, no new tickets, no ranking.** Those belong to `/sprint-planning`, `/create-tickets`, and `/backlog-groom`.

## Context Routing

| Need | Source | Trigger |
|------|--------|---------|
| Both sprints: tickets, statuses, goals, dates | `{{SPRINT_BOARD}}` | every run, first |
| Ship evidence | The code host: every PR carrying the key, open and closed, with its title | for each unfinished ticket |
| Standup commitments | `outputs/meeting-notes/`, `context-library/meetings/`, `<CALL_TRANSCRIPT_SOURCE>`, `<CHAT_PLATFORM>` for a written standup | every run |
| Write mode | `config/write-surfaces.md`, the `<TASK_TRACKER>` row | before any write |
| Tool names and argument shapes | `references/mcp-routing.md`, Tracker Write Shapes | before the first write |
| Run file | `outputs/state/sprint-sync-run-<YYYY-MM-DD>.md` (this skill's own file) | written before the list is shown |
| What past runs learned | `skill-memory.md` | every run, before step 2 |

A source that is connected but fails is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

## Workflow

### 1. Preflight and read both sprints

Check the sources, then read the ended sprint and the next one live. With no board there is no run. With no code host, propose no Done items. With no standup source, propose no goal lines. Say which of these applied.

### 2. Close out the ended sprint

Give every unfinished ticket exactly one outcome:

- **Done**, on ship evidence
- **Next sprint**, where a standup commitment or an open PR shows the work is still moving
- **Backlog**, where neither does
- **Held**, where the evidence conflicts or is missing

Then mark each line of the ended goal as landed or not. Closing the sprint itself is its own numbered item.

### 3. Draft the next goal

List the open work streams from the board's parent items, read this run. Read each standup note whole, because a search for a stream's name misses the commitment that never says it. Write one line per stream: the outcome, who committed to it, and the link. If the next sprint already has a goal, show the old text beside the new.

### 4. Find the stale tickets

Compare the tickets in both sprints with what this run read: a status behind its PR, an owner the standup changed, an open question somebody has since answered (`.claude/skills/create-tickets/references/writeback-loop.md`). Each fix names the field, the old value, the new value, and the source.

### 5. Number, save, show

One item is one write, and the numbers run straight through every section. Save each item's exact write to the run file before showing the list, so the reply is read against the file. Re-read the listed tickets just before rendering (`references/protocols/surfacing.md` §1).

### 6. Read the reply, write, read back

| Reply | Approves |
|-------|----------|
| `all` | Every numbered item |
| `1-6, 9` | Those items only |
| `skip 4` | Everything except item 4 |
| `4 -> sprint 17` | Item 4, going to sprint 17 instead |
| `5: <text>` | Item 5, with this text used verbatim |

Parts combine: `all, 4 -> sprint 17`. Ask about a part that doesn't parse or names a number not on the list, and write the rest.

Fetch each ticket again right before its write. If it changed since the list was shown, skip it and say so. Write ticket items first, the goal next, and the sprint close last, so no open ticket is still sitting in the sprint when it closes. If an unapproved or failed item leaves one there, name it and ask before closing. Read every write back and mark it written, failed, or skipped in the run file. Then reply with one line per item: number, link, result.

## Output Template

```markdown
# Sprint changeover: <ended sprint> to <next sprint>, <DATE>

**Read:** <sources that answered>  **Unavailable:** <source: reason, or "none">
**Last goal:** <stream: landed / not landed>, ...

## Close out
1. [<KEY>](<link>) <title>: Done. <PR links>, all merged, titles match
2. [<KEY>](<link>) <title>: to <next sprint>. <who committed, or the open PR>, <link>
3. [<KEY>](<link>) <title>: to backlog. No commitment, no open PR
4. Close <ended sprint>

## Next goal
5. <Work stream>: <outcome>. <name>, <standup link>

## Stale tickets
6. [<KEY>](<link>) <field>: <old> -> <new>. <source link>

## Held (nothing to approve)
- [<KEY>](<link>): <open PR / title doesn't match / no PR>, <PR link>
- <Work stream>: no commitment in the standup. Ask <name or role>

Reply with `all`, `1-6, 9`, `skip 4`, `4 -> sprint 17`, or `5: <text>`.
```

## Output Quality Self-Check

- [ ] Read `config/house-style.md` before drafting the goal lines
- [ ] Every unfinished ticket has one outcome; none is missing from the list
- [ ] Every Done item lists all PRs carrying the key, merged, with titles compared to the ticket
- [ ] Every goal line links to a standup commitment; streams without one are listed as gaps
- [ ] Run file saved before the list was shown
- [ ] Only approved items were written, and each was read back

## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the list, the run file, this skill's `evals.md`, `config/house-style.md`, and the sources cited. Loop until zero FAILs. After the writes, score E10 and E11 against the reply and the run file, then log the run in `evals.md`. See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/sprint-planning` -> when the next sprint still needs capacity, estimates, or new work committed with the engineers
- `/refinement-prep` -> when the changeover leaves the next sprint short of ready tickets
- `/backlog-groom` -> when stale or orphaned tickets turn up outside these two sprints
- `/create-tickets` -> when a standup commitment has no ticket behind it

## When to Use

- Once a week, after the sprint has ended and the team has held the standup where people commit to the next one

## When NOT to Use

- To plan capacity or size work. Use `/sprint-planning`
- To clean the whole board. Use `/backlog-groom`

## Common Mistakes

- **Done on the key alone.** The PR is merged and carries the key, but its title is about something else. Compare titles every time.
- **A goal line nobody said.** It reads well and traces to the plan. Cut it and list the stream as a gap.
- **Reading a partial reply as a full one.** `1-6` says nothing about 7. Leave it unwritten.
