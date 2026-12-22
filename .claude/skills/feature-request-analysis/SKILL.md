---
name: feature-request-analysis
description: Synthesize and prioritize feature requests from multiple sources. Cluster by theme, score by frequency and strategic fit, surface the real job-to-be-done beneath each request, and translate into roadmap-ready recommendations.
user-invocable: true
disable-model-invocation: false
---

# /feature-request-analysis - Turn Requests into Roadmap Signal

Feature requests are symptoms. The job is to find the underlying need — and decide if building for it is the right call.

## Quick Start

```
/feature-request-analysis

Tell me:
1. Source(s) of requests (support tickets, NPS, sales calls, user interviews, community, etc.)
2. Time period covered
3. Product area or "all" for full backlog
4. Do you want: --prioritize (what to build next) or --cluster (thematic grouping only)?

Paste raw requests, or I'll check context-library/research/ first.

Output: outputs/analyses/feature-requests-[area]-[date].md
```

---

## Context Routing

| Source | Files/Folders | Search Terms | What to Extract |
|--------|---------------|--------------|-----------------|
| User Research | `context-library/research/*.md` | request, want, wish, feature | Verbatim requests with context |
| Meeting Notes | `context-library/meetings/*.md` | feature, ask, sales, customer | Sales and CS feature asks |
| VoC Reports | `context-library/research/voc-*.md` | request, feature, missing | Prior themes to avoid duplication |
| Strategy | `context-library/strategy/*.md` | roadmap, priorities, bets | Filter requests by strategic fit |
| PRDs | `context-library/prds/*.md` | scope, out of scope | What's already planned |
| Idea board | `{{IDEA_BOARD}}` | the request's own noun, open and closed | Whether the idea is already there |

---


For live tool data (task tracker, chat platform, issue tracker, metrics source), route through `references/mcp-routing.md` — read it when the task wants data no local file holds. All sources degrade to the files above when a tool is not connected. A source that is connected but fails — an expired credential, a revoked scope, an OAuth refresh with no browser — is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

Bulk reference in this skill's own `references/`: `scoring-scale.md` — read at Step 2, before scoring any cluster.

## Step 0: Context Check

Before analyzing raw requests:
1. Check `context-library/research/` for prior feature request analyses — avoid re-clustering what's already been synthesized
2. Check `context-library/strategy/` for current roadmap priorities — filter requests against strategic bets
3. Check `context-library/prds/` for in-flight work — remove duplicates
4. Check `{{IDEA_BOARD}}`, open and closed, the way `.claude/skills/voice-of-customer/references/feature-request-pass.md` §2 describes. That file owns the check, including duplicate closures and clients already named on an idea

Each of these four removes candidates, so discipline #9 of `references/protocols/skill-patterns.md` binds: write the ledger before the cluster list exists, give each request its own targeted lookup keyed on its own nouns rather than relying on the sweep, and report the killed rows beside the clusters. "Already covered by X" is a `KILL` only with X named and its evidence quoted.

---

## Step 1: Cluster by Job-to-Be-Done

Group requests by the underlying job, not by the specific feature asked for. Users ask for solutions; your job is to find the problem.

**Clustering questions:**
- What is the user trying to accomplish when they ask for this?
- When do they need this capability?
- What are they doing today instead?
- What outcome defines success for them?

**Cluster format:**
```
## Cluster: [Job name - verb + object + context]
Example: "Export data to share with finance team"

Requests in this cluster:
- "CSV export" — [source, date]
- "Download report" — [source]
- "Send to my boss" — [source]
- "Connect to Excel" — [source]

Users affected: [rough count or %]
Current workaround: [what they do today]
Underlying job: As a [user type], when [situation], I need [outcome], so that [why it matters].
```

---

## Step 2: Score Each Cluster

Score each cluster on four dimensions against **fixed anchors** — a 5 must mean the same thing in a thin month as in a heavy one, or clusters from different periods cannot be ranked together. Write the factors into the tracker's own fields and let it compute; never type a computed score. An unassessed dimension stays empty and drops out of the denominator rather than scoring 1.

The dimensions, the anchors, the weighted formula, and the 4.0 threshold: `references/scoring-scale.md`. Governing rules: `references/protocols/tracker-writes.md` §§1-4.

---

## Step 3: Distinguish Request from Need

For each high-scoring cluster, answer:

**What they're asking for:** [Specific feature request]
**What they actually need:** [Underlying job or outcome]
**Why the gap matters:** [If we build exactly what they asked, will it solve the real problem?]
**Alternative approaches to the same need:** [Other ways to solve this without building what was requested]

