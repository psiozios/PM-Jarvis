# Feature-Request Pass

Bulk reference for `/voice-of-customer`, Step 5. Run it when the period holds call or interview transcripts, and before any feature ask reaches `{{IDEA_BOARD}}`. This file owns the check. `/feature-request-analysis` points here.

If `{{IDEA_BOARD}}` is unfilled, stop after §1: the asks go in the report with their evidence, and the report says no board was checked.

## 1. What lets an ask in

**A transcript line you opened and read, linked to that line.** A call summary, a search snippet, or a colleague's recap points to a line and is not one. Asks from tickets, reviews, or surveys stay in the report's themes. Each ask carries:

| Field | Holds |
|-------|-------|
| Ask | What they asked for, in their words |
| Client | Who asked, from the call's own record |
| Line | Deep link to the transcript line |
| Stated volume | The number the caller gave, as they gave it. "Not stated" otherwise. Never estimated |
| Gate | What stands between the ask and a yes, from the list below. Add "(inferred)" when it is your reading and nobody on the call said it |

- **engineering:** we would have to build it
- **partner:** a third party has to provide or allow it
- **regulatory:** a rule, a license, or a legal review decides it
- **not offered:** outside what we sell
- **unclear:** the call doesn't settle it

## 2. Check every ask before proposing anything

Each ask gets a ledger row and its own lookups, logged as they return, one distinctive noun per query (`references/protocols/evidence-ledger.md` §1-2). In this order:

1. **Past digests.** Search earlier reports and ledgers for the same ask from the same client. A match is not a new ask. Look up what was done with it.
2. **The whole idea board, open and closed.** A default view that hides closed ideas hides the duplicates and the refusals.
3. **The matching idea in full,** description and every comment. A client can be named in either.
4. **Duplicate closures.** "Closed as a duplicate of X" is not a refusal. Go to X, and keep going until the idea you reach is not itself a duplicate. The ask belongs there.
5. **Roadmap epics,** for work already planned that has no idea on the board.

| What the check finds | What happens |
|----------------------|--------------|
| A live idea, client not on it | Upvote it: add the client, the stated volume, the gate, and the line |
| A live idea that already names the client | Nothing. `KILL` row quoting where the client is named |
| An idea closed as won't implement | No new idea. One line under "Declined before": the closing reason and what this ask adds |
| A roadmap epic and no idea | No new idea. One line under "Already covered" with the epic's link |
| Nothing, after open and closed were both searched | Submit a new idea |
| A match you can't settle | One-line question (`references/protocols/evidence-ledger.md` §4) |

## 3. One action per idea

Merge the list by the idea each action lands on. Two clients on one idea are one upvote line naming both, and two asks for the same job are one new idea. No idea appears twice.

**The board is shared, so its writes follow its row in `config/write-surfaces.md`.** With no standing approval, show the numbered list and wait. Then make each approved write yourself:

- **Re-read the idea just before writing.** If the client has been added since the check, drop them.
- **A new idea uses the board's own fields,** read live this run. A field no source fills stays empty, and a computed score or vote total is never typed (`references/protocols/tracker-writes.md` §2).
- **Read each write back,** then report one line per idea with its link.

## 4. When the tracker is down

If the board or the roadmap can't be read, submit nothing. The asks go in the report under "Not checked", with the source named as unavailable and why. Carry their keys in `outputs/state/carried-voice-of-customer.json`, and check them first on the next run (`references/protocols/evidence-ledger.md` §4, carried rows).

## 5. The report section

```markdown
## Feature Requests

**Checked against:** idea board (open and closed), roadmap epics, past reports back to <DATE>

| # | Idea | Action (upvote / new) | Clients added | Stated volume | Gate | Transcript lines |
|---|------|-----------------------|---------------|---------------|------|------------------|

**Already covered:** <ask, client, and where: named on the idea, planned in an epic, or raised in a past report>
**Declined before:** <ask, client, closed idea, its closing reason, what this ask adds>
**Not checked:** <ask, client, and the source that was unavailable; "none">
```
