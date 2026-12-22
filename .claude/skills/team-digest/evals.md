---
skill: team-digest
archetype: Communication-Draft
eval-version: 1
last-updated: 2026-12-22
---

# Evals: /team-digest

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md`: that file owns the loop. The eval agent is handed this file, the draft, the run file, `config/house-style.md`, and the sources the draft cites, and the loop runs until zero FAILs. Without the sources, E7 is **N/A with the reason named**, never PASS.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | One draft, never posted | Exactly one draft exists for this run (a re-run replaced, not added). No send or post tool was called |
| E2 | Floor from a posted digest | The window starts at the last digest actually posted in the channel. FAIL if a composer or `outputs/` draft that was never posted set the floor |
| E3 | Projects only | The post is project entries and nothing else. Each decision sits inside the project it changes, once, and direction sits there labeled as the working plan. A decision that changes no tracked project has its own one-line entry. FAIL on a separate decisions section or any open question in the post |

### Quality & Voice

| ID | Check | Criteria |
|----|-------|----------|
| E4 | No AI slop | Zero banned words and zero slop patterns per `config/house-style.md`. Fast tripwire (not the list): delve, leverage, utilize, unlock, harness, streamline, robust, cutting-edge, empower, elevate, foster, holistic, synergy, paradigm |
| E5 | House style compliance | Conforms to `config/house-style.md`. Formatting rules apply to prose only. Artifact scaffolding (headings, tables, checklists, parallel lists) is exempt by design, not a violation |
| E6 | Human-sounding | Per `config/house-style.md` §5 P11 and §7 (cadence, contractions, no formulaic openings) |

### Substance & Specificity

| ID | Check | Criteria |
|----|-------|----------|
| E7 | Context-grounded | Specific over generic, per `CLAUDE.md` Output Philosophy: real names, numbers, and quotes from context, not placeholder language. **Spot-check the claims against the cited sources**; where a source cannot be reached, score N/A and name it rather than passing on plausibility |
| E8 | Decided means decided | Every decided line is worded as decided, names a decider, and links a source that says it was decided. FAIL on a decided line missing either, and on any direction line phrased as settled |
| E9 | Source coverage declared | The run file and the reply name which sources answered and, separately, any source that was unavailable with its reason. See `references/protocols/source-preflight.md` |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Questions in the run file, addressed | Every open question found is in the run file and in the reply, and opens with its addressee. An unowned one is routed to the likely owner by role as "is it fair to say you own …?". FAIL on any question left without an addressee or marked as having no owner |
| E11 | Projects from the tracker | The project set was read from the tracker this run, not from a stored list or a prior draft |
| E12 | Outcomes for a mixed audience | Lines say what changed for the reader. FAIL on a line that reports only a mechanism (a PR, a ticket state, an implementation step) |

### Learning Loop

| ID | Check | Criteria |
|----|-------|----------|
| E13 | Edits logged | The user's edits to the last posted digest were diffed against its draft and appended to `outputs/state/team-digest-edits.md`, one dated line per edit kind, or the reply says why no diff was possible |
| E14 | Twice-seen changes the exemplar | Any edit kind now logged twice is proposed as a change to `references/exemplar.md` with the new text shown, and not written without confirmation (`references/protocols/skill-memory.md`). FAIL when it is only flagged for review |
| E15 | Measured against the exemplar | Where `references/exemplar.md` holds a blessed rewrite, the draft matches the live exemplar's shape on every item of its "What the rewrite changed" list, never an earlier exemplar kept below it. FAIL on any item the draft reverts. N/A while the exemplar is still placeholders |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met, must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
