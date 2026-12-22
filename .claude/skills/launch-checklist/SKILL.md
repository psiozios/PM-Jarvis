---
name: launch-checklist
description: Build a plain launch checklist for a feature or product, one line per task with its owner, grouped by date, for a small feature, a major launch, or a regulatory release. Reports the critical path, kill thresholds, and whether the date holds in chat. `--testplan` writes a test plan.
user-invocable: true
disable-model-invocation: false
---

Turns a launch into one short list people can tick off, covering pre-launch prep, launch day, and post-launch monitoring. The thinking behind the list goes in the chat reply, and the risks go on the project page.

## Quick Start

```
/launch-checklist                                   → checklist for a feature or product
/launch-checklist <prd-name>                        → for a specific PRD
/launch-checklist --template small|major|regulatory → pick the template
```

1. Tell me what you are launching (feature name, PRD link, or description)
2. I check the PRD, past launches, and stakeholder profiles for context
3. I ask about launch type: **Small feature**, **Major launch**, or **Regulatory product**
4. I work out the critical path, the kill thresholds, and whether the date holds
5. I write a plain checklist grouped by date, and give you the rest in chat

**Example:** "Create a launch checklist for the checkout redesign, targeting March 15"

**Output:** Saved to `outputs/launches/[feature-name]-launch-checklist.md`

**Time:** 15-20 minutes to generate, then ongoing tracking

## Context Routing

