# Routines Protocol

**Principle: A ROUTINE IS A SCHEDULE WRAPPED AROUND A SKILL, NOT A NEW SKILL.**

A routine turns an existing skill (or short chain of skills) into something that fires on a schedule, checks its own state, and reports back through a notification. This protocol is the discipline every routine follows, regardless of what it schedules or how often it fires.

See `references/protocols/notifications.md` for the outbound-notification contract routines use to report back, `references/protocols/source-preflight.md` for the source check that runs before anything else, and `setup/routine-setup.md` for the guided walkthrough that turns this protocol into a working routine.

## The Twelve Disciplines

### 1. Thin wrapper

A routine's prompt is an ordered sequence of steps — bind rules, guard, gather, decide, execute, deliver, stamp. Those steps ORCHESTRATE existing skills; they never restate a skill's internals.

The routine owns the scheduling contract (when it runs, what state it checks, how it reports). The skill owns the method (how the work actually gets done). Cite the skill — "run `/example-skill` per its definition" — and stop there. Restating a skill's steps inside a routine prompt is the anti-pattern: it wastes tokens on every fire and drifts out of sync the moment the skill changes.

### 2. State-file discipline

Each routine owns its own state, and only its own state:

- A dated output — the artifact the run produced. **Evidence the work happened. Never a guard.**
- One or more `.last-*` markers — **the only thing that means "already ran"**
- A thread pointer (where its notifications live — see `notifications.md`)
- A `.rulings.md` run file — the user's in-session rulings, read at bind-rules so they bind the next run (`references/protocols/surfacing.md` §6)

One owner per file. Never let two routines write the same state file.

**The marker goes on the transport's own confirmation of delivery, and on nothing else.** The dated output is written when the work is finished, which is before the send — so it proves the work happened, not that anyone saw it. Treating its existence as the already-ran signal costs a run the moment one dies in between: the file is on disk, the notification never landed, and every later wake reads the file and answers already-ran, forever. Nobody finds out, because the symptom is silence.

So: write the output, render it, post it, and stamp the marker only once the transport says the message is delivered (`references/protocols/notifications.md` item 2), with the time taken from `date` in the command that writes it (`references/protocols/freshness-provenance.md` rule 6). A missed stamp then means exactly one thing — this period is still owed — and the next wake retries it rather than going quietly dark. A cleared state directory produces a fresh run for the same reason: nothing local claims otherwise.

