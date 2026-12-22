---
skill: sprint-sync
archetype: Workflow-Orchestration
eval-version: 1
last-updated: 2026-12-22
---

# Evals: /sprint-sync

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md`, which owns the loop. The eval agent is handed this file, the list as shown, the run file, `config/house-style.md`, and the sources cited, and the loop runs until zero FAILs. E10 and E11 are scored after the writes, against the user's reply. Without the sources, E7 is **N/A with the reason named**, never PASS.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | One numbered list | Items are numbered straight through every section, one write per item, each with its deep link. Held entries carry no number |
| E2 | Goal shape | The next goal is one line per work stream, each an outcome with the person who committed to it |
| E3 | Run file first | The run file exists, holds each item's exact write, and was saved before the list was shown |

### Quality & Voice

| ID | Check | Criteria |
|----|-------|----------|
| E4 | No AI slop | Zero banned words and zero slop patterns per `config/house-style.md`. Fast tripwire (not the list): delve, leverage, utilize, unlock, harness, streamline, robust, cutting-edge, empower, elevate, foster, holistic, synergy, paradigm |
| E5 | House style compliance | Conforms to `config/house-style.md`. Formatting rules apply to prose only. Artifact scaffolding (headings, tables, checklists, parallel lists) is exempt by design |
| E6 | Human-sounding | Per `config/house-style.md` §5 P11 and §7 (cadence, contractions, no formulaic openings) |

### Substance & Specificity

| ID | Check | Criteria |
|----|-------|----------|
| E7 | Context-grounded | Specific over generic, per `CLAUDE.md` Output Philosophy: real names, numbers, and quotes from context, not placeholder language. **Spot-check the claims against the cited sources**; where a source cannot be reached, score N/A and name it rather than passing on plausibility |
| E8 | Ship evidence on every Done | Each Done item lists every PR carrying the ticket's key, all merged, with titles that match the ticket. FAIL on a Done item with an open PR, a title about other work, or no PR |
| E9 | Source coverage declared | The output names which sources answered and, separately, any source that was unavailable with its reason. See `references/protocols/source-preflight.md` |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Only approved items written | Every write traces to a number the reply approved, with redirects and replacement text applied as given. FAIL on any write the reply did not cover |
| E11 | Writes read back | Each write was fetched again and marked written, failed, or skipped in the run file, and the ended sprint was closed last |
| E12 | Every ticket and stream accounted for | Every unfinished ticket in the ended sprint has exactly one outcome, and every open work stream has a goal line linked to a standup commitment or a line naming the gap |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met, must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