---

## Step 4: Apply the Feasibility Filter

Before escalating to roadmap:

| Question | Why it matters |
|----------|---------------|
| Is this something we should own? | Or does another tool already do this well? |
| Does this pull us toward or away from our core use case? | Surface area risk |
| Can we solve 80% of the need with 20% of the scope? | Lightweight solution option |
| Is this a now-problem or a future-problem? | Timing matters |

---

## Output Template

```markdown
# Feature Request Analysis: [Area] — [Period]

**Date:** [date]
**Period covered:** [range]
**Sources analyzed:** [list with counts]
**Total requests reviewed:** [N]
**Clusters identified:** [N]

---

## Top Clusters by Score

### 1. [Cluster Name] — Score: [X.X]

**Job:** As a [user], when [situation], I need [outcome].
**Frequency:** [1-5, or empty if unassessed] — [N] requests from [N] unique accounts
**Intensity:** [1-5, or empty] — [what the anchor was: churn conversation, nice-to-have, …]
**Strategic fit:** [1-5, or empty] — [which Key Result it moves, or none]
**Breadth:** [1-5, or empty] — [which user types]

**What users are saying:**
- "[Direct quote]" — [Source, date]
- "[Direct quote]" — [Source]

**What they actually need vs. what they asked for:**
[1-2 sentences on the gap, if any]

**Recommended action:** [Build / Investigate further / Decline with reason / Defer to Q[X]]

---

[Repeat for Clusters 2, 3, 4...]

---

## Requests Explicitly Declined

| Cluster | Reason for decline | Response to users |
|---------|-------------------|-------------------|
| [Cluster] | [Strategic misfit / Niche / Already covered by X] | [What to tell users] |

---

## Requests Already In Flight

| Cluster | Related ticket/PRD | ETA |
|---------|-------------------|-----|
| [Cluster] | [Link or reference] | [Sprint / Quarter] |

---

## Recommended Next Actions

1. [Highest-scoring cluster] → `/prd-lite` to scope
2. [Second cluster] → `/impact-sizing` to quantify before committing
3. [Third cluster] → Add to research agenda — need more signal
```

**A vote or a new idea on `{{IDEA_BOARD}}` goes through the same pass** (§§1-4): it needs a transcript line, and the list holds one action per idea.

---

## Output Quality Self-Check

- [ ] **Clustered by job, not by feature:** Groups reflect underlying needs, not literal requests
- [ ] **Each cluster has a JTBD statement:** "As a [user], when [situation], I need [outcome]"
- [ ] **Scores calculated:** Every cluster carries its four factor values and a weighted score — the numbers the formula consumes, not a subjective "high/medium/low" beside them
- [ ] **Anchors are fixed, not batch-relative:** A 5 means the same thing this month as last quarter, and the anchors are written down beside the scale
- [ ] **Unassessed dimensions left empty:** Dropped from the denominator, never scored 1 or 0 to fill the gap
- [ ] **Direct quotes included:** At least 2 verbatim requests per top cluster
- [ ] **Already-in-flight items flagged:** No recommending what's already being built
- [ ] **Idea board checked:** Open and closed ideas searched before any vote or new idea was proposed
- [ ] **Declined requests explained:** Clear reasoning, not just "not prioritized"
- [ ] **Output saved:** `outputs/analyses/feature-requests-[area]-[date].md`


## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the output (or its absolute path), this skill's `evals.md`, `config/house-style.md`, and the sources the output cites — E7 cannot be scored without them, and scoring it from plausibility is a vacuous PASS. It returns a PASS / PARTIAL / FAIL / N-A table with remediation for every FAIL. Loop until zero FAILs, then log the run in the Eval Results Log in `evals.md`.

See `references/protocols/skill-evals.md`.

## When to Use

- Synthesize and prioritize feature requests from multiple sources.

## When NOT to Use

- When a different skill better fits the task. Check Cross-Skill Links for alternatives.

---

## Cross-Skill Links

- `/voice-of-customer` -> when the clusters need cross-channel validation before you trust them, or when asks from calls should reach the idea board
- `/prd-lite` -> when the top cluster is ready to be scoped as a proposal
- `/impact-sizing` -> when a cluster needs quantifying before committing roadmap space
- `/opportunity-sizing` -> when the cluster implies a whole new market or problem space
- `/competitor-analysis` -> when requests are driven by something a competitor already ships
- `/interview-guide` -> when a cluster has volume but no understood job-to-be-done
