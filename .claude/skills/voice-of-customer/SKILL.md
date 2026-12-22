---
name: voice-of-customer
description: Aggregate customer feedback into Voice of Customer (VoC) reports. Cross-channel synthesis from support tickets, sales calls, user interviews, NPS comments, reviews, and social feedback. Surfaces patterns, themes, and product implications, and checks each feature ask against the idea board before proposing a vote or a new idea.
user-invocable: true
disable-model-invocation: false
---

# /voice-of-customer - Aggregate Customer Feedback into Insight

A VoC report synthesizes what customers are actually saying — across every channel — into patterns the product team can act on. Not another list of complaints. A structured view of customer reality.

## Quick Start

```
/voice-of-customer

I'll help you synthesize cross-channel customer feedback into a structured VoC report.

Tell me:
1. Time period (last month, last quarter, last 6 months)
2. What feedback sources do you have? (support tickets, NPS comments, sales call notes, interviews, G2/Capterra reviews, social, CS escalations)
3. Any specific product area or theme you want to focus on? (or "all" for a broad synthesis)
4. Who's the audience for this report? (product team, leadership, exec, or all-hands)

Paste your raw feedback or I'll check your context library first.

Output: outputs/research-synthesis/voc-report-[period]-[date].md
```

---

## Context Routing

**Automatic Context Checks:**

| Source | Files/Folders | Search Terms | What to Extract |
|--------|---------------|--------------|-----------------|
| User Research | `context-library/research/*.md` | interview, user, customer, feedback | Qualitative themes from interviews |
| Meeting Notes | `context-library/meetings/*.md` | customer, support, CS, sales, escalation | CS/sales feedback captured in meetings |
| Past VoC | `context-library/research/voc-*.md` | theme, complaint, request, praise | Prior themes to track change over time |
| Metrics | `context-library/metrics/*.md` | NPS, CSAT, support volume | Quantitative signal to anchor qualitative |
| Call transcripts | `<CALL_TRANSCRIPT_SOURCE>` | the period's client calls | Feature asks, each from a line read in full (Step 5) |
| Idea board | `{{IDEA_BOARD}}`, plus roadmap epics in `<TASK_TRACKER>` | the ask's own noun, open and closed | Whether the ask is already there (Step 5) |

---


For live tool data (task tracker, chat platform, issue tracker, metrics source), route through `references/mcp-routing.md` — read it when the task wants data no local file holds. All sources degrade to the files above when a tool is not connected. A source that is connected but fails — an expired credential, a revoked scope, an OAuth refresh with no browser — is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

## VoC Synthesis Framework

### Step 1: Categorize Feedback by Channel

Different channels have different biases. Account for them:

| Channel | Signal strength | Common bias |
|---------|----------------|-------------|
| Support tickets | High volume, specific | Selection bias toward frustrated users |
| NPS verbatims | Structured, comparable | Extremes only (promoters and detractors speak up) |
| User interviews | Deep, contextual | Small sample, may not represent majority |
| Sales call notes | Decision-moment signal | Skews toward deal-blockers and purchase reasons |
| G2/Capterra reviews | Public, third-party | Mix of genuine users and incentivized reviews |
| Social/community | Unfiltered emotion | Amplifies frustration, undercounts satisfaction |
| CS escalations | High urgency, specific | Most severe issues, not representative of average |

### Step 2: Code and Cluster

For each piece of feedback, tag with:
- **Type:** Bug report / Feature request / Praise / Confusion / Comparison to competitor
- **Area:** [Product area: onboarding / billing / core feature / integrations / etc.]
- **Sentiment:** Positive / Negative / Neutral
- **Urgency signal:** Mention of churn, cancellation, blocking use case, competitor switch

Then cluster by theme — not by channel. The goal is to see what users care about, not what each channel produces.

### Step 3: Identify Patterns vs. Noise

**Pattern:** Same theme from 3+ independent sources, or same theme from different channels (support + interviews + sales = signal)

**Noise:** Single data point, cannot be corroborated, or contradicted by other data