**Check these files first:**
1. `outputs/prds/` or `context-library/prds/` - PRD for feature details
2. `context-library/launches/` - Past launch checklists (learn from history)
3. `context-library/strategy/` - GTM approach, stakeholders
4. `context-library/stakeholder-*.md` - Who needs to be involved
5. `templates/launch-checklist-template.md` - The shape of the checklist
6. `{{OPERATING_PRINCIPLES_DOC}}` - What counts as launched and done here. While it is a working draft, apply it, but never present it as settled process
7. The project's risk table: its page in `{{PROJECT_PLAN_DB}}`, or PRD section 4 where it has no page there (`references/protocols/risk-section.md`)
8. `references/launch-coverage.md` (this skill's own) - The task catalog, read in Step 2 when choosing what this launch needs

---

For live tool data (task tracker, chat platform, issue tracker, metrics source), route through `references/mcp-routing.md` — read it when the task wants data no local file holds. All sources degrade to the files above when a tool is not connected. A source that is connected but fails — an expired credential, a revoked scope, an OAuth refresh with no browser — is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

## Binding Rules

**The checklist is plain.** These bind the checklist file. `--testplan` output keeps its own tables.

- **One line per task, then ` - Owner`.** Nothing else on the line: `- [ ] Rollback rehearsed - [Owner]`. One owner per task, by name. Where only the function is known, write its lead ("Support lead") and ask for the name in chat. Never "TBD".
- **Four groups, in this order:** Done, By [date] (one group per date that matters), Launch day, After launch.
- **20 to 35 lines at every launch size,** headings counted, blank lines not. Over that, merge tasks one owner does together, and offer the rest for the tracker.
- **No IDs, priority tags, dependency chains, citations, or tables.**

**The analysis is still done, and it stays out of the file.** The critical path, the kill thresholds, and the date check decide which date group a task lands in. They reach the user in the chat reply (Step 5).

**Risks go to the project page.** Read `references/protocols/risk-section.md` when the run finds, changes, or accepts a risk. The checklist carries the task that reduces a risk, never the risk itself. An accepted risk is a row in the project's risk table and an entry in the decision log.

**No launch with an `open` high-impact risk.** The go/no-go answer is no while the table holds one, and the reply names it.

## Workflow

### Step 1: Gather Context

**Read the PRD:**
- Feature scope and complexity
- Business metrics and goals (for post-launch monitoring)
- Rollout plan (A/B test, % rollout, full launch)
- Target launch date
- Stakeholders involved
- Kill criteria and rollback owner

**Determine launch size.** It sets the lead time and the areas to cover, never the length of the list:
- **Small feature:** 2 week timeline
- **Major launch:** 4 week timeline
- **Regulatory product:** 6+ week timeline

---

### Step 2: Work Out the Plan

Working notes only. Nothing in this step is printed on the checklist.

**Pick the tasks** from `references/launch-coverage.md` and the PRD, covering engineering, design, legal, support, sales, marketing, and comms where the launch touches them.

**Rank each one:**
- **P0** = Must complete or launch does not happen. Zero flexibility. Examples: security review, legal sign-off, feature flags configured, rollback plan documented.
- **P1** = Should complete. Launch can proceed without it, but with documented risk. Examples: help center articles, sales enablement, non-critical QA edge cases.
- **P2** = Nice to have for launch. Can follow up post-launch without impact. Examples: social media posts, internal wiki updates, demo environment polish.

Every P0 earns a line, merged with a neighbor where one owner does both. P1s fill what is left. P2s are the first to go to the tracker. A P1 dropped from the plan is a risk, so it gets a row on the project page.

**Note what blocks what,** then find the critical path, the longest chain of dependent tasks, which sets the earliest possible launch date:
1. List all P0 items with their dependencies
2. Trace the longest chain from first prerequisite to launch day
3. Sum up the durations of each item in the chain
4. Compare to available time before launch date
5. If critical path exceeds available time, flag immediately: "Launch date at risk. Critical path requires [X] weeks but only [Y] weeks available."

**Also flag:**
- Items on the critical path that have no owner assigned
- Items on the critical path with estimated duration > 1 week (candidates for parallelization)
- External dependencies on the critical path (legal review, partner sign-off) that the team cannot control

**Set the kill thresholds.** Take them from the PRD's kill criteria. Where the PRD has none, propose them there: a metric below a threshold, a count of critical bugs, a named stakeholder who can call a pause. Each one names who acts.

**Turn the plan into dates.** A task's date is the last day it can finish without moving the launch. Tasks due close together share one By [date] group.

---

### Step 3: Customize Based on Feature Type

**Small Feature (< 2 week build):**
- Remove beta section
- Simplify compliance section
- Lighter communications

**Major Launch (new product/major feature):**
- Add press/media section
- Add investor/board communication
- Add partner enablement
- Expand marketing activities

**Regulatory Product (healthcare, finance, etc.):**
- Expand legal/compliance section
- Add audit trail requirements
- Add certification process
- Add regulatory submission items

---

### Step 4: Write the Checklist

Fill `templates/launch-checklist-template.md` and save it to `outputs/launches/[feature-name]-launch-checklist.md`. These lines are always on it: each sign-off with the person who gives it, the rollback rehearsal, dashboards and alerts live, the go/no-go call, the daily metrics check, and the launch review with its date.

A later run updates the same file: finished tasks move to Done, and finished lines are the first to merge when the list nears 35.

### Step 5: Reply in Chat

Use the Output Template below. Sources go here, since the checklist carries none. New or changed risk rows are shown as a proposal for the project page, and thresholds the PRD lacks as a proposal for the PRD.

---

### Step 6: Integrate with Tools

**If Linear/Jira MCP available:**
- Offer to create tasks for each checklist item, with its priority and blocking links on the ticket, where they belong
- Assign owners automatically
- Set due dates based on launch date
- Link to PRD

**If Calendar MCP available:**
- Schedule key milestones (T-4 weeks, T-2 weeks, Launch Day, T+1 week)
- Block time for critical activities

---

## Output Template

The checklist file is `templates/launch-checklist-template.md`, filled. The chat reply:

```markdown
[Checklist](<path>): [N] lines, launch [date]

**Does the date hold?** [Yes / At risk / No]. The critical path needs [X] days and there are [Y].
**Critical path:** [task] -> [task] -> [task] -> launch. [Any step with no owner, over a week, or outside the team's control]
**Go/no-go:** [criteria, each one yes or no], called by [name] on [date]. [Any open high-impact risk, named: no launch until it moves]
**Kill thresholds:** [metric] past [threshold], [name] [rolls back / pauses]. [From the PRD, or proposed for it]
**For the project page:** [N] risk rows to add or change. [The rows, in the shared format]
**Not on the list:** [what was merged or left for the tracker]
**Sources:** [PRD, past launch, plan, each linked]
```

## Cross-Skill Links

- `/prd-draft` -> before the checklist, when what is launching is not specified
- `/prd-review-panel` -> before the checklist, when the PRD has not been stress-tested
- `/pre-mortem` -> before the checklist, to surface failure modes to embed as mitigations (task lines here, risk rows on the project page)
- `/decision-log` -> when someone accepts a risk or calls the go/no-go, to record who and why
- `/content-marketing` -> when launch announcements and release notes are checklist deliverables
- `/create-tickets` -> to convert checklist items into tracked work
- `/status-update` -> during the launch, to keep stakeholders current
- `/feature-results` -> after the launch, to analyze what actually happened

## Output Quality Self-Check

Before delivering the launch checklist, verify:

- [ ] **Every item has an owner** -- No orphan tasks with "TBD" or missing owner assignments
- [ ] **The file is plain** -- One line per task ending ` - Owner`, four groups in order, 20 to 35 lines, no IDs, priority tags, dependency notes, citations, or tables
- [ ] **Critical path identified** -- Longest dependency chain is in the chat reply with total duration
- [ ] **Launch date feasibility checked** -- Critical path duration compared to available time; the reply says whether the date holds
- [ ] **Risks are on the project page** -- None on the checklist; each one a row in the shared format, accepted ones with a Revisit if and a decision log entry
- [ ] **No open high-impact risk behind a "go"** -- The table was read this run, and any such row is named as blocking
- [ ] **Rollback plan included** -- A rehearsal line on the checklist; clear criteria for when to roll back and how to do it in the reply
- [ ] **Kill criteria defined** -- Specific metric thresholds that would stop the launch, in the reply and in the PRD or proposed for it
- [ ] **All stakeholder groups covered** -- Engineering, design, legal, support, sales, marketing, and comms are represented
- [ ] **Post-launch monitoring planned** -- Dashboards, alerts, and review cadence are specified
- [ ] **Customized to launch type** -- The areas covered fit a small feature, a major launch, or a regulatory release; the length stays the same

If any check fails, fix it before delivering. A launch checklist with missing owners, or a reply that skips the date check, creates false confidence.

---

## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the checklist file, the drafted chat reply, this skill's `evals.md`, `config/house-style.md`, and the sources the output cites — E7 cannot be scored without them, and scoring it from plausibility is a vacuous PASS. It returns a PASS / PARTIAL / FAIL / N-A table with remediation for every FAIL. Loop until zero FAILs, then log the run in the Eval Results Log in `evals.md`.

See `references/protocols/skill-evals.md`.

## Mode: --testplan (Feature Test Plan)

Use `/launch-checklist --testplan` to create a structured test plan for a feature before launch. Covers functional, edge case, regression, performance, and accessibility testing.

```
/launch-checklist --testplan

Tell me:
1. Feature name and brief description
2. The core user flows (what users can now do)
3. Any known edge cases or tricky scenarios
4. What platforms or environments to test? (web, iOS, Android, API)

I'll generate a test plan with scenarios, expected outcomes, and priority levels.
Output: outputs/analyses/test-plan-[feature]-[date].md
```

### Test Plan Template

```markdown
# Test Plan: [Feature Name]

**Launch date:** [date]
**QA owner:** [name]
**Environment:** [staging URL / test account]

## Core Scenarios (must pass before launch)

| Scenario | Steps | Expected result | Pass/Fail |
|----------|-------|----------------|-----------|
| Happy path — basic use | [Steps] | [Expected] | |
| Happy path — power user | [Steps] | [Expected] | |

## Edge Cases

| Scenario | Steps | Expected result | Pass/Fail |
|----------|-------|----------------|-----------|
| Empty state | [Steps] | [Expected] | |
| Maximum data limits | [Steps] | [Expected] | |
| Error state / failure | [Steps] | Graceful error message | |
| Concurrent actions | [Steps] | [Expected] | |

## Regression Check

What existing functionality might this break?
| Area | Scenarios to retest | Pass/Fail |
|------|---------------------|-----------|
| [Related feature] | [Scenario] | |

## Performance

- Page load / response time: <[X]ms for P95
- Large data sets: Test with [N] records / items
- Concurrent users: [Target concurrent load]

## Accessibility

- [ ] Keyboard navigable
- [ ] Screen reader tested (VoiceOver / NVDA)
- [ ] Color contrast passes WCAG 2.1 AA
- [ ] Focus indicators visible

## Go / No-Go Criteria

All P0 scenarios pass before launch. P1 scenarios pass or have documented workarounds.
```

## When to Use

- Comprehensive product launch planning

## When NOT to Use

- When a different skill better fits the task. Check Cross-Skill Links for alternatives.
