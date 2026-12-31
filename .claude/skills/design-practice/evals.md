---
skill: design-practice
archetype: Workflow-Orchestration
eval-version: 1
last-updated: 2026-12-31
---

# Evals: /design-practice

## How to Run

An exercise is a conversation, so most sessions run the self-check only. This file is scored when a session leaves a file the user keeps or shares, per `references/protocols/skill-evals.md`, which owns the loop. The eval agent is handed this file, the session transcript or the file, `config/house-style.md`, and `config/design-standard.md`.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Answer came second | The transcript shows the user's answer before any finding, value, or verdict from the coach. N/A if only a file was handed over |
| E2 | One exercise, one screen | The session stayed on one exercise and one screen and ended on one thing to watch for |
| E3 | Logged | `outputs/design-practice/log.md` has a new line with every column filled |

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
| E8 | Exact feedback | Each loose answer has a sharper version with a value or a check someone could run, and a one-sentence reason |
| E9 | Measured, never guessed | Any value shown as the answer came from a measurement or the product's code |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Right difficulty | The exercise and the check follow from the log: least practiced, most missed |
| E11 | Versions really differ | For `argue`, the three versions vary on one named axis and share the same content. N/A for the other exercises |
| E12 | Tied to the person | Feedback says what the choice does for the person using the screen, not only which rule it breaks |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met, must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