Sorting a theme into Noise kills it, so discipline #9 of `references/protocols/skill-patterns.md` binds: each candidate theme gets a ledger row with its own targeted lookup before the report exists, and "cannot be corroborated" means a lookup was run and came back empty — not that none was run. Report the noise rows beside the themes.

**Frequency vs. intensity distinction:**
- High frequency but low intensity: Annoyance. Worth fixing if cheap. Don't overweight.
- Low frequency but high intensity: Potential deal-breaker for a segment. Investigate.
- High frequency + high intensity: Urgent. This is what churn papers are written about.

### Step 4: Surface the Implications

For each major theme, answer:
- What is the user trying to accomplish? (job to be done)
- What's getting in their way? (functional or emotional friction)
- What does this tell us to build, change, or communicate differently?
- What segment of users is affected? (all users / power users / new users / enterprise / SMB)

### Step 5: Run the Feature-Request Pass

When the period holds call or interview transcripts, read `references/feature-request-pass.md` and run it. It owns what lets an ask in, the check against live ideas, closed ideas, and roadmap epics, and the one-action-per-idea list. **No ask is proposed for the board before that check has run on it.** If the tracker is down, submit nothing and carry the list.

---

## VoC Report Template

```markdown
# Voice of Customer Report: [Period]

**Date:** [date]
**Period covered:** [date range]
**Sources analyzed:** [list: support tickets (N), NPS comments (N), interviews (N), sales calls (N), etc.]
**Audience:** [product team / leadership / exec]

---

## Executive Summary

[3-5 sentences. What's the biggest takeaway? What's new since last period? What needs a decision?]

**Top signal this period:** "[Most impactful direct quote]" — [attribution: new user / churned customer / enterprise power user]

---

## Theme 1: [Theme Name]

**Frequency:** [High / Medium / Low] — mentioned in [N] of [X] feedback items
**Intensity:** [Critical (blocking) / High (frustrating) / Medium (annoying) / Low (nice-to-have)]
**Sources:** [Support (N%) / Interviews (N%) / Sales (N%) / Reviews (N%)]

**What customers are saying:**
- "[Direct quote 1]" — [Channel, approximate date or cohort]
- "[Direct quote 2]" — [Channel]
- "[Direct quote 3]" — [Channel]

**Pattern analysis:**
[What's the underlying job or unmet need? Is this getting better or worse over time?]

**Segments most affected:**
[Which user type, tier, or use case generates most of this signal?]

**Product implication:**
[What should we do about it? Build / Fix / Communicate differently / Investigate further]

---

[Repeat for Themes 2, 3, 4...]

---

## Praise Themes (What's Working)

Don't skip this. Understanding why users love us is as important as knowing what frustrates them.

| Theme | Frequency | Example quote | Implication |
|-------|-----------|---------------|-------------|
| [Theme] | [High/Med/Low] | "[quote]" | [Protect this / Expand this] |

---

## Competitive Mentions

| Competitor | Context | Sentiment | Frequency |
|------------|---------|-----------|-----------|
| [Name] | [Why they came up] | [Positive / Negative] | [N mentions] |

**Implication:** [What does this competitive signal tell us?]

---

## Churn Signal

Any mentions of cancellation intent, switching, or active churn in this period:

- "[Quote]" — [context]
- "[Quote]" — [context]

**Pattern:** [What's driving churn risk? What's the underlying job not being done?]

---

## Product Implications (Prioritized)

| Theme | Urgency | Corroboration | Recommended action |
|-------|---------|---------------|-------------------|
| [Theme 1] | Critical | 7 accounts, 3 channels | Raise for the current sprint — engineering sizes it |
| [Theme 2] | High | 4 accounts, 2 channels | Propose for the backlog |
| [Theme 3] | Medium | 3 accounts, 1 channel | Investigate before committing |

**No effort column, and no priority tier.** This skill reads customer feedback; it does not know what anything costs to build, and a rough size guessed here gets treated downstream as a commitment nobody made (`/create-tickets`, no-estimating rule). Corroboration count replaces it, because that is the thing this skill actually measured. Recommending a sprint or a tier is likewise not this skill's call — it hands over urgency and evidence, and the prioritization happens where the cost is known.

---

## Feature Requests

[The report section from `references/feature-request-pass.md` §5. Omit when the period held no transcripts, and say so.]

---

## What's Changed Since Last Period

[If prior VoC exists: What's new? What improved? What got worse? What's consistent?]

---

## Appendix: Raw Theme Counts

| Theme | Total mentions | Support | Interviews | Sales | Reviews |
|-------|---------------|---------|------------|-------|---------|
| [Theme] | [N] | [N] | [N] | [N] | [N] |
```

