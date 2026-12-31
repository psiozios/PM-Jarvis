---
skill: ui-upgrade
archetype: Code-Technical
eval-version: 1
last-updated: 2026-12-31
---

# Evals: /ui-upgrade

## How to Run

Runs after every report, per `references/protocols/skill-evals.md`, which owns the loop. The eval agent is handed this file, the report, the saved runs and pictures, `config/house-style.md`, and `config/design-standard.md`, and the loop runs until zero FAILs.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Real before and after | Pictures show the same screen, size, and data, and the measured table is filled from the saved JSON files |
| E2 | Every change traced | Each change has a cause, a reason, and a place. Changed words are listed as was and now |
| E3 | Removals named | The Removed section lists every fact, control, or link that is gone with who approved it, and matches the GONE lines of the diff |

### Quality & Voice

| ID | Check | Criteria |
|----|-------|----------|
| E4 | No AI slop | Zero banned words and zero slop patterns per `config/house-style.md`. Fast tripwire (not the list): delve, leverage, utilize, unlock, harness, streamline, robust, cutting-edge, empower, elevate, foster, holistic, synergy, paradigm |
| E5 | House style compliance | Conforms to `config/house-style.md`. Formatting rules apply to prose only. Artifact scaffolding (headings, tables, checklists, parallel lists) is exempt by design, not a violation |
| E6 | Human-sounding | Per `config/house-style.md` §5 P11 and §7 (cadence, contractions, no formulaic openings) |

### Substance & Specificity

| ID | Check | Criteria |
|----|-------|----------|
| E7 | Context-grounded | Specific over generic, per `CLAUDE.md` Output Philosophy: real names, numbers, and quotes from context, not placeholder language. **Spot-check the claims against the cited sources**. Where a source cannot be reached, score N/A and name it rather than passing on plausibility |
| E8 | Fixed at the root | Findings with one cause are fixed at the token or shared component, never screen by screen |
| E9 | Better for the job | The one line says what a person can now do or see. The score did not drop on any check without a stated reason |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Checks ran | Type check, build, tests, inventory, widths, keyboard, and worst-case data each show a result, or "not run" with a reason |
| E11 | Open calls left open | Component swaps, removed information, moved navigation, and new dependencies are asked about with pictures, not done (`.claude/skills/prototype/SKILL.md`, Binding Rules) |
| E12 | Second reader | Someone other than the maker scored the after without being told which picture was new, and the disagreements are shown |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met, must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
