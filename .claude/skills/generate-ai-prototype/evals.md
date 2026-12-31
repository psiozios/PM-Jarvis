---
skill: generate-ai-prototype
archetype: Code-Technical
eval-version: 1
last-updated: 2026-12-31
---

# Evals: /generate-ai-prototype

## How to Run

Runs after every prompt, per `references/protocols/skill-evals.md`, which owns the loop. The eval agent is handed this file, the prompt, the PRD or brief it came from, and `config/house-style.md`, and the loop runs until zero FAILs. Without the sources, E7 is **N/A with the reason named**, never PASS.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Platform-specific prompt | The prompt is built for its tool: component names and Tailwind for v0, data and roles for Lovable, one page with inline data for Bolt |
| E2 | Stands alone | Someone with only the prompt could build it: no local paths, no "[insert X]", no reference to a document the tool cannot open |
| E3 | Output path correct | Saved to `outputs/prototypes/` with the platform and the feature in the name, revised in place |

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
| E8 | Values, not adjectives | The content is ranked, and sizes, weights, colors, and gaps are given as values from the product or the design direction. Anything new is labeled proposed |
| E9 | Interactions and states described | What each action does, what happens when it fails, and the real words for empty, loading, partial, error, and success |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Requirements translated | Each PRD requirement is in the prompt or listed as left out with a reason, and the prompt says what not to build |
| E11 | Follow-ups included | A refine block for this feature is ready to send. Any prompt that changes an existing screen carries the "Keep as is" block (`.claude/skills/prototype/SKILL.md`, Binding Rules) |
| E12 | Expected output described | States what should come back and what to check first when it does |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
