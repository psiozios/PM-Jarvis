# Freshness & Provenance Protocol

**Principle: STATUS STALES FASTEST — NEVER BAKE A POINT-IN-TIME FACT INTO A STANDING DOCUMENT.**

This protocol is generic governance, not a personal voice rule — it applies to any workspace, any user. It has two halves: Side A is the eight rules themselves (documented here, optionally mirrored into memory as `feedback_` entries). Side B is how these rules get enforced automatically, via a fifth universal eval check.

## Side A: The Eight Rules

### 1. Never hardcode point-in-time status

Status — what's live, what's dropped, what's currently gating what — stales faster than any other kind of content. Derive it live from the actual current source (the tracker, the doc, the system of record) rather than asserting it from memory or from a document written weeks ago.

Treat strategy and plan documents as **directional**, not a status oracle. A roadmap says where the team intends to go; it does not reliably say what's true right now. If a status claim can't be confirmed fresh at the moment of use, say so explicitly — "unconfirmed" is a correct and useful answer; a confident guess is not.

**A snapshot of a live system is not a rule about it.** Twice, a file here recorded that one value in a tracker's vocabulary — a priority, a label, a status — looked unused on the day it was checked, and the tooling downstream then stopped emitting that value at all. An observation about one day's distribution had become a standing constraint without anyone deciding it should. Read the live vocabulary at the start of every run: which values exist now, and how the owner's own recent rows actually use them. **Those rows are the ground truth**, ahead of any note about what once looked unused.

### 2. Evergreen vs. ephemeral durability test

Before a line of content enters a living or shared document, classify it: **durable-external** (true regardless of who's watching it right now — a decision's rationale, a customer's stated need, a framework) or **ephemeral-internal** (true only as of right now — who's currently assigned, what sprint something is in, what the current blocker is).

Ephemeral state does not get asserted as standing fact in an evergreen document. Three options, in order of preference:
1. **Cut it** — if it adds nothing durable, leave it out.
2. **Route it to its live source** — link to the tracker/system of record instead of restating its current value.
3. **Quarantine it in one dated snapshot** — if a snapshot is genuinely useful, timestamp it clearly as a snapshot, not a standing claim.

When something ends (a decision reversed, a status changed, an initiative dropped), the fix is a new dated line — **"was X, no longer as of `<DATE>`"** — appended alongside the old claim, never an edit that silently overwrites it. Editing "in place" to correct stale status resets the reader's sense of how fresh the whole document is; a dated append tells them exactly what to trust and when it changed.

### 3. Shared artifacts cite only shared-accessible sources

A document other people can open must cite only sources those people can also open. Never cite a private note, a local-only file, or the assistant's own memory system as a source inside a document meant for shared consumption.

The local-to-shared boundary runs one way: content can move from local/private into a shared artifact once verified, but a shared artifact should never depend on something only the author can see. A citation nobody else can follow isn't a citation — it's an assertion wearing a citation's clothes.

**"Cannot verify" is a claim about the authoritative live source, never about your copy of it.** A local file derived from a live page — an extract, an analysis, a summary written last month — is research output, not the authority, and it starts dating the moment it is saved. Retrieve the live page first, and report cannot-verify only once the authoritative source has been asked and could not answer. `references/protocols/register.md` carries the outward-content instance: the brand system is read live, and any local mirror of it is a dated copy.

### 4. A watch list is a snapshot too

A monitor keyed on a list of names sees only those names. That is rule 1's defect in the shape of a list: the landscape on the day the list was drawn has become the boundary of what gets watched.

**Sweep the holders of the gating capability, not only the names.** Where entry turns on something few actors hold (a licence, a charter, a platform integration, a data agreement), an incumbent that already holds it ships with nothing to file, and a per-name sweep of filings and announcements never sees it coming. Each run, sweep those holders' launches: product pages, release notes, changelogs. Treat any counterparty's list of providers (a partner directory, a marketplace listing, a regulator's register, a customer's vendor list) as candidates for the watch list, and name the lists that were read.

**A quiet competitor's page reads as current.** A page untouched for six months looks the same as one checked yesterday and found unchanged, and only one of those is true. Each run, check the oldest working pages first, ordered by when their content last changed. Where nothing changed, write a dated no-change line ("checked `<DATE>`, no change") in the focus area's log, and leave the page's date alone. Re-date a page only when its content changes: `last_updated` says the content moved, and a check that moved nothing does not earn it.

### 5. "Did it ship?" is two claims, and the tracker proves neither

**Code is live:** the merged change and the handler that serves it, read in the code host or the deployed build. A spec, a PRD status, or a design is intent, not code. **Customers use it:** production records showing use in the last 30 days, read from the metrics source or the warehouse. A Done ticket, a closed epic, or a "Shipped" field proves neither claim. One draft reply called a feature shipped on the strength of Done tickets while production showed zero use.

State each claim on its own source, and name the one that is unverified rather than rounding up: "merged and deployed (link); no production use in 30 days" is a correct answer to "did it ship?". Where the code host or production data is unreachable, that claim is unconfirmed (rule 1), never inferred from the tracker.

