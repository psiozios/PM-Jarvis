---
skill: launch-checklist
archetype: Document-Writer
eval-version: 2
last-updated: 2026-12-22
---

# Evals: /launch-checklist

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md` — that file owns the loop. The eval agent is handed this file, the checklist file, the drafted chat reply, `config/house-style.md`, and the sources the reply cites, and the loop runs until zero FAILs. In `--testplan` mode, E1, E3, and E8 to E14 are N/A.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Plain checklist | Every task is one checkable line ending ` - Owner`, under Done, By [date], Launch day, and After launch, in that order. FAIL on any ID, priority tag, dependency note, citation, or table in the file |
| E2 | Output path correct | File saved as `outputs/launches/[feature-name]-launch-checklist.md`, the one file for this launch, updated in place. Test plans go to `outputs/analyses/test-plan-[feature]-[date].md` |
| E3 | Length | 20 to 35 lines, headings counted, blank lines not. Over 35 is FAIL. Under 20 is PARTIAL unless the reply says why the launch needs no more |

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
| E8 | Rollback covered | The checklist has a rollback rehearsal line with an owner. The reply gives the trigger criteria and who acts |
| E9 | Monitoring and kill thresholds defined | The checklist has lines for dashboards and alerts before launch and a metrics check after it. The reply names the metrics with their kill thresholds, taken from the PRD or proposed for it |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Go/no-go criteria explicit | The call is a line under a date. The reply gives binary criteria, never 'should be ready', and answers no while the risk table holds an `open` high-impact row |
| E11 | Owners and sign-offs named | Every line has one owner, a name or a function's lead, never 'TBD'. Each approval is its own line with the person who gives it |
| E12 | Post-launch review scheduled | Dates set under After launch for the launch review and the metrics review |

### Category 5: The Analysis Behind the List

| ID | Check | Criteria |
|----|-------|----------|
| E13 | Critical path and date check in the reply | The reply states whether the date holds, gives the longest chain with its duration against the time available, and flags any step on it with no owner, over a week, or outside the team's control. FAIL if any of it sits in the checklist file |
| E14 | Risks on the project page | The checklist names no risk. Every risk the run found is a proposed row in the format of `references/protocols/risk-section.md`, for the project page or PRD section 4. An accepted one has a Revisit if and a decision log entry naming who accepted it |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
