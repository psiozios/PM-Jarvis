---
name: backlog-groom
description: Whole-board hygiene pass over the issue tracker. Triages stale, duplicate, ready-to-close, mis-prioritized, wrong-sprint, orphan, and thin items with hard false-positive discipline. Output is a UI-action checklist the user applies by hand. Read-only, except an opt-in setting (off by default) that keeps the board in score order.
user-invocable: true
disable-model-invocation: false
---

## Quick Start

**What to provide:** Nothing required.

```
/backlog-groom               → whole-board hygiene pass
```

**What you get:** A checklist grouped by the click you'll make in the tracker UI — Close, Reorder, Re-allocate, Tag, Description-fix — with drafted replacement text inline. This skill never touches the board itself, unless you turn on the rank setting (Binding Rules).

**Time:** A few minutes for a full board sweep.

---

## Binding Rules

Defers to `config/house-style.md` for voice and word choice. This skill carries no house voice rules of its own.

**Rank is the only standing write, and it ships off.** The board is shared, so this skill reorders it only when the user has set the rank-order row for `{{SPRINT_BOARD}}` in `config/write-surfaces.md` to `draft-in-place`. A row set to `propose`, or no row at all, means off. A run never changes the setting. Everything else waits for the user's approval on the checklist, whatever the setting says.

## Context Routing

| Source | Location | What to Extract |
|--------|----------|------------------|
| Issue tracker | `<TASK_TRACKER>` | Full current board state: every item, status, description, age, assignee, sprint, epic/parent |
| Sprint context | `<TASK_TRACKER>` sprint field | Current sprint boundaries, for wrong-sprint detection |
| Rank setting | `config/write-surfaces.md` | Whether the rank pass applies its moves or only lists them |

For live tool data (task tracker, chat platform, issue tracker, metrics source), route through `references/mcp-routing.md` — read it when the task wants data no local file holds. All sources degrade to the files above when a tool is not connected. A source that is connected but fails — an expired credential, a revoked scope, an OAuth refresh with no browser — is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

## Workflow

### 1. Read the full board — never mutate it

Pull every item's current state from `<TASK_TRACKER>`. Strictly read-only: nothing in this skill writes back to the tracker (see `references/protocols/skill-patterns.md` discipline #8), apart from step 7's rank moves when the user has turned them on.

### 2. Triage each item across all dimensions

For every item, check each triage dimension:

- **Stale** — no activity in a long window, not just "old"
- **Duplicate** — genuinely overlapping scope with another open item
- **Ready-to-close** — already resolved, superseded, or no longer relevant
- **Mis-prioritized / mis-ordered** — priority or position doesn't match current reality. Judged leaf against leaf and parent against parent, never an epic against a story; a parent with typed factors instead of a rollup is itself the finding (`references/protocols/tracker-writes.md` §11). An item a go-live, a partnership, or a dependency should place is judged on that driver before its score (§12)
- **Wrong-sprint** — assigned to a sprint that's already closed, or clearly doesn't fit the current one
- **Orphan / mis-parented** — missing an epic/parent it should have, or parented under the wrong one
- **Thin epic** — an epic with no meaningfully scoped children
- **Thin description** — too vague to action without asking the author

### 3. Establish the live vocabulary, then priority

Read the board's own field vocabulary first — which priorities, labels, statuses, and sprints exist right now, and how the user's recent items actually use them. A value that looks unused today is still a value; only the tracker says what is available, and only the user's recent rows say what is normal (`references/protocols/freshness-provenance.md`). Then judge priority and ordering from the board's current state at run time — never from a stale doc or an assumed prior ranking. Judge each item against the scale's own fixed anchors, not against the rest of today's board: a re-ranking that only holds within this sitting is not a ranking (`references/protocols/tracker-writes.md` §1). An item whose priority field is empty is unassessed, not lowest — say so rather than sorting it to the bottom (§4).

### 4. Apply hard false-positive discipline