### 6. Times, counts, and links come from a command

A mechanical value is never typed. Each one has a source that is not the agent's recall:

- **A time comes from the clock in the command that writes the file.** The stamp and the line it stamps leave together, `printf '%s | %s\n' "$(date '+%Y-%m-%dT%H:%M%z')" "<entry>" >> <log>`, so the time is the moment of writing, in local time (`references/protocols/routines.md` discipline #8). This covers lookup-log lines, run markers, run-log and eval-log rows, and a page's `created` and `last_updated`. A hand-typed future timestamp recurred after three carried fixes.
- **A count comes from a script, and its summary line is quoted.** `python3 scripts/count_rows.py <file> --by <column>` for a ledger or any table, `git diff --numstat` for pages touched, `wc -l` or `grep -c` for the rest. The output quotes the command's line verbatim. Self-graded link counts were overstated twice.
- **A link comes from a fetch before writing.** A URL is copied from the tool response that returned the item, never rebuilt from an ID or remembered. A local link is checked by `python3 scripts/check_links.py <files>`, which prints a summary line and exits nonzero on any break.
- **A gate reads the exit code.** Ingest is not done until the link check over every page it touched exits 0 (`references/protocols/knowledge-capture.md` §6). A run-log check failed nine runs in a row while the value it checked was typed by hand.

### 7. A source change re-checks every claim built on it

When a source is swapped, corrected, or re-read from a better copy, every claim that rests on it gets re-checked. One ledger row per claim goes in `outputs/ledgers/source-recheck-<source>-<date>.md`. Each row carries exactly one label, and each label has one fixed edit:

| Label | Means | Edit |
|-------|-------|------|
| `confirmed` | The new source says the same | None |
| `corrected` | The new source says otherwise | A dated correction beside the original: "was X; Y as of `<DATE>`, per `<source>`" (rule 2) |
| `inference` | No source states it; it follows from ones that do | Kept, labeled as inference where it stands |
| `unverified` | No source supports it after the window read below | Kept, with the reason it could not be verified |
| `stale` | True once, no longer checkable as current | Kept, stamped "as of `<DATE>`" |

- **Quotes are never rewritten.** A quote the new source contradicts keeps its words. The correction sits beside it. A record works the same way: its original stays, with the dated correction next to it.
- **A failed search is not evidence.** Before labeling a claim `unverified`, read the window around the moment it came from: the minutes either side in the transcript, the messages around it in the thread, the meeting's other notes. Searches miss what a read of the window finds.
- **Resolve a lookalike name by the record's account, never the transcript token.** A transcribed name that resembles two people or two customers is resolved by the account the record belongs to, not by spelling.
- **Counts come off the ledger by command** (rule 6), per label.

### 8. Spoken estimates stay spoken

A date someone says aloud is written as theirs and as an estimate: `<name> estimated <date>`. It is never written as committed. That rules out any verb or label that reads as committed, and it rules out moving the date into a field that means "committed". It becomes committed only when a written source commits to it.

**Some figures are never written at all.** `{{VERBAL_ONLY_TOPICS}}` lists the topics whose figures stay spoken. A figure on one of those topics goes into no file, no draft, no tracker, and no memory entry. Write "discussed verbally" or leave it out. Never paraphrase it, round it, or derive a date or number from it, because a derived figure discloses the same thing. Leave the slot as-is if there are none.

## Side B: Eval Enforcement

`references/protocols/skill-evals.md` already carries four universal checks (E4-E7: no AI slop, house style, human-sounding, context-grounded) that every skill's `evals.md` inherits verbatim. This protocol adds a **fifth universal check — durability** — for any skill whose output is a document meant to persist or be shared, not a one-off draft consumed once.

**Durability check (wire into `templates/skill-evals-template.md` for output-producing archetypes — Document-Writer, Analysis, Research-Synthesis):**

> No volatile point-in-time status is asserted as standing fact. Ephemeral state is either dated ("as of `<DATE>`"), routed to its live source, or absent — never baked into the document as if it were permanent.

See `templates/skill-evals-template.md` for the exact wording as it appears wired into the universal checks block.

## Durable Enforcement (Optional Memory Mirror)

Like the commitment-gate and routines protocols, these eight rules can be mirrored as `feedback_` memory entries via the format in `memory/feedback_example.md`, so the per-turn hook reinforces them even outside a session actively producing a shared document.

This protocol seeds **no real `feedback_` entry** — asserting one before the user has a concrete document or workspace to apply it to would itself violate rule #1 (a hardcoded, unearned claim). When the user's first shared, living document goes into `context-library/` or `context-library/second-brain/`, propose the relevant mirror per the knowledge-capture protocol (propose, don't auto-write).

## Cross-Reference

- `references/protocols/skill-evals.md` — where the four base universal checks live; this protocol's durability check is the fifth
- `references/protocols/knowledge-capture.md` — the propose-don't-auto-write discipline this protocol's memory mirror follows
- `context-library/second-brain/` — the second-brain wikis are the highest-risk surface for rule #1, #2, #4, #5, and #6 violations, since they're explicitly designed to compound over time
