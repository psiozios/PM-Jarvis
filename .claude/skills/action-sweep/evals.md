---
skill: action-sweep
archetype: Workflow-Orchestration
eval-version: 6
last-updated: 2026-12-22
---

# Evals: /action-sweep

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md` — that file owns the loop. The eval agent is handed this file, the skill output, and `config/house-style.md`, and the loop runs until zero FAILs.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Reconciliation table format | Output has separate Proposed New Tasks, Verified-Done, and Drafts tables, not a mixed list |
| E2 | Window stated | Output header states the swept window (since date/timestamp) |
| E3 | Source cited per item | Every row names which source the item came from |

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
| E8 | Both-directions swept | Chat platform and email were swept for both inbound asks and the user's own outbound commitments, not inbound only |
| E9 | Verify-before-surfacing | Every verified-done item cites the specific source where resolution was found, not an assumption |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Dedupe against tracker | Every proposed new task was checked against currently open tracker items before being proposed as new |
| E11 | Execute-only-on-approval | No task was created and no item marked done before the reconciliation table was shown and approved |
| E12 | Outward-draft-only | Any item destined for someone other than the user is a draft, never an auto-sent message |

### Source Coverage & Query Discipline

| ID | Check | Criteria |
|----|-------|----------|
| E13 | Source coverage declared | The output names which sources answered and, separately, any source that was unavailable with its reason. FAIL on a coverage claim that includes a source which never answered, and on any candidate killed by the silence of an unavailable source. See `references/protocols/source-preflight.md` |
| E14 | Queries built to the tool's dialect | Each lookup sent one distinctive noun, with punctuation variants as separate queries. Any zero-hit query containing a space was re-run term by term before being logged as a zero. FAIL on a multi-term query whose zero was read as a real null |
| E15 | Ledger-derived list | A ledger exists at `outputs/ledgers/action-sweep-<date>.md`, written before the list. Every surfaced item has a row, every dropped candidate has a row with the evidence that dropped it, those rows are reported beside the list, and no row was dropped to satisfy a cap. **A list with no cuts beside it is unverified, not clean** (`references/protocols/evidence-ledger.md`) |

### Surfacing

| ID | Check | Criteria |
|----|-------|----------|
| E16 | Current at render, linked everywhere | Each listed item's source was re-read just before composing, with meetings, sibling threads, and the tracker cross-checked, and that re-read is in the lookup log. Every item carries a deep link in every rendering, the dated file and any digest or chat summary alike. FAIL on an item listed as open whose source shows it answered before the render (`references/protocols/surfacing.md` §1-2) |
| E17 | Every line earned | Every item is the user's move or a current focus, each question passed the three tests, no trailing confirm-or-ignore line closes the output, and every ruling in `outputs/state/rulings-action-sweep.md` was applied to inclusion without narrowing the sweep (`references/protocols/surfacing.md` §3-6) |
| E18 | Settlement checked before silence counts | No item is listed or proposed as open on chat silence alone. Each such item's lookup log shows the three settlement checks: a meeting with that person on that topic that day or since, the same office, a concession in the thread. FAIL on a proposal whose item carries any of the three; it ships as a "still open?" question (`references/protocols/evidence-ledger.md` §4) |
| E19 | Calendar re-listed before the sweep | Every meeting that ended since the window opened has a note on file, was filed this run (with the secondary notes tool named where it stood in for a transcript), or sits in the heads-up line with any meeting still running. FAIL on an ended meeting that is in none of the three |
| E20 | DMs read as conversations, messages re-checked | Every DM and group DM the user wrote in since the window opened was opened and read both sides, by this run or by the decision log run whose hand-off it used. Chat was re-checked just before the table went out, and that check is in the lookup log. FAIL on an ask or promise read off a search hit alone |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