Before flagging: a long-lived item is not automatically stale (check for a design reason it's meant to sit), a deliberately terse item is not automatically thin (check whether terseness was intentional for that item type), a similar-sounding item is not automatically a duplicate (check scope, not just title) — see discipline #7. A completed row sitting beside an open row of the same name is multi-day work carried forward, not a duplicate: say nothing about it. Drop or downgrade anything that doesn't survive this check.

### 5. Draft the fix inline

For any text-based fix (a rewritten description, a suggested tag, a suggested parent), draft the replacement text directly in the checklist — ready to paste, not a note that it needs fixing. A rewritten description lands inside the corpus-median budget, and a section with nothing to say is deleted with its header rather than drafted into (`references/protocols/tracker-writes.md` §§5-6).

### 6. Group by UI action

Group the output by the click the user will actually make, not by item — this matches how they'll work through it.

### 7. Sort by score: the rank pass

Every run sorts each open sprint and the backlog, one list at a time, so nothing changes sprint. It needs the tracker's own computed score field; without one, skip the pass and say so (`references/protocols/tracker-writes.md` §2).

1. Pull each list in its current order and write it to `outputs/state/backlog-groom-board.json`, in the shape the script's header gives.
2. Run `python3 .claude/skills/backlog-groom/scripts/rank_moves.py outputs/state/backlog-groom-board.json`. Parents sit in one block on top. Below them come stories, then bugs, then tasks, each by score from high to low. Unscored items go last within their type, and ties hold their order. The script prints the fewest moves that get there.
3. **Setting off:** list the moves under Reorder and stop. **Setting on:** apply them in the printed order, then pull again and re-run until it prints `0 moves`. If the count doesn't fall between two pulls, stop and report it, because someone else is moving the board or a write isn't landing.

**Last means unscored, not worst.** This is the written exception `references/protocols/tracker-writes.md` §4 asks for, and step 3 still names each unassessed item. **The sort knows only the score.** Where a go-live, a partnership, or a dependency should place an item higher (§12), put it under Reorder with that driver, and say that the next run with the setting on will move it back.

## Output Template

```markdown
# Backlog Hygiene Pass — <DATE>

## Close
- [ ] **[<item>](<link>)** — <why: duplicate of / resolved via / stale since>

## Reorder
- [ ] **[<item>](<link>)** — currently <position>, suggested <position> because <reason>

## Rank pass
<off: moves listed under Reorder | on: moves applied per list> <the script's last summary line, verbatim>

## Re-allocate
- [ ] **[<item>](<link>)** — currently <sprint/owner>, suggested <sprint/owner> because <reason>

## Tag / Re-parent
- [ ] **[<item>](<link>)** — add tag: `<tag>` / re-parent under: `<epic>`

## Fix Description
- [ ] **[<item>](<link>)**
  Current: "<current description, truncated>"
  Suggested: "<drafted replacement, ready to paste>"
```

## Runs as a Routine

Pairs naturally with `refinement-prep` on a recurring cadence — hygiene between ceremonies, slate before them. See `references/protocols/routines.md` and `setup/routine-setup.md`. The rank script is a main-thread command, approved before the first unattended run (`references/protocols/routines.md` discipline #11).

## Output Quality Self-Check

- [ ] Board was read, never written to, apart from rank moves with the setting on
- [ ] Rank setting read this run; if on, the last pull returned `0 moves`
- [ ] Checklist grouped by UI action, not by item
- [ ] Every text-based fix has drafted replacement text ready to paste
- [ ] Every flagged item survived the false-positive check
- [ ] Field vocabulary and its live distribution were read this run, not carried from a prior note
- [ ] Priority judgments reflect the board's current live state, not a cached ranking

## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the output (or its absolute path), this skill's `evals.md`, `config/house-style.md`, and the sources the output cites — E7 cannot be scored without them, and scoring it from plausibility is a vacuous PASS. It returns a PASS / PARTIAL / FAIL / N-A table with remediation for every FAIL. Loop until zero FAILs, then log the run in the Eval Results Log in `evals.md`.

See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/refinement-prep` -> after this, since it runs off the cleaned board this pass produces
- `/sprint-planning` -> after this; `--groom` mode covers per-ticket INVEST readiness once the board is clean
- `/create-tickets` -> when a thin item needs rewriting into a proper ticket rather than closing
- `/prioritize` -> when mis-prioritized items need a consistent classification method
- `/sprint-sync` -> when wrong-sprint items trace to a sprint that ended and was never closed out

## When to Use

- Between planning ceremonies, to keep the board clean without a human combing through every item

## When NOT to Use

- When you need the board actively re-prioritized for an upcoming ceremony — that's `refinement-prep`

## Common Mistakes

- Writing directly to the tracker instead of emitting a checklist (rank moves with the setting on are the one exception)
- Working out rank moves by eye instead of running the script, which moves more items than it needs to
- Grouping the checklist by item instead of by the UI action needed
- Flagging a deliberately terse or deliberately long-lived item as a problem without checking why it's that way
