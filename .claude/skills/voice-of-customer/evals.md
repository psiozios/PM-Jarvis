---
skill: voice-of-customer
archetype: Research-Synthesis
eval-version: 3
last-updated: 2026-12-22
---

# Evals: /voice-of-customer

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md` — that file owns the loop. The eval agent is handed this file, the skill output, and `config/house-style.md`, and the loop runs until zero FAILs.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Multi-source aggregation | Pulls from multiple feedback channels, not just one (support, reviews, interviews, surveys) |
| E2 | Themes quantified | Each theme includes volume: how many mentions, what percentage of total feedback |
| E3 | Output path correct | File saved to `outputs/research-synthesis/` with date in filename |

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
| E8 | Sentiment tracked | Each theme tagged with sentiment: positive, negative, mixed — with trend direction |
| E9 | Verbatim examples included | At least 1 verbatim customer quote per major theme |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Segment patterns noted | Identifies if certain themes cluster by user segment, plan, or tenure |
| E11 | Trend over time shown | Compares current themes to previous period where data available |
| E12 | Priority recommendations | Themes ranked by business impact, not just volume |

### Ledger Discipline

| ID | Check | Criteria |
|----|-------|----------|
| E13 | Ledger-derived list | A ledger exists at `outputs/ledgers/voice-of-customer-<date>.md`, written before the list. Every surfaced item has a row, every dropped candidate has a row with the evidence that dropped it, those rows are reported beside the list, and no row was dropped to satisfy a cap. **A list with no cuts beside it is unverified, not clean** (`references/protocols/evidence-ledger.md`) |

### Feature-Request Pass

Score against `references/feature-request-pass.md`. N/A when the period held no transcripts and the report says so.

| ID | Check | Criteria |
|----|-------|----------|
| E14 | Asks rest on a line | Every ask links a transcript line that was read, gives the volume the caller stated or "not stated", and names a gate, marked "(inferred)" where nobody on the call said it. FAIL on an estimated volume or an ask sourced from a summary |
| E15 | Checked before proposed | The lookup log shows each ask searched against open and closed ideas, roadmap epics, and past digests before the action list. Duplicate closures were followed to the surviving idea. If the tracker was down, nothing was submitted and the asks are listed as not checked |
| E16 | One action per idea, no repeat votes | No idea appears twice in the list, and no client is added to an idea whose description or comments already name them |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
