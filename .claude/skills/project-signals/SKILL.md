---
name: project-signals
description: Append dated, sourced one-fact lines to the Signals field on project and milestone rows in the project plan. Writes that one field and nothing else. Never corrects owners; contradictions go to the run file. Optional step in the daily routine.
user-invocable: true
disable-model-invocation: false
---

Keeps the project plan's Signals field current. The skill reads what happened since its last confirmed run and turns each relevant fact into one dated, sourced line. Each line is appended to the Signals field of the single most specific project or milestone row in `{{PROJECT_PLAN_DB}}`. That field is the only thing it ever writes.

## Quick Start

**What to provide:** Nothing required. The window starts at the last confirmed run.

```
/project-signals               -> since the last confirmed run
/project-signals --since 3d    -> override the window for this run only
```

**What you get:** A run file listing every planned append and every contradiction found. The appends are proposed for approval, unless `config/write-surfaces.md` grants that row standing approval. After the writes, you get one line per row written.

## Binding Rules

- **One field, append only.** Each write adds a line to the Signals field of a project or milestone row. No other field, no other row type, and no edits to existing Signals lines.
- **Owner fields are never corrected.** When a source contradicts an owner, a status, a date, or anything else on the row, the contradiction goes to the run file with both sides linked, and the row stays as it is.
- **The most specific row, never both parent and child.** A fact about a milestone goes on that milestone only, not on its project as well, because rollups would count it twice. If a fact could fit two sibling rows, it goes to the run file as unmatched.
- **Run file first; the pointer moves last.** The run file is written before any append. The pointer advances only once every append has been read back and confirmed. One unconfirmed write holds the pointer, and the next run re-covers the window.
- **A retired plan store pauses, never deletes.** If `{{PROJECT_PLAN_DB}}` has been retired, the step pauses with a dated rationale entry in its caller, and this skill stays in the tree.

## Context Routing

| Need | Source | Trigger |
|------|--------|---------|
| Rows, their parent links, and current Signals | `{{PROJECT_PLAN_DB}}` | every run, read live before matching and again before each write |
| Facts | `outputs/meeting-notes/`, `<CHAT_PLATFORM>`, `<CALL_TRANSCRIPT_SOURCE>`, `<TASK_TRACKER>` (updated or resolved since the pointer) | every run |
| Pointer | `outputs/state/.last-project-signals` (this skill's own file) | every run, first |
| Run file | `outputs/state/project-signals-run-<YYYY-MM-DD>.md` (this skill's own file) | written before any append |
| Write mode | `config/write-surfaces.md` | before any append |
| Live source data | `references/mcp-routing.md` | when the task wants live tool data |

A source that is connected but fails is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

## Workflow

### 1. Preflight and window

Check the sources. Read the pointer. If it is absent, use yesterday and today and say so. Read the live rows of `{{PROJECT_PLAN_DB}}` with their parent links. If the store is gone or marked retired, stop and report it as paused (Binding Rules).

### 2. Extract one fact per line

Read each candidate to resolution (`references/protocols/skill-patterns.md` discipline #1). Each line is one fact, carrying its date and a deep link to its source. A fact already in the row's Signals, from the same source, is a duplicate and is dropped.

### 3. Match each fact to one row

Pick the most specific row the fact is about. A milestone beats its project. Never write to both. Facts with no clear row, or with two candidate siblings, go to the run file as unmatched.

### 4. Write the run file

Write `outputs/state/project-signals-run-<YYYY-MM-DD>.md` before anything else is written. It lists planned appends (row, line), unmatched facts, and contradictions with the row (field, what the row says, what the source says, both links). Owner contradictions go here and only here.

### 5. Append on approval, confirm each

Read the row's mode in `config/write-surfaces.md`. With no standing approval, show the planned appends as a numbered table and wait. For each approved append, fetch the row live, append the line, and read it back. Mark each append confirmed or failed in the run file.

### 6. Advance the pointer

Only when every append in the run file is confirmed, write `outputs/state/.last-project-signals`, with the time taken from `date` in the writing command (`references/protocols/freshness-provenance.md` rule 6). Then reply with one line per row written, plus the unmatched facts and contradictions.

## Output Template

Each appended line:

```
<YYYY-MM-DD> — <one fact> — <source deep link>
```

The run file:

```markdown
# Project Signals Run — <DATE> (since <POINTER>)

**Swept:** <sources that answered>  **Unavailable:** <source — reason; "none">

## Planned appends
| # | Row (project / milestone) | Line | Status: planned / confirmed / failed |

## Contradictions (never written to the row)
| Row | Field | Row says | Source says | Links |

## Unmatched
- <fact> — <why no single row> — <link>
```

## Output Quality Self-Check

- [ ] Run file written before the first append
- [ ] Only the Signals field touched; every line is one fact, dated and linked
- [ ] No fact appended to both a parent and its child
- [ ] No owner or other field changed; contradictions are in the run file
- [ ] Pointer advanced only after every append was read back

## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the run file, the rows written, this skill's `evals.md`, and the sources cited. Loop until zero FAILs, then log the run in `evals.md`. See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/team-digest` -> when the signals written this run are project movement the team channel should hear about
- `/iterate-document` -> when a contradiction in the run file shows the plan itself needs a revision the user owns

## When to Use

- Daily, as the optional plan-upkeep step in the daily routine, or on demand after a heavy meeting day

## When NOT to Use

- To change a plan's owners, dates, or status. Those changes belong to the plan's owner; this skill only reports the contradiction
- To summarize the week. Use `/weekly-review` or `/status-update`

## Common Mistakes

- **Fixing the owner field.** It looks helpful, and it overwrites a decision that was never this skill's to make.
- **Parent and child both.** The rollup counts the fact twice and the plan looks busier than it is.
- **Pointer before confirmation.** A failed write disappears from every later window.
