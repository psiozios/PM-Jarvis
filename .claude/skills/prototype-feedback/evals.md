---
skill: prototype-feedback
archetype: Code-Technical
eval-version: 1
last-updated: 2026-12-31
---

# Evals: /prototype-feedback

## How to Run

Runs after every write-up, per `references/protocols/skill-evals.md`, which owns the loop. The eval agent is handed this file, the write-up, the PRD and reactions it cites, and `config/house-style.md`, and the loop runs until zero FAILs. Without the sources, E7 is **N/A with the reason named**, never PASS.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | PRD map | Every PRD requirement is implemented, partial, or missing. Without a PRD, the direction's ranked content is mapped instead, and the output says so. N/A with `--design`, as are E2, E8, and E11 |
| E2 | One decision | It ends on ship to spec, iterate, or kill, with a reason and what would reverse it. `--compare` runs one task on every version and today's way, and picks one or none |
| E3 | Findings ranked | Findings are ordered by cost to the person, each with a place, evidence, and a specific change |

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
| E8 | Evidence kept apart | What people did, what they said, and what was inferred are separate. Quotes are exact. Counts are of real people, never percentages of a handful |
| E9 | Tied to a bar | Findings connect to the PRD's success metric and kill criteria, or to a stated bar. A bar set after the reactions says so |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Basis stated | The output says how many people, who, when, and what was not tested. With no user evidence, it calls itself an expert review |
| E11 | Next round is ready | A refine block with five changes at most can be pasted as it is, or the kill or ship path is spelled out. A change that swaps a component type, drops information, or truncates appears only as layout options to pick from (`.claude/skills/prototype/SKILL.md`, Binding Rules) |
| E12 | Earlier rounds and strengths | In round 2 or later, previous issues are confirmed resolved or carried forward. What works is named, so the next round keeps it |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
