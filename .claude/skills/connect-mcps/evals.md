---
skill: connect-mcps
archetype: Workflow-Orchestration
eval-version: 1
last-updated: 2026-12-22
---

# Evals: /connect-mcps

## How to Run

Runs automatically on every skill invocation, per `references/protocols/skill-evals.md` — that file owns the loop. The eval agent is handed this file, the skill output, and `config/house-style.md`, and the loop runs until zero FAILs.

## Eval Criteria

### Structure & Format

| ID | Check | Criteria |
|----|-------|----------|
| E1 | Tool identified correctly | Correctly identifies which MCP server the user needs based on their request |
| E2 | Setup steps sequential | Installation and configuration steps ordered logically with prerequisites noted |
| E3 | Verification step included | Includes a test command or check to verify the connection works |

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
| E8 | Permissions explained | States what data access the MCP requires and what it can/cannot do |
| E9 | Fallback documented | If MCP fails, explains what manual alternative is available |

### Completeness & Context

| ID | Check | Criteria |
|----|-------|----------|
| E10 | Integration benefits stated | Explains which skills benefit from this MCP connection |
| E11 | Troubleshooting section | Includes 2-3 common setup issues and how to resolve them |
| E12 | Security considerations noted | Notes any API key or token requirements and where they're stored |
| E13 | Version move swept | When the run moved a source to a newer server version, the old tool names were grepped across skills and routines and every hit fixed in the same commit. For a tracker, the Tracker Write Shapes rows in `references/mcp-routing.md` are filled from the live tool list and dated. N/A when no version changed |

## Scoring

- **PASS**: Criterion fully met
- **PARTIAL**: Mostly met with minor gaps (document what's missing)
- **FAIL**: Not met — must fix before delivery

**Passing threshold:** Zero FAILs. PARTIALs acceptable if documented.

## Eval Results Log

<!-- Append after each run. Keep last 5. -->

| Date | Pass | Partial | Fail | Notes |
|------|------|---------|------|-------|
