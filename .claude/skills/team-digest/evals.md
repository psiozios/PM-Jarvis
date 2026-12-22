---
skill: team-digest
archetype: Communication-Draft
eval-version: 1
last-updated: 2026-12-22
---

# Evals: /team-digest

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md` — that file owns the loop. The eval agent is handed this file, the draft, `config/house-style.md`, and the sources the draft cites, and the loop runs until zero FAILs. Without the sources, E7 is **N/A with the reason named** — never PASS.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | One draft, never posted | Exactly one draft exists for this run (a re-run replaced, not added). No send or post tool was called |
| E2 | Floor from a posted digest | The window starts at the last digest actually posted in the channel. FAIL if a composer or `outputs/` draft that was never posted set the floor |
| E3 | Tiers apart | Each item sits in exactly one tier: decided, direction, or open. Direction sits inside its project's entry, labeled as the working plan |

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
| E8 | Decided means decided | Every decided line names a decider and links a source that says it was decided. FAIL on a decided line missing either, and on any direction line phrased as settled |
| E9 | Source coverage declared | The reply names which sources answered and, separately, any source that was unavailable with its reason. See `references/protocols/source-preflight.md` |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Addressed questions | Every open question opens with its addressee. An unowned one is routed to the likely owner by role as "is it fair to say you own …?". FAIL on any question left without an addressee or marked as having no owner |
| E11 | Projects from the tracker | The project set was read from the tracker this run, not from a stored list or a prior draft |
| E12 | Outcomes for a mixed audience | Lines say what changed for the reader. FAIL on a line that reports only a mechanism (a PR, a ticket state, an implementation step) |

### Learning Loop

| ID | Check | Criteria |
|----|-------|----------|
| E13 | Edits logged | The user's edits to the last posted digest were diffed against its draft and appended to `outputs/state/team-digest-edits.md`, one dated line per edit kind, or the reply says why no diff was possible |
| E14 | Twice-seen becomes a proposal | Any edit kind now logged twice is proposed as a skill-memory entry, and not written without confirmation (`references/protocols/skill-memory.md`) |
| E15 | Measured against the exemplar | Where `references/exemplar.md` holds a blessed rewrite, the draft matches its shape on every item of its "What the rewrite changed" list. FAIL on any item the draft reverts. N/A while the exemplar is still placeholders |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
