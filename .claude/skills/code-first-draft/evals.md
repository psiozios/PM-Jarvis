---
skill: code-first-draft
archetype: Code-Technical
eval-version: 2
last-updated: 2026-12-29
---

# Evals: /code-first-draft

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md` — that file owns the loop. The eval agent is handed this file, the skill output, and `config/house-style.md`, and the loop runs until zero FAILs.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Codebase conventions followed | Code style, naming, and structure match existing patterns in the project |
| E2 | File placement correct | New files created in the appropriate directory per project structure |
| E3 | No placeholder TODOs | All implementations are complete — no TODO or FIXME stubs left behind |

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
| E8 | PRD requirements mapped | Each requirement from the PRD or spec is addressed in the implementation |
| E9 | Error handling included | Edge cases and error paths handled, not just the happy path. For UI features, every state is built, and `measure.mjs` shows no unexplained contrast, name, target, focus, or overflow failure |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Tests included | At least basic test coverage for the new code |
| E11 | Dependencies minimal | No unnecessary new dependencies introduced — uses existing libraries where possible |
| E12 | Summary document provided | Brief summary of what was built, how to test it, and any known limitations |
| E13 | General, not one-off | The plan lists every existing place that shows the same thing and says which ones the change covers, with the logic in one shared piece. FAIL where the same logic is copied per place, or a feature nobody asked for was added. N/A where the search found no other place, with the search named |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
