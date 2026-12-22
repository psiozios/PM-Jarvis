---
skill: project-signals
archetype: Workflow-Orchestration
eval-version: 1
last-updated: 2026-12-22
---

# Evals: /project-signals

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md` — that file owns the loop. The eval agent is handed this file, the run file, the rows written, `config/house-style.md`, and the sources cited, and the loop runs until zero FAILs. Without the sources, E7 is **N/A with the reason named** — never PASS.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | One fact per line | Every appended line carries exactly one fact, its date, and a deep link to its source |
| E2 | Run file first | The run file exists and was written before the first append |
| E3 | Contradictions recorded | Every contradiction found sits in the run file with the row's value, the source's value, and both links |

### Quality & Voice

| ID | Check | Criteria |
|----|-------|----------|
| E4 | No AI slop | Zero banned words and zero slop patterns per `config/house-style.md`. Fast tripwire (not the list): delve, leverage, utilize, unlock, harness, streamline, robust, cutting-edge, empower, elevate, foster, holistic, synergy, paradigm |
| E5 | House style compliance | Conforms to `config/house-style.md`. Formatting rules apply to prose only — artifact scaffolding (headings, tables, checklists, parallel lists) is exempt by design, not a violation |
| E6 | Human-sounding | Per `config/house-style.md` §5 P11 and §7 (cadence, contractions, no formulaic openings) |

### Substance & Specificity

| ID | Check | Criteria |
|----|-------|----------|
| E7 | Context-grounded | Specific over generic, per `CLAUDE.md` Output Philosophy — real names, numbers, and quotes from context, not placeholder language. **Spot-check the claims against the cited sources**; where a source cannot be reached, score N/A and name it rather than passing on plausibility |
| E8 | Most specific row | Each fact sits on one row, the most specific one it is about. FAIL on any fact appended to both a parent and its child |
| E9 | Source coverage declared | The run file names which sources answered and, separately, any source that was unavailable with its reason. See `references/protocols/source-preflight.md` |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Signals only | Nothing was written outside the Signals field, and no existing Signals line was edited. FAIL on any change to an owner field |
| E11 | Write mode honored | Appends ran only on approval or on the standing approval of the row in `config/write-surfaces.md` |
| E12 | Pointer on confirmation | The pointer advanced only after every planned append was read back as confirmed. FAIL if it moved with any append failed or unconfirmed |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