---

## Single-Source VoC (Lite Mode)

If you only have one source (e.g., just NPS verbatims or just support tickets), I'll still run the synthesis but note the channel limitations:

- Flag single-channel bias explicitly
- Recommend 1-2 additional channels to validate themes
- Note which themes need corroboration before acting

---

## Where Files Go

`outputs/research-synthesis/voc-report-[period]-[date].md`

- After finalizing: Move to `context-library/research/` for longitudinal tracking

---

## Cross-Skill Links

- `/feature-request-analysis` -> when themes need clustering and scoring for prioritization
- `/user-research-synthesis` -> when the interview channel needs deeper synthesis than aggregation gives
- `/retention-analysis` -> when the feedback carries a churn signal
- `/competitor-analysis` -> when competitor mentions recur across channels
- `/activation-analysis` -> when the friction patterns are concentrated in onboarding
- `/prd-lite` or `/prd-draft` -> when a product gap is concrete enough to propose
- `/win-loss-analysis` -> when the sales-call channel is the one carrying the signal

## Output Quality Self-Check

- [ ] **Multiple channels synthesized:** Not just one source — cross-channel validation noted
- [ ] **Pattern vs. noise distinguished:** Themes backed by 3+ sources or corroborated across channels
- [ ] **Direct quotes included:** Every major theme has at least 2 verbatim customer quotes
- [ ] **Segment specificity:** Each theme identifies which user segment is most affected
- [ ] **Praise captured:** What's working is documented alongside what's broken
- [ ] **Product implications actionable:** "Build / Fix / Communicate / Investigate" — not "consider improving"
- [ ] **Churn signal called out:** Any cancellation or switching mentions flagged explicitly
- [ ] **Feature asks checked:** Each ask links a transcript line, carries only the stated volume, and was checked against open and closed ideas before the list was written; one action per idea
- [ ] **Output saved:** `outputs/research-synthesis/voc-report-[period]-[date].md`

---

### Second Brain

**Before aggregating:** query the `customer-insights` focus area for prior VoC themes. The goal is to compare this period against the baseline — what's new, what's persistent, what's faded. Pull prior theme counts and sentiment.

**At the end of the run, offer: "File to Second Brain? (y/n)"**

If yes, ingest into `customer-insights`:
- Consolidated themes with source counts (e.g., "Billing confusion — 23 mentions across support, sales, NPS")
- Trends vs. last period (new themes, intensifying themes, fading themes)
- Churn/cancellation signals
- Competitor mentions (also cross-file into `competitive-intelligence`)
- Praise worth preserving (what's working)

Invoke `/second-brain ingest` with the VoC report as the source. Competitor mentions get a second ingest into `competitive-intelligence`.

VoC is inherently comparative — a report without a baseline is half a report. The brain is the baseline.


## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the output (or its absolute path), this skill's `evals.md`, `config/house-style.md`, and the sources the output cites — E7 cannot be scored without them, and scoring it from plausibility is a vacuous PASS. It returns a PASS / PARTIAL / FAIL / N-A table with remediation for every FAIL. Loop until zero FAILs, then log the run in the Eval Results Log in `evals.md`.

See `references/protocols/skill-evals.md`.

## When to Use

- Aggregate customer feedback into Voice of Customer (VoC) reports.

## When NOT to Use

- When a different skill better fits the task. Check Cross-Skill Links for alternatives.
