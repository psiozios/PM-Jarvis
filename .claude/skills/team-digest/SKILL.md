---
name: team-digest
description: Draft one team channel post on what moved since the last digest you actually posted, by project, with each decision inside the project it changes. Open questions go to a run file for you, each with an addressee. Drafts into your composer and never posts. Learns from how you edit each post.
user-invocable: true
disable-model-invocation: false
---

Drafts one post for `{{DIGEST_CHANNEL}}` covering what moved since the last digest the user actually posted, written for a mixed audience. The post is projects only: each entry says what moved, what was decided, and what the working plan is. Open questions stay out of it and go to the run file. The draft goes into the user's composer or `outputs/`, and the user sends it. The skill also learns from the user's edits: each run compares the post that went out with the draft it was built from.

## Quick Start

**What to provide:** Nothing required. The window starts at the last posted digest.

```
/team-digest                -> draft since the last posted digest
/team-digest --since 7d     -> override the floor for this run only
```

**What you get:** One draft post in your composer (or `outputs/team-digests/` where the chat tool cannot hold a draft), and a run file holding the open questions (each with an addressee), the coverage line, and a log of what you changed in the last post. Nothing is posted.

## Binding Rules

Defers to `config/house-style.md` for voice and word choice, and to `references/protocols/register.md` for structure: this piece travels to a mixed audience.

- **Draft only, one draft.** Never call a send or post tool. A re-run replaces the composer draft rather than adding a second one (`references/protocols/knowledge-capture.md` §5).
- **The floor is the last posted digest, and only a posted one.** Read it from `{{DIGEST_CHANNEL}}` itself. A draft in the composer or in `outputs/` that never went out does not move the floor, so a run that was drafted and not sent re-covers its own window.
- **Decided, direction, and open never blend.**
  - **Decided:** carries a named decider *and* a linked source that says it was decided. If either is missing, it is not a decision. It sits inside the project it changes, worded as decided ("we're moving to X"), once. There is no separate decisions section. A decision that changes no tracked project gets a one-line entry of its own, named for what it changes.
  - **Direction:** the working plan. It sits inside its project's entry, labeled as the working plan, and is never promoted to decided.
  - **Open:** never in the post. Each question goes to the run file and opens with its addressee. An unowned question goes to the likely owner by role, phrased "is it fair to say you own …?". It is never parked as ownerless.
- **Projects come from the tracker at run time.** Never from a list stored in this skill, its memory, or a prior draft.
- **Outcomes, not mechanisms.** Say what changed for the reader: what's now possible, what moved, what's blocked. Leave out the ticket mechanics and implementation steps behind it.

## Context Routing

