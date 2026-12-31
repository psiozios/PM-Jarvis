---
skill: design-audit
archetype: Code-Technical
eval-version: 1
last-updated: 2026-12-31
---

# Evals: /design-audit

## How to Run

Runs after every full audit, per `references/protocols/skill-evals.md`, which owns the loop. The eval agent is handed this file, the report, its pictures and measurements, `config/house-style.md`, and `config/design-standard.md`, and the loop runs until zero FAILs. `--quick` runs the self-check only.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Ten checks scored | All ten checks of `config/design-standard.md` carry 0, 1, 2, or "not scored" with a reason, each with evidence. The total matches the rows |
| E2 | Top three are exact | Three fixes lead the report. Each has a place, a measurement or quote, its cost to the person, and a change in values, never adjectives |
| E3 | Floor reported apart | The six floor items each read pass, fail, or not tested, separate from the score. Any fail is ranked high. Saved to `outputs/prototypes/` with the screen and the date |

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
| E8 | Findings earn their place | Every finding has a measurement, an exact quote, or a named picture, plus its cost to the person. No business outcome nobody measured |
| E9 | System and rulings respected | The mode is named, values come from the product's own tokens where they exist, and nothing the user has settled is reopened as a finding |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | One cause, one finding | A fault that repeats is one line, marked as one place or everywhere, and fixed at the token or shared component |
| E11 | Ready to act on | The paste-ready prompt carries files or components, values, what must not change, and how to check the result. A fix that would swap a component type, drop information, or truncate is given as layout options, not as the fix (`.claude/skills/prototype/SKILL.md`, Binding Rules) |
| E12 | Strengths and coverage | Two to four strengths are named as things to keep. Each state is marked shown, missing, cannot happen, or not reached, and the report says what nobody reviewed or measured |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
