---
name: team-digest
description: Draft one team channel post covering project movement, decisions, and open questions since the last digest you actually posted. Decided, direction, and open stay apart. Drafts into your composer and never posts. Learns from how you edit each post before sending.
user-invocable: true
disable-model-invocation: false
---

Drafts one post for `{{DIGEST_CHANNEL}}` covering what moved since the last digest the user actually posted: project movement, decisions, and open questions, written for a mixed audience. The draft goes into the user's composer or `outputs/`, and the user sends it. The skill also learns from the user's edits: each run compares the post that went out with the draft it was built from.

## Quick Start

**What to provide:** Nothing required. The window starts at the last posted digest.

```
/team-digest                -> draft since the last posted digest
/team-digest --since 7d     -> override the floor for this run only
```

**What you get:** One draft post in your composer (or `outputs/team-digests/` where the chat tool cannot hold a draft), a coverage line, and a log of what you changed in the last post. Nothing is posted.

## Binding Rules

Defers to `config/house-style.md` for voice and word choice, and to `references/protocols/register.md` for structure: this piece travels to a mixed audience.

- **Draft only, one draft.** Never call a send or post tool. A re-run replaces the composer draft rather than adding a second one (`references/protocols/knowledge-capture.md` §5).
- **The floor is the last posted digest, and only a posted one.** Read it from `{{DIGEST_CHANNEL}}` itself. A draft in the composer or in `outputs/` that never went out does not move the floor, so a run that was drafted and not sent re-covers its own window.
- **Three tiers, never blended.**
  - **Decided:** carries a named decider *and* a linked source that says it was decided. If either is missing, it is not a decision.
  - **Direction:** the working plan. It sits inside its project's entry, labeled as the working plan, and is never promoted to decided.
  - **Open:** each question opens with its addressee. An unowned question goes to the likely owner by role, phrased "is it fair to say you own …?". It is never parked as ownerless.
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
| Edit log | `outputs/state/team-digest-edits.md` (this skill's own file) | every run |
| Live source data | `references/mcp-routing.md` | when the task wants live tool data |

All sources degrade to the files above when a tool is not connected. A source that is connected but fails is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

## Workflow

### 1. Preflight and find the floor

Check the sources (`references/protocols/source-preflight.md`). Read `{{DIGEST_CHANNEL}}` for the user's most recent posted digest; its post time is the floor. If the channel is unavailable, say so and ask for the floor. Never take it from a local draft.

### 2. Log the edits to the last post

Diff the last posted digest against the draft it came from in `outputs/team-digests/`. Append one dated line per kind of edit to `outputs/state/team-digest-edits.md`, with the time taken from `date` in the writing command (`references/protocols/freshness-provenance.md` rule 6). Examples of edit kinds: a section reordered, a tier changed, a line cut, a phrasing replaced. **When an edit kind has now appeared twice, propose a skill-memory entry** describing it, per `references/protocols/skill-memory.md` (propose, never auto-write). Where no matching draft exists, log that and move on.

### 3. Gather since the floor

List the projects live from `<TASK_TRACKER>`. For each one, pull movement since the floor, filtering on updated or resolved date. Pull decisions and open questions from meetings and threads in the same window. A search hit is a pointer: read each candidate to resolution (`references/protocols/skill-patterns.md` discipline #1).

### 4. Sort into tiers

Put each item in exactly one tier, using the Binding Rules tests. An item that fails the decided test drops to direction if it is the working plan, or becomes an open question if it is unsettled. Write every open question addressee-first, and route an unowned one by role.

### 5. Compose, re-read, draft

Read `references/exemplar.md` first, every time: the user's blessed rewrite is the bar for shape, and its "What the rewrite changed" list is checked line by line. Re-read every listed item as it stands now (`references/protocols/surfacing.md` §1-2) and keep each one's link. Write the post outcome-first, in the Output Template's order. Save it to `outputs/team-digests/<YYYY-MM-DD>.md`, place it in the composer where the tool supports drafts, and reply with the coverage line and the edit-log result.

## Output Template

Write to `outputs/team-digests/<YYYY-MM-DD>.md`, and the same body to the composer.

```markdown
<one-line period: since <floor date>>

<Project, from the tracker>: <the outcome that moved, in reader terms> — <link>
  Working plan: <direction, labeled as the plan, never as decided> — <link>

Decided
- <what was decided> — <decider>, <link to the source that says so>

Open
- <Addressee>: <question> — <link>
- <Likely owner by role>: is it fair to say you own <topic>? — <link>
```

Above the draft, in the reply only: **Swept:** / **Unavailable:** coverage line, and the edit-log lines written this run.

## Output Quality Self-Check

- [ ] Read `config/house-style.md` before drafting
- [ ] Floor taken from the last *posted* digest in the channel, not from a draft
- [ ] Project list read from the tracker this run
- [ ] Every decided line has a decider and a source; no direction line is phrased as decided
- [ ] Every open question opens with its addressee; none says it has no owner
- [ ] Outcomes, not mechanisms, throughout
- [ ] Nothing posted; one draft only
- [ ] Edit log appended; any twice-seen edit kind proposed as a skill-memory entry

## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the draft, this skill's `evals.md`, `config/house-style.md`, and the sources the draft cites. Loop until zero FAILs, then log the run in `evals.md`. See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/status-update` -> when the audience is one stakeholder or an inbox, not the team channel
- `/decision-doc` -> when an item fails the decided test and needs a decider and a record before it can be called decided
- `/meeting-notes` -> when decisions or questions from a meeting in the window were never written up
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
- **"No owner yet."** Route the question to the likely owner by role and ask whether they own it.
- **A fixed project list.** It goes stale silently. Read the tracker every run.
- **Mechanism lines.** A line naming a PR, a ticket state, or an implementation step means nothing to half the channel. Write what it changed for them.

## Reference

- `.claude/skills/team-digest/references/exemplar.md` — read before every compose; the user's blessed rewrite and what it changed.
