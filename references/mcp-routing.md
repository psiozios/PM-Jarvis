# MCP Routing

This file defines how natural-language queries route to the right MCP server or context-library fallback.

## Connected MCPs

| MCP | Purpose | Category | Auth | Used In | Key Tools |
|-----|---------|----------|------|---------|-----------|
| _None connected yet_ | Run `/connect-mcps connect to [tool]` to get started | - | - | - | - |

**An empty registry is the correct shipped state, not a defect.** This is a template; no tool is connected until the user connects one. The routing rules below work on trigger phrases and fall back to `context-library/` files, so a skill pointing here with nothing connected degrades rather than breaks.

<!-- After connecting MCPs, entries appear like:
| Amplitude | Product analytics | Analytics | token | feature-metrics, impact-sizing, retention-analysis | query_insights, get_funnels, cohort_analysis |
| Linear | Project management | PM Tools | oauth | create-tickets, meeting-notes, status-update | create_issue, update_issue, search_issues |
-->

**The Auth column is load-bearing.** An `oauth` source cannot repair itself in an unattended run — the refresh needs a browser and a human, and the failure arrives as an empty result rather than an error. Record the auth type when you connect the tool and register a check for it in `config/source-preflight.json`. See `references/protocols/source-preflight.md`.

## Search Dialects

**Verified per tool, dated, never assumed.** Two search tools that both take a string do not behave the same way, and the difference is invisible until a query returns a wrong answer with no error. Fill a row in only once you have run the probes; an unverified row is worse than an empty one.

| Source | Terms combine as | `OR` supported | Quoted phrase | Punctuation | Verified |
|--------|-----------------|----------------|---------------|-------------|----------|
| _None verified yet_ | - | - | - | - | - |

<!-- After probing, entries look like:
| Linear | AND (every term must match) | no — `OR` matches literally | no | hyphens stripped, `on-boarding` = `onboarding` | 2026-09-11 |
| Gmail | AND | yes, uppercase `OR` | yes, `"..."` | dots ignored in addresses | 2026-09-11 |
-->

**The four probes.** Against one record you know exists, in this order:

1. **One distinctive term from it** — establishes the tool answers at all. Zero hits here means the tool is broken or the record is not indexed; stop and find that out before reading anything into probes 2-4.
2. **Two terms, both present in that record** — a hit means terms are combined permissively or the tool ANDs and both matched; proceed to 3.
3. **Two terms, one present and one absent** — a hit means OR-ish, zero means AND. This is the probe that matters most, because an AND-only tool turns a multi-term query into a false zero.
4. **The same two terms joined with `OR`** — if this returns zero while probe 1 returned hits, `OR` is being matched as a literal word, not read as an operator.

Then probe punctuation: the closed, hyphenated, and spaced spellings of one noun you know appears, each as its own query. Different hit counts mean the spellings are not interchangeable and each is a separate query for the rest of time.

**Why this is not optional.** An AND-only tool given a boolean returns zero hits and no error, and that zero reads exactly like a real null. The consequence lands downstream in `references/protocols/evidence-ledger.md` — a candidate killed on a false zero is a commitment silently dropped, and nobody ever learns it was dropped.

## Source Hierarchy per Domain

**Where two sources cover the same domain, this table owns their order, and no skill restates it.** A skill names the domain and reads the row.

| Domain | Primary | Secondary (enrichment only) | Stand-in when primary is unavailable | Set |
|--------|---------|-----------------------------|--------------------------------------|-----|
| _None set yet_ | - | - | - | - |

<!-- A row looks like:
| <domain, e.g. call transcripts> | <PRIMARY_SOURCE> | <SECONDARY_SOURCE> | <STAND_IN or "none"> | <YYYY-MM-DD> |
-->

- **The primary answers; the secondary enriches.** A secondary adds detail to a record the primary already holds. It never adds a record of its own where the primary was read.
- **One record, counted once.** Where both sources hold the same record, it is one item, matched on the record's own key, and it is counted once.
- **A stand-in is stated.** When the primary is unavailable and the stand-in answers instead, the output says so: "<stand-in> in place of <primary>, which was unavailable: <reason>".
- **An unavailable vector is named, never dropped.** A source in the hierarchy that did not answer appears in the coverage line with its reason (`references/protocols/source-preflight.md` §5). That holds even when a stand-in covered for it.

**A source swap or rename sweeps the tree in one commit.** Grep the old name across skills, routines, context docs, and scheduler entries, and fix every hit in the same commit as the swap. Any hit the sweep misses keeps routing to a source that no longer exists, and nothing errors to say so. Append-only logs keep the old name: a log line records what was true when it was written (`references/protocols/knowledge-capture.md` §6). Every claim built on the old source is then re-checked (`references/protocols/freshness-provenance.md` rule 7).

## Tracker Write Shapes

**This section owns tracker tool names and argument shapes.** A skill or routine names the operation ("edit the ticket") and points here, so a new server version is one edit.

**To connect Jira, use Atlassian MCP v2:** `https://mcp.atlassian.com/v2/mcp`. v1 connections start exposing v2 tools on 1 March 2027. Moving is a source rename, so the sweep above applies to v1 tool names.

