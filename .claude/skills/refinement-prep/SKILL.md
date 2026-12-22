---
name: refinement-prep
description: Slate for the next refinement ceremony, run off a cleaned issue tracker. Asks the period's theme first, ranks a capped shortlist by theme-fit then live priority then readiness, drafts each item's enrichment, and surfaces the unknowns that would cause rework. Read-only.
user-invocable: true
disable-model-invocation: false
---

## Quick Start

**What to provide:** The period's theme (the "big rock") — if not given, this skill asks first.

```
/refinement-prep               → asks for the theme, then builds the slate
/refinement-prep "<theme>"     → builds the slate directly against a stated theme
```

**What you get:** A capped shortlist ranked for the next refinement ceremony, each item's enrichment drafted, and the 1-2 genuine unknowns that would cause rework if the item entered the ceremony raw. Strictly read-only — a staged brief the user applies in the tracker UI.

**Time:** A few minutes, most of it after `backlog-groom` has already cleaned the board.

---

## Binding Rules

Defers to `config/house-style.md` for voice and word choice. This skill carries no house voice rules of its own.

**Capping the shortlist drops candidates, so `references/protocols/evidence-ledger.md` binds** — read it before the first lookup, not when the shortlist is being written. Every candidate that clears the theme filter gets a ledger row with its own targeted lookup, and everything below the cap is a reported cut with its reason. Being read-only exempts nothing: proposing no writes does not make it acceptable to be wrong about what was dropped (`references/protocols/skill-patterns.md` discipline #9).

## Context Routing

| Source | Location | What to Extract |
|--------|----------|------------------|
| Issue tracker | `<TASK_TRACKER>` | Full current board state, post-`backlog-groom` if it's been run recently |
| Strategy | `context-library/strategy/` | Current priorities, for theme-fit ranking |
| Prioritize method | `.claude/skills/prioritize/SKILL.md` (if present) | The LNO-style classification, if the user wants theme-fit tie-breaks consistent with how they prioritize elsewhere. **Take the classification, not its hours estimate** — this pass is read-only and does not size |
| Ledger | `outputs/ledgers/refinement-prep-<date>.md` (this run's own) | The rows the cap re-check reads, written before the shortlist exists |


For live tool data (task tracker, chat platform, issue tracker, metrics source), route through `references/mcp-routing.md` — read it when the task wants data no local file holds. All sources degrade to the files above when a tool is not connected. A source that is connected but fails — an expired credential, a revoked scope, an OAuth refresh with no browser — is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

## Workflow

### 1. Ask the theme first

Before touching the board, ask the user what this ceremony's theme is — the one big rock this refinement session should be organized around. Don't infer it silently; a wrong assumed theme produces a shortlist for the wrong ceremony.

### 2. Read the board — never mutate it

Pull the current board state from `<TASK_TRACKER>`. Strictly read-only (see `references/protocols/skill-patterns.md` discipline #8). `/backlog-groom`'s rank setting never extends to this skill: the slate's order is a proposal for the ceremony, and nothing here moves a ticket.

### 3. Rank by theme-fit, then live priority, then readiness

List every open epic-level workstream first, so the shortlist can say which ones it covers. Filter to items that plausibly fit the stated theme. Within that set, place anything with strategic weight (go-live adjacency, partnership value, a dependency) by that reason first (`references/protocols/tracker-writes.md` §12), then rank the rest by live priority — read from the board's own fields against fixed anchors, never re-scored relative to today's shortlist (`references/protocols/tracker-writes.md` §1) — using the `prioritize` skill's method if it's present in the workspace, so ranking stays consistent with how the user prioritizes elsewhere; otherwise rank by the tracker's own priority field, read live this run — the values the board offers and the way the user's recent items use them, never a prior note about either. Rank leaves against leaves; an epic on the shortlist is compared only with epics of similar size, never with a story (`references/protocols/tracker-writes.md` §11). Break remaining ties by readiness (how close the item already is to refinement-ready). Where `/backlog-groom`'s rank setting is on, board position already is the score, so never count the two as separate signals.

### 4. Cap the shortlist

A refinement ceremony has limited time. Cap the shortlist to what the ceremony can realistically cover — don't hand over the whole filtered set.

**A cap that bites is a re-check, not a truncation** (`references/protocols/evidence-ledger.md`; discipline #9 of `skill-patterns.md` is the pointer into it). If more items clear the theme filter than the ceremony can hold, re-read this run's ledger for the merge or wrong-verdict cluster that inflated the count before cutting anything, and report the real number either way. Everything below the line goes into "Cut From Shortlist" with its reason — never dropped silently to hit a number.

### 5. Draft each item's enrichment

For each shortlisted item, draft what it needs to enter refinement ready: a clearer description, acceptance criteria, the question engineering will need answered — whatever's missing, drafted inline and ready to paste, within the corpus-median body budget (`references/protocols/tracker-writes.md` §5).

**No sizing note.** Drafting one here and handing it to the ceremony is a PM-supplied estimate wearing a preparation label, and `/create-tickets` forbids the same thing on the way in. What belongs here is what makes the item *sizeable* — the scope boundary, the unknown that would change the answer — so the engineers can size it in the room. Empty sections are deleted with their headers rather than drafted into (§6).

### 6. Surface the unknowns

For each shortlisted item, identify the 1-2 genuine unknowns that would cause rework if the item entered the ceremony raw and got refined on a wrong assumption. Not every open question — only the ones that would actually cause backtracking.

## Output Template

```markdown
# Refinement Slate — <DATE>
**Theme:** <stated theme>

## Shortlist (ranked)
1. **[<item>](<link>)** — driver: <go-live / partnership / dependency / score> | theme-fit: <why> | priority: <live rank> | readiness: <ready / needs enrichment>
   **Enrichment drafted:** <description / AC / scope boundary, ready to paste — no sizing note>
   **Unknowns that would cause rework:** <1-2 items, or "none identified">

2. ...

## Cut From Shortlist (theme-fit too weak)
- <item> — <why it didn't make the cap>
```

## Runs as a Routine

Pairs with `backlog-groom` on a recurring cadence — hygiene between ceremonies, this slate right before one. See `references/protocols/routines.md` and `setup/routine-setup.md`.

## Output Quality Self-Check

- [ ] Theme was asked (or explicitly given) before the board was read
- [ ] Board was read, never written to
- [ ] Ranking used theme-fit first, then live priority, then readiness — in that order
- [ ] Shortlist is genuinely capped, not the full filtered set
- [ ] Every shortlisted item has drafted enrichment ready to paste
- [ ] Unknowns surfaced are ones that would actually cause rework, not every open question

## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the output (or its absolute path), this skill's `evals.md`, `config/house-style.md`, and the sources the output cites — E7 cannot be scored without them, and scoring it from plausibility is a vacuous PASS. It returns a PASS / PARTIAL / FAIL / N-A table with remediation for every FAIL. Loop until zero FAILs, then log the run in the Eval Results Log in `evals.md`.

See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/backlog-groom` -> before this, for the cleaned board this slate runs off of
- `/sprint-sync` -> before this, when the last sprint has ended and its unfinished tickets have no home yet
- `/sprint-planning` -> after this, as the ceremony this slate feeds into
- `/prioritize` -> when the ranking method itself needs settling first
- `/create-tickets` -> when an enriched item needs rewriting into proper ticket form

## When to Use

- Right before a refinement ceremony, once the board has recently been groomed

## When NOT to Use

- For whole-board hygiene — that's `backlog-groom`, which this skill assumes has already run

## Common Mistakes

- Building the shortlist before asking what the theme is
- Handing over an uncapped list instead of what the ceremony can realistically cover
- Surfacing every open question instead of just the ones that would cause rework
- Writing directly to the tracker instead of staging a brief
