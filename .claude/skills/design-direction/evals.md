---
skill: design-direction
archetype: Code-Technical
eval-version: 1
last-updated: 2026-12-31
---

# Evals: /design-direction

## How to Run

Runs after every direction, per `references/protocols/skill-evals.md`, which owns the loop. The eval agent is handed this file, the direction, the sources it cites, `config/house-style.md`, and `config/design-standard.md`, and the loop runs until zero FAILs. Without the sources, E7 is **N/A with the reason named**, never PASS.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Directions really differ | 3 to 5 directions vary on one named axis and share the same content and data. Two that differ only in looks count as one |
| E2 | Question comes first | The direction opens with the question a person is asking at that moment, and its name follows from it. The obvious version is written down and judged |
| E3 | Output path correct | Saved to `outputs/prototypes/` as `<feature>-design-direction.md`, in the shape its reader needs |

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
| E8 | References were opened | 2 to 4 real products, each with a link and one move worth taking, with its value. FAIL on a product described from memory |
| E9 | Values are exact | Every size, gap, color, and duration has a value and a source. What the product lacks is marked as a proposal, and a region that needs data nobody has is marked blocked |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | The product's system respected | Tokens and components come from the shipping UI, and nothing the user has settled is reopened. For an existing screen, no direction swaps a component type, drops information, or truncates (`.claude/skills/prototype/SKILL.md`, Binding Rules) |
| E11 | One choice, with reasons | One direction is chosen, and each of the others has a one-line reason it lost. Decisions left for the user carry a recommendation |
| E12 | States and floor covered | Real strings for empty, loading, partial, and error. Contrast, targets, keyboard path, and reduced motion are stated for what is new |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
