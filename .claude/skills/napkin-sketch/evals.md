---
skill: napkin-sketch
archetype: Code-Technical
eval-version: 1
last-updated: 2026-12-31
---

# Evals: /napkin-sketch

## How to Run

Runs after every sketch, per `references/protocols/skill-evals.md`, which owns the loop. The eval agent is handed this file, the sketch, the PRD or ticket it came from, and `config/house-style.md`, and the loop runs until zero FAILs. Without the sources, E7 is **N/A with the reason named**, never PASS.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Output template | The template is used: job, ranked content, one primary action, structures considered, sketch, states, open questions. Every requested screen is sketched |
| E2 | Ranking is visible | The largest and first thing on the sketch is the top-ranked item, and three structures were weighed with a reason for the winner |
| E3 | Consistent symbols | Symbols follow the skill's `references/ascii-kit.md`, frames line up, no emoji, and each view has one `[[primary]]` at most, none where there is nothing to act on |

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
| E8 | Believable content | Names, numbers, and dates look real, include one worst case, and are labeled as sample data |
| E9 | Screen flow shown | For several screens, the path between them is drawn, including back and failure. N/A for a single screen |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | States and widths | Empty, loading, partly failed, and error are drawn with real strings. A 390px version is there if anyone opens the screen on a phone |
| E11 | Context checked | "Drawn from" names the PRD, the live page, research, and earlier sketches that were read, and says which did not exist |
| E12 | Feeds the next step | The sketch is clear enough to feed `/prototype` or `/create-tickets`. With `--match`, values were measured, and what must match is listed |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