The mirror-image rule holds too. The notification surface is output and never input to the guard (discipline #3), and neither is the output file.

### 3. Idempotency from local state only

"Did this already run?" is answered from local state files — never from chat history, a prior bot message, a reply the user sent, or the contents of a downstream tool (calendar, tracker, inbox).

The notification surface is OUTPUT. It is never INPUT to the idempotency check. If a run's notification is visible in the chat thread but the local `.last-*` pointer was cleared or never written, the routine runs fresh and — if the content is unchanged — sends a duplicate-looking notification rather than silently skipping. That's the correct failure mode: a duplicate notification is recoverable (the user ignores it); a silently skipped run is not (the user has no way to know it didn't happen).

### 4. Catch-up on wake

A routine that missed its scheduled fire (laptop closed, process restarted, cron didn't trigger) runs its missed occurrence the next time it wakes — but keyed to the intended PERIOD, not the fire date.

Guard by the period key in the marker, not by day-of-week and **not by whether the dated output file exists** (discipline #2). A daily routine that should have fired Tuesday but wakes Wednesday morning still owes Tuesday if no confirmed-delivery marker carries Tuesday's key — it does not silently skip to today and pretend Tuesday never happened, and a Tuesday output file sitting there unsent does not count as Tuesday having happened.

### 5. Cloud default, local interim

Two hosting choices, stated explicitly for every routine — never left implicit:

- **Cloud** (server-side scheduling) is the default. It fires even when the local machine is closed, and its minimum practical interval is roughly an hour.
- **Local** (a cron or scheduler on the user's own machine, or an in-session interval) is the interim option for two cases only: work-hours sub-hourly cadence, or in-session back-and-forth where the user is actively present.

State which one a given routine uses and why. Don't default silently — an unstated hosting choice is how routines quietly stop firing when a laptop sleeps.

### 6. Cron gotchas

Day-of-week ranges and lists (`MON-FRI`, `MON,WED,FRI`) are unreliable across some schedulers. Prefer a **daily cron plus an in-prompt day-skip guard** for anything except a contiguous weekday range that the target scheduler is verified to support.

Always verify the scheduler's **computed next-run time**, not the human-readable label it displays — labels lie more often than computed timestamps. One-time "fire-at" tasks auto-disable after firing and do not self-re-arm; if a routine needs to recur, it must use a recurring cron, not a chain of one-time fires.

### 7. Autonomy gate

Headless (unattended) routines get broad read access by default, and a shell on the main thread only (discipline #11). Write-to-others tools — messages to anyone but the user, email sends, ticket creation, edits to shared docs, calendar invites — are **not** on the unattended autonomy allowlist. Calling one blocks and prompts, every time, run headless or not.

The only permitted outbound action for an unattended routine is its own self-notification (see `notifications.md`). Writes to the user's own systems (their own task list, their own draft folder) run end-to-end only when the user has given explicit standing approval for that specific routine, or the surface is set to `draft-in-place` in `config/write-surfaces.md`, within that row's limits. Absent that approval, an unattended run lists the proposed writes and stops — it does not guess that silence means yes.

This is enforced at the tool layer, not by the routine's prompt. A routine prompt that says "don't message anyone" is a suggestion; a tool-layer allowlist is a guarantee.

### 8. Timezone-portable

Compute ALL time in the machine's local timezone — never a hardcoded zone. This covers every time-sensitive decision a routine makes: the day-key used for the dated output filename, the already-ran guard, the weekday/weekend skip, period boundaries (start/end of day, week, month, quarter), read windows ("last 24 hours"), and any timestamp displayed to the user.

A routine hardcoded to UTC (or to the timezone of whoever wrote it) silently misfires for a user in a different timezone — it fires at the wrong wall-clock hour, or worse, computes the wrong day-key entirely near midnight.

### 9. Preflight before the guard

**A routine checks its sources before it checks whether it already ran.** Preflight is step one, ahead of the idempotency guard, because the answer changes what the run should say about itself: a run that reaches four of five sources produces a four-source digest, and the reader needs to know which four.

Run the registered checks per `references/protocols/source-preflight.md`. Then:

- A source that comes back `bad` or `missing` is **named in the notification with its reason** and excluded from any list of sources swept. The run continues on what answered.
- **An OAuth-only source is never retried unattended.** The refresh needs a browser and there isn't one. Report `reauth-interactive` once and move on; a retry loop against a consent screen burns the run and still ends with no data. Re-auth is the user's action, and the notification's job is to tell them it is waiting.
- A run where **every** source failed still reports. A silent routine is indistinguishable from a routine that stopped firing, which is the failure mode discipline #2 exists to prevent.

### 10. Cap the pre-send eval, and split it by reader

**Before the send, one scoring agent, one remediation round, then the send.** The agent reads the composed body (one pass per send, not one loop per chained skill) and scores only the criteria the reader's rejections turn on: each item current, the user's to act on, and linked (`references/protocols/surfacing.md`); the coverage line true (discipline #9); and anything this reader has sent back before. The routine names those criteria in its own Formal Eval section. The universal writing checks (`references/protocols/skill-evals.md` E4-E7) join that pass only where this reader has rejected on them; otherwise they run after delivery with the bookkeeping. The run applies one round of fixes and sends. There is no re-score.

**Bookkeeping checks run after delivery.** A check on an artifact the reader never opens (the ledger, the lookup log, state files, the eval results log, the marker) runs once the send is confirmed. A fail is reported in the next reply, which a pending fail makes non-empty, and never holds a send.

**Why the cap.** The rule it replaces was "block the send until fixed", with no limit. In one routine that gate ran four passes and 35 minutes, 47% of a 74-minute run, and every defect it caught was one the run itself had created. The interactive loop in `references/protocols/skill-evals.md` is unchanged; a routine binds this cap as its own constraint on the skills it calls, the way any caller adds its own constraints (`references/protocols/prompt-architecture.md` rule 3).

### 11. An unattended run never hits a shell prompt

**Nobody is there to answer a permission prompt, so a run that raises one has stopped.** Every agent a routine spawns is the no-shell agent, `.claude/agents/routine-worker.md` (`disallowedTools: Bash`). That includes the pre-send scorer (discipline #10) and any agent a chained skill spawns. It has every other tool, and with no shell it cannot raise a terminal prompt.

- **Content files go through native Write and Edit, on every thread.** Never a heredoc or an inline script: a long one overflows the auto-approval check and lands as a manual prompt.
- **The main thread keeps the shell for short commands:** `git`, `curl`, `date`, and this repo's own checks in `hooks/` and `scripts/`. Approve those in your permission settings before the first unattended fire.
- **A step that needs a command runs on the main thread.** The worker hands it back and leaves the value blank (`references/protocols/freshness-provenance.md` rule 6).

### 12. A re-run is a full run

**When the user asks for a re-run, every step runs again and every source is read again.** The guard (discipline #3) stops a wake that already ran. It never shortens a run the user asked for. Anything they paste with the ask adds to the run and narrows nothing.

The reply is the complete digest of what awaits the user, carried items included, each one re-read as it stands now (`references/protocols/surfacing.md` §1). It is never a delta against the earlier run and never "see the file". **One exception:** the `/decision-log` section, where a routine runs it, shows only its changes.

Writes the earlier run already made are read back, not repeated. The dated output is overwritten in place.

## Worked Example

`routines/example-daily-digest/SKILL.md` is a fully commented skeleton implementing all twelve disciplines. Copy it as the starting point for a new routine — see `setup/routine-setup.md` for the guided walkthrough.

## Durable Enforcement

Five of the disciplines above are easy to silently regress on once a routine has shipped: cloud-default, catch-up-on-wake, thin-wrapper, notify-by-mention (see `notifications.md`), and local-timezone. Each may optionally be mirrored as a `feedback_` memory entry via the format in `memory/feedback_example.md`, so the per-turn memory hook reinforces it even outside an active routine-authoring session.

This protocol seeds no real `feedback_` entry — that would assert a rule before the user has a routine to apply it to. When the user's first routine goes live, propose the relevant mirrors per the knowledge-capture protocol (propose, don't auto-write).
