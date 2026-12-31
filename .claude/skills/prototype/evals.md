---
skill: prototype
archetype: Code-Technical
eval-version: 1
last-updated: 2026-12-31
---

# Evals: /prototype

## How to Run

Runs after every prototype or prompt, per `references/protocols/skill-evals.md`, which owns the loop. The eval agent is handed this file, the output, the PRD or brief, `config/house-style.md`, and `config/design-standard.md`, and the loop runs until zero FAILs. Without the sources, E7 is **N/A with the reason named**, never PASS.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Question and closing block | The question the prototype answers is stated, the closing block is complete, and the file follows the naming rule in `SKILL.md` |
| E2 | All states, reachable | Default, empty, loading, partial, error, and success are built and can be opened. For several screens: navigation, going back without loss, and progress |
| E3 | Exact and self-contained | Values, ranked content, and data are given, so two people would build much the same thing. A tool prompt has no local paths and names what to leave out |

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
| E8 | Matches its scope | It covers the PRD, or the brief when there is no PRD, with nothing missing and nothing added. The checklist maps each requirement to where it is covered, with a reason for every gap |
| E9 | Edits contained | On a change to an existing screen, FAIL on a swapped component type, a dropped element the user didn't name, or truncated content (SKILL, Binding Rules). Layout options were shown first where content didn't fit. N/A on a new screen |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Flow and focus hold | The main tasks were replayed from start to finish with real presses, including a double press and a refused request. One primary action per view, and blurred, the loudest shape after it is the top-ranked content. N/A for a prompt with no render |
| E11 | Look has a source | Values come from the design direction or the product's tokens, and anything new is labeled as proposed |
| E12 | Honest and finished | What is fake is listed, sample data is labeled, no dead controls or stubs remain, and the next step is clear |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
