---
name: <ROUTINE_NAME>
description: "<ONE LINE: what this routine orchestrates and why it's scheduled>"
disable-model-invocation: true
user-invocable: false
---

<!--
Blank routine template. See routines/example-daily-digest/SKILL.md for a
filled worked example, and setup/routine-setup.md for the guided walkthrough
that fills this in step by step. Read references/protocols/routines.md
before filling this out — every step below cites a discipline from that
file rather than restating it.
-->

## What This Routine Does

<ONE LINE>

Orchestrates: `<SKILL_NAME>` (cite it — see discipline #1, thin wrapper. Do not restate the skill's internals here).

## Schedule

- **Period:** <daily | weekly | monthly | quarterly | custom cron>
- **Host:** <cloud (default) | local — state which and why, discipline #5>
- **Cron expression:** `<CRON_EXPRESSION>`
- **Timezone:** machine-local, computed at run time (discipline #8)

## State Files I Own

<!-- One owner per file (discipline #2). List every file this routine writes. -->

| File | Purpose |
|---|---|
| `routines/<ROUTINE_NAME>/outputs/YYYY-MM-DD-<slug>.md` | Dated output — evidence the work happened, never a guard |
| `routines/<ROUTINE_NAME>/.last-run-<period>` | Already-ran guard — written only on confirmed delivery |
| `routines/<ROUTINE_NAME>/.last-checkpoint-<period>-<name>` | One per checkpoint, for a routine that pings more than once a period (`notifications.md` item 6). Omit the file if this routine pings once |
| `routines/<ROUTINE_NAME>/.thread-pointer.json` | Notification thread anchor(s) — copy-only, pruned per `notifications.md` item 7 |
| `routines/<ROUTINE_NAME>/.rulings.md` | The user's rulings from replies, one dated line each — read at bind-rules (`references/protocols/surfacing.md` §6) |

## Step Skeleton

### 1. Bind rules

Read `references/protocols/routines.md`, `references/protocols/notifications.md`, `references/protocols/source-preflight.md`, `references/protocols/surfacing.md`, and your notifier config (`config/notifier-example.md` or equivalent). Read this routine's `.rulings.md`: each ruling binds what this run lists.

### 2. Preflight

Run the registered source checks (discipline #9). Record which sources came back `live`, and which came back `bad` or `missing` with the reason. Continue on whatever answered — but carry the unavailable list into the notification body, and never count a failed source among the sources swept. An `oauth` source reporting `reauth-interactive` is not retried here; say it needs the user and move on.

### 3. Guard

Compute the current period key in local time. Check it against `.last-run-<period>` (discipline #3: local state only, never chat history or downstream tool state). Missing/stale key → proceed, including catch-up for a missed prior period (discipline #4). A re-run the user asked for skips this step and runs all the others in full (discipline #12).

### 4. Gather

Read context per `<SKILL_NAME>`'s own Context Routing Logic table — don't duplicate that table here.

### 5. Decide

Run `<SKILL_NAME>` per its definition. Every agent spawned here, by this routine or by the skill, is `routine-worker` (discipline #11).

### 6. Execute

Apply the autonomy gate (discipline #7) to any proposed write:

- Standing approval on record for this routine → apply.
- No approval → list and stop.
- Write-to-others (anyone but the user, email, ticket, shared doc, invite) → never call unattended.

### 7. Deliver

In order: re-read each listed item as it stands now, run the capped pre-send eval (one `routine-worker` scoring the reader's criteria, one remediation round, no re-score; bookkeeping checks wait until after the send — discipline #10), write the dated output with the native Write tool (discipline #11), render the summary in the conversation with every item's deep link intact, then post (`references/protocols/surfacing.md`). Rendering before posting matters — the notification must not arrive before the thing it points at exists (`notifications.md` item 3). See SENDING / THREADING below.

### 8. Stamp

Advance `.last-run-<period>` **only on the transport's confirmation of delivery**. The marker is the only already-ran signal; the dated output is evidence the work happened and is never a guard (discipline #2). Unconfirmed send → marker untouched, period still owed.

## SENDING

```
notifier.send(
  identity   = <BOT_IDENTITY>,
  target     = <USER_ID>,
  thread_key = "<period>|<anchor-id>",
  body       = <rendered output summary>,
  notify     = <true | false>,   # material update vs no-op — notifications.md item 5
)
```

## THREADING

```
if .thread-pointer.json has no entry for current period key:
    anchor = notifier.post_new_thread(target=<USER_ID>, title="<period date>")
    save .thread-pointer.json[period_key] = anchor.thread_id
else:
    anchor = load .thread-pointer.json[period_key]

notifier.reply_in_thread(anchor.thread_id, body, notify=<see SENDING>)
```

Self-heal on a missing anchor per `notifications.md` item 8: re-post, overwrite the pointer, retry once.

## On-Reply Continuation

`routine-responder` runs this section when the user replies in the thread. Re-read each item the reply touches, answer the asks in the user's order, and stop; extra findings wait for the next run. Write any ruling in the reply to `.rulings.md` as one dated line (`references/protocols/surfacing.md` §5-6). A reply asking for a re-run starts this routine again from step 1 and gets the complete digest back (discipline #12).

## Fill These

- [ ] `<ROUTINE_NAME>` replaced everywhere (frontmatter, file paths)
- [ ] `<SKILL_NAME>` names a real, existing skill
- [ ] Period, host, and cron expression chosen and next-run verified
- [ ] `<USER_ID>` and `<BOT_IDENTITY>` replaced with real notifier identity values
- [ ] State files table matches what the routine actually writes
- [ ] Every spawned agent is `routine-worker`, and the main thread's shell commands are approved in your permission settings
- [ ] Schedule registered with your scheduler (cloud or local)
- [ ] First-fire verification run per `setup/routine-setup.md` Step 7

## Cross-Skill Links

- **Setup:** `setup/routine-setup.md`
- **Reply handling:** `.claude/skills/routine-responder/`
- **Protocol:** `references/protocols/routines.md`, `references/protocols/notifications.md`