| Operation | Tool name | Shape on Atlassian MCP v2 | Verified |
|-----------|-----------|---------------------------|----------|
| Create or edit a ticket | _from the live tool list_ | `fields` is a list of name and value, one entry per field | - |
| Write a body | _from the live tool list_ | Markdown or HTML | - |
| Write checkboxes | _from the live tool list_ | An HTML task list. Read the ticket back after writing and confirm the boxes are there | - |
| Search, move status, change sprint, change rank | _from the live tool list_ | _fill in when you connect_ | - |

Copy each tool name from the connected server, never from memory, and date the row. Another tracker gets its own rows in the same shape.

## Query Routing Rules

### Warehouse Queries --> `<WAREHOUSE>` (BigQuery, Snowflake, Postgres, Redshift), Read-Only

Trigger phrases: "join", "cohort split", "query the warehouse", `/warehouse-brief`. Read `context-library/metrics/warehouse-map.md` before the first query, `SELECT` only, inside its cost limits.

- **Fallback:** none. No warehouse, no brief; dashboards and exports are what the user already sees

### Analytics Queries --> Analytics MCPs (Amplitude, Mixpanel, Posthog, Pendo)

Trigger phrases: "metrics on", "funnel for", "retention for", "conversion rate", "DAU", "MAU"

- If multiple analytics MCPs connected, ask which to use
- **Fallback:** `context-library/metrics/` for exported data

### Feature Performance --> Analytics MCPs + Context Files

Trigger phrases: "how is feature X performing", "numbers for", "results of"

- Check analytics MCP first, then `context-library/prds/` and `context-library/metrics/`

### "Did It Ship?" --> Code Host + Production Data, Never the Tracker Alone

Trigger phrases: "did X ship", "is X live", "already shipped", "launched"

- Two lookups, two claims (`references/protocols/freshness-provenance.md` rule 5): the merged change and its handler from the code host or codebase, then production use over the last 30 days from the analytics MCP or the warehouse
- **Fallback:** none for either claim. A tracker status is reported as tracker status, and the unreached claim is named unconfirmed

### Task / Ticket Queries --> PM MCPs (Linear, Jira)

Trigger phrases: "open tasks", "status of epic", "create ticket", "update ticket"

- If multiple PM MCPs connected, ask which to use
- Before any write, read Tracker Write Shapes above
- **Fallback:** `context-library/meetings/` for action items

### User Research --> Research MCPs (Dovetail) + Research Files

Trigger phrases: "users say about", "research on", "quotes about"

- Check research MCP first, then `context-library/research/`

### Competitor Intelligence --> Web Search + Competitive Files

Trigger phrases: "competitor doing", "how does X compare"

- Check `context-library/research/competitive-*.md` first, then web search

### Outward Content --> Brand / Design System MCPs (Figma, brand or style-guide services)

Trigger phrases: "launch copy", "announcement", "changelog", "release notes", "in-app copy", "onboarding copy", "help doc", "case study", "customer email"

- **Read the brand or style system live, before drafting.** It is the register authority for outward content — see `references/protocols/register.md`
- If a design system MCP is connected, query it for voice, vocabulary, and product naming rather than inferring them. Product UI is not outward content: mockups trace the front-end code (`references/protocols/register.md`, UI Authority)
- **Fallback:** a local mirror in `context-library/`, used only when the live system is unreachable, cited with its snapshot date, and never treated as the authority
- Positioning and messaging docs are **not** a fallback for voice — they answer a different question

### Strategy / Decisions --> Context Library

Trigger phrases: "why did we decide", "strategy for", "decision log"

- Search `context-library/decisions/` and `context-library/strategy/`

### Meeting Notes / Action Items --> Context Library + PM MCPs

Trigger phrases: "action items from", "notes from meeting"

- Check `context-library/meetings/` first, then PM MCPs for task status

## Connecting New MCPs

Use `/connect-mcps connect to [tool name]` for guided setup.

**Priority order:** Remote MCP servers > Local servers > Manual OAuth/tokens

**After connecting:**
1. Test the connection and discover available tools
2. Record the auth type, and register a preflight check for the source in `config/source-preflight.json`
3. Run the four probes above and fill in this tool's Search Dialects row, dated
4. Map the MCP to relevant skills
5. Update this routing table and, for a tracker, Tracker Write Shapes. Where the tool overlaps a source already connected, set its place in Source Hierarchy per Domain
6. Save integration log to `outputs/mcp-integration-logs/`

## Graceful Degradation

All skills work without MCPs by falling back to context-library files and manual user input. MCPs are optional enhancements, not requirements.

**Three failure modes, not one.** *Not connected* is the case this file was written for. *Connected but failing* — an expired token, a revoked scope, an OAuth refresh with no browser — is the dangerous one, because the tool answers with an empty result and the source leaves the run without saying so. *Connected and empty* is a real zero and a finding about the window. Only the last of the three may be read as data. `references/protocols/source-preflight.md` carries the check contract and the rule that a failed source is named with its reason and never counted as swept.