| Need | Source | Trigger |
|------|--------|---------|
| The floor, and the last post as sent | `{{DIGEST_CHANNEL}}` on `<CHAT_PLATFORM>` | every run, first |
| Projects and their movement | `<TASK_TRACKER>` (live project list, items updated or resolved since the floor) | every run |
| Decisions and their deciders | `context-library/decisions/`, `outputs/decisions/`, `outputs/meeting-notes/`, `<CHAT_PLATFORM>` threads | every run |
| Open questions | `outputs/meeting-notes/`, `<CHAT_PLATFORM>` threads, `<TASK_TRACKER>` comments | every run |
| Owners by role | `context-library/stakeholder-template.md` | when a question has no named owner |
| The draft the last post started from | `outputs/team-digests/` | every run, for the edit log |
| Run file | `outputs/state/team-digest-run-<YYYY-MM-DD>.md` (this skill's own file) | written before the draft goes to the composer |
| Edit log | `outputs/state/team-digest-edits.md` (this skill's own file) | every run |
| Live source data | `references/mcp-routing.md` | when the task wants live tool data |

All sources degrade to the files above when a tool is not connected. A source that is connected but fails is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

## Workflow

### 1. Preflight and find the floor

Check the sources (`references/protocols/source-preflight.md`). Read `{{DIGEST_CHANNEL}}` for the user's most recent posted digest; its post time is the floor. If the channel is unavailable, say so and ask for the floor. Never take it from a local draft.

### 2. Log the edits to the last post

Diff the last posted digest against the draft it came from in `outputs/team-digests/`. Append one dated line per kind of edit to `outputs/state/team-digest-edits.md`, with the time taken from `date` in the writing command (`references/protocols/freshness-provenance.md` rule 6). Examples of edit kinds: an entry reordered, a tier changed, a line cut, a phrasing replaced. **When an edit kind has now appeared twice, propose the change to `references/exemplar.md` itself**, with the new text ready to apply and the skill-memory entry that records it (`references/protocols/skill-memory.md`, "A Blessed Rewrite Is the Bar", item 4). Never auto-write it, and never settle for a note to review the edit. Where no matching draft exists, log that and move on.

### 3. Gather since the floor

List the projects live from `<TASK_TRACKER>`. For each one, pull movement since the floor, filtering on updated or resolved date. Pull decisions and open questions from meetings and threads in the same window. A search hit is a pointer: read each candidate to resolution (`references/protocols/skill-patterns.md` discipline #1).

### 4. Sort, then write the run file

Put each item in exactly one tier, using the Binding Rules tests. An item that fails the decided test drops to direction if it is the working plan, or becomes an open question if it is unsettled. Place every decision under the project it changes. Write the open questions to the run file, addressee first, and route an unowned one by role.

### 5. Compose, re-read, draft

Read `references/exemplar.md` first, every time: the user's blessed rewrite is the bar for shape, and its "What the rewrite changed" list is checked line by line. Re-read every listed item as it stands now (`references/protocols/surfacing.md` §1-2) and keep each one's link. Write the post outcome-first, in the Output Template's order. Save it to `outputs/team-digests/<YYYY-MM-DD>.md` and place it in the composer where the tool supports drafts. Reply with the coverage line, the open questions in full, and the edit-log result.

## Output Template

The post, written to `outputs/team-digests/<YYYY-MM-DD>.md` with the same body in the composer:

```markdown
<one-line period: since <floor date>>

<Project, from the tracker>: <the outcome that moved, in reader terms> (<link>)
  <What was decided, worded as decided: "We're moving to X"> (<decider>, <link to the source that says so>)
  Working plan: <direction, labeled as the plan, never as decided> (<link>)
```

A project carries only the lines it has. The run file, never posted:

```markdown
# Team Digest Run, <DATE> (since <floor date>)

**Swept:** <sources that answered>  **Unavailable:** <source and reason, or "none">

## Open questions
- <Addressee>: <question> (<link>)
- <Likely owner by role>: is it fair to say you own <topic>? (<link>)

## Edits to the last post
- <edit-log lines written this run, and any exemplar change proposed>
```

## Output Quality Self-Check

- [ ] Read `config/house-style.md` before drafting
- [ ] Floor taken from the last *posted* digest in the channel, not from a draft
- [ ] Project list read from the tracker this run
- [ ] Every decision sits inside the project it changes, worded as decided, with a decider and a source; no direction line is phrased as decided
- [ ] No open question in the post; each one is in the run file, opens with its addressee, and none says it has no owner
- [ ] Outcomes, not mechanisms, throughout
- [ ] Nothing posted; one draft only
- [ ] Edit log appended; any twice-seen edit kind proposed as a change to the exemplar

## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the draft, the run file, this skill's `evals.md`, `config/house-style.md`, and the sources the draft cites. Loop until zero FAILs, then log the run in `evals.md`. See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/status-update` -> when the audience is one stakeholder or an inbox, not the team channel
- `/decision-doc` -> when an item fails the decided test and needs a decider and a record before it can be called decided
- `/meeting-notes` -> when decisions or questions from a meeting in the window were never written up
- `/slack-message` -> when a question in the run file is ready to go to its addressee
- `/project-signals` -> when the run turned up dated project facts the project plan's Signals field does not yet carry

## When to Use

- On the team's digest cadence, to draft the next channel post from what moved since the last one

## When NOT to Use

- A one-off update to a named reader. Use `/status-update`
- A single message for a specific situation. Use `/slack-message`
- A pre-read for a recurring meeting's shared doc. Use `/weekly-readahead`

## Common Mistakes

- **Moving the floor on a draft.** The tell is a window that skips days nobody posted about. Only a posted digest sets the floor.
- **Promoting direction.** A plan written in the past tense reads as decided. Keep it labeled as the working plan inside its project.
- **A question in the post.** The channel can't answer it and its owner may not see it. It goes to the run file with an addressee.
- **"No owner yet."** Route the question to the likely owner by role and ask whether they own it.
- **A fixed project list.** It goes stale silently. Read the tracker every run.
- **Mechanism lines.** A line naming a PR, a ticket state, or an implementation step means nothing to half the channel. Write what it changed for them.

## Reference

- `.claude/skills/team-digest/references/exemplar.md`: read before every compose; the user's blessed rewrite and what it changed.
