---
skill: decision-log
archetype: Workflow-Orchestration
eval-version: 1
last-updated: 2026-12-22
---

# Evals: /decision-log

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md`, which owns the loop. The eval agent is handed this file, the reply, the run file, the rows written, `config/house-style.md`, and the sources cited, and the loop runs until zero FAILs. Without the sources, E7 is **N/A with the reason named**, never PASS.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Status and `Reviewed?` kept apart | Status holds only where a decision stands. FAIL if a settled row's Status changed to ask for another look, or if the run ticked `Reviewed?` on any row |
| E2 | Queue holds decisions only | Every row this run unticked is a new decision (a ruling on an Open row included), a re-review flag, or an unresolved conflict. Enriched rows kept the user's tick and appear in the reply as one count. FAIL on any other untick |
| E3 | Run file first | The run file was finished before the first row was written, with one line per DM and group DM read. FAIL if a personal conversation is named or described in any file |

### Quality & Voice

| ID | Check | Criteria |
|----|-------|----------|
| E4 | No AI slop | Zero banned words and zero slop patterns per `config/house-style.md`. Fast tripwire (not the list): delve, leverage, utilize, unlock, harness, streamline, robust, cutting-edge, empower, elevate, foster, holistic, synergy, paradigm |
| E5 | House style compliance | Conforms to `config/house-style.md`. Formatting rules apply to prose only. Artifact scaffolding (headings, tables, checklists, parallel lists) is exempt by design |
| E6 | Human-sounding | Per `config/house-style.md` §5 P11 and §7 (cadence, contractions, no formulaic openings) |

### Substance & Specificity

| ID | Check | Criteria |
|----|-------|----------|
| E7 | Context-grounded | Specific over generic, per `CLAUDE.md` Output Philosophy: real names, numbers, and quotes from context. **Spot-check the claims against the cited sources**; where a source cannot be reached, score N/A and name it rather than passing on plausibility |
| E8 | Sourced fields only | Every filled field traces to a linked source, and an unsupported one is empty. FAIL on a decider, date, or reason the source does not state |
| E9 | Source coverage declared | The reply names which sources answered and, separately, any that were unavailable with the reason, DMs included. See `references/protocols/source-preflight.md` |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Notes and chat read in full | Each note in the window was read whole, and the channel list came from the chat tool this run. FAIL if a keyword search or a stored channel list set what was read |
| E11 | DMs read as conversations | Every DM and group DM the user wrote in since the pointer was opened and read both sides, back to the message each reference answers. FAIL on a ruling or promise taken from a search hit, and on any decision held because it was in a DM |
| E12 | Contradictions logged, never overwritten | Each contradiction is a new row. The old row changed only in Status, and only where the new ruling came from its decider or someone above them. Every other contradiction carries `Conflicts with` and sits in the queue |
| E13 | Settled by rule | Supersessions and duplicates were applied and reported in a line. FAIL on any question asking the user to settle one, and on a merged row that was deleted |

### Upkeep & Hand-Off

| ID | Check | Criteria |
|----|-------|----------|
| E14 | Current state in fields | Each field holds only the current value, and replaced text sits in a dated Record block in the row's body |
| E15 | Re-review earned and budgeted | Each flag names new evidence or a met `Revisit if` condition, with a link. The search budget held, and the reply counts the settled rows not reached. FAIL on a flag raised for age alone |
| E16 | Promises handed off | Every promise and open follow-up found is in the run file's hand-off with who owes it. No task was created by this skill |
| E17 | Write mode and pointer | Writes followed the log's mode in `config/write-surfaces.md`. The pointer moved only after every write was confirmed or declined, and to this run's opening stamp |
| E18 | Ledger behind the rows | A ledger exists at `outputs/ledgers/decision-log-<date>.md` with a row per candidate, and candidates not logged appear in the reply with the reason (`references/protocols/evidence-ledger.md`) |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met, must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
