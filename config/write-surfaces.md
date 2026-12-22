# Write Surfaces

**Principle: A DRAFT GOES WHERE THE USER EDITS IT, ON THE SURFACES THEY HAVE SAID SO, AND NOWHERE ELSE.**

Per-surface write mode for stores the user owns. Read the surface's row before a skill or routine writes to it. A surface with no row is `propose`. Changing a row is the user's call; a run never edits this file.

## The two modes

- **`propose`** (default): show the batch, write nothing until the user approves it (`references/protocols/knowledge-capture.md` §4, `references/protocols/skill-patterns.md` disciplines #4-5).
- **`draft-in-place`**: write the draft straight into the user's own entry on that surface, within the row's limits, and reply with a link to it. A preview-first reply costs a round trip before the user sees the page, and the page is where they edit anyway.

`draft-in-place` covers the user's own entries only. Anything other people read or act on (a shared doc, a ticket, a message) stays draft-first whatever its row says (`references/protocols/knowledge-capture.md` §5). One exception: the rank order of `{{SPRINT_BOARD}}`, which ships as `propose` because the board is shared.

## How a `draft-in-place` write runs

1. **Fetch live.** Read the entry as it stands immediately before writing, never from earlier in the run.
2. **Fill only empty fields.** A field with anything in it belongs to the user and is not overwritten. Where the run would have written something different, that goes in the reply as a proposal. A row may name an exception.
3. **Dedupe creates.** Check the live store for the entry, or the forward shell, before creating it.
4. **Link the page.** The reply opens with the link, then lists what was filled, what was left alone, and the judgment questions.
5. **Proposals stay proposals.** Each row names what it never writes in place.

## Surfaces

| Surface | Mode | Written in place | Stays a proposal |
|---------|------|------------------|------------------|
| `<REVIEWS_STORE>`, the user's own review entries (week, month, quarter) | `draft-in-place` | Empty fields of the period's entry; deduped forward shells; links between entries | Goal, project, and status changes; any field already filled |
| `<TASK_TRACKER>` | `propose` | — | Every create, edit, and close |
| `<DOCS_HUB>` | `propose` | — | Every write |
| `{{PROJECT_PLAN_DB}}`, the Signals field on project and milestone rows (`/project-signals`) | `propose` | None | Every append; no other field is ever written, owners included |
| `{{PROJECT_PLAN_DB}}`, the risk table on a project page (`references/protocols/risk-section.md`) | `propose` | None | Every row added or changed; no row is ever deleted |
| `{{DECISION_LOG_DB}}`, the user's own decision log (`/decision-log`) | `propose` | None | Every write. If set to `draft-in-place`, replaced text moves to the row's Record block, and `Reviewed?` is never ticked |
| `{{SPRINT_BOARD}}`, rank order only (`/backlog-groom`) | `propose` | Once set to `draft-in-place`: the rank moves its script prints | Every rank move until then; every other board write always |
| `{{IDEA_BOARD}}` (`/voice-of-customer`, `/feature-request-analysis`) | `propose` | None | Every vote and every new idea |
| `context-library/`, `memory/` | `propose` | — | Every write |

To change a surface, edit its Mode cell, and name the limits in the next two cells. A row set to `draft-in-place` is also the standing approval an unattended routine needs to write that surface (`references/protocols/routines.md` discipline #7).
