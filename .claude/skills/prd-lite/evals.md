---
skill: prd-lite
archetype: Document-Writer
eval-version: 2
last-updated: 2026-12-29
---

# Evals: /prd-lite

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md` — that file owns the loop. The eval agent is handed this file, the skill output, and `config/house-style.md`, and the loop runs until zero FAILs.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Lightweight format | Output is 1 page or less, the open-questions table not counted, with no full PRD structure, just the essential sections |
| E2 | Problem-first framing | Opens with the user problem and current cost, not the solution |
| E3 | Output path correct | File saved to `outputs/prds/` with appropriate naming |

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
| E8 | Specific user segment | Names the specific user segment affected with approximate count or percentage |
| E9 | Success criteria measurable | At least 2 success criteria that are quantifiable and time-bound |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Scope boundaries and risks clear | What's in and what's out are explicitly stated. Biggest Risks holds at most two rows, in the format of `references/protocols/risk-section.md` |
| E11 | Next steps defined, questions carry weight | Clear next actions with owners listed. Every open question names one person who answers it, a date, the assumption meanwhile, and the work that depends on it. PARTIAL where a fact reads "not named yet" or "no date yet", FAIL where a person or date is invented |
| E12 | Cross-skill link offered | Suggests logical next skill (e.g., /prd-draft for full spec, /impact-sizing for sizing) |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
