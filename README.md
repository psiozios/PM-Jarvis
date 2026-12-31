# PM Jarvis

Your AI-powered copilot for modern product management. Built for Claude Code.

## Philosophy

Most PMs use AI the same way they use Google: one-off questions, zero context. This system works differently.

- **Context over prompting.** AI is only as good as the context you give it. PM Jarvis organizes your company knowledge, writing styles, stakeholder profiles, and past decisions so every output sounds like it came from someone who actually works there.
- **Workflows, not chat.** 94 slash commands cover the full PM loop: strategy, research, PRDs, metrics, meetings, launches, prototyping, design, code, knowledge management, retrospectives, and recurring cadence. Each one builds on the others.
- **Automate the recurring stuff.** Any skill can be wrapped in a scheduled routine that fires on its own, checks its own state, and reports back through a notification. Weekly reviews, backlog grooming, action-item sweeps, and open-loop radar run without you kicking them off.
- **Ship the draft, then iterate.** Documents are living artifacts. A 1-page PRD that ships Monday beats a 10-page spec that ships never.

## What You Get

- **Pre-built context library** with templates for company info, writing styles, stakeholder profiles, and strategic frameworks (7 Powers, JTBD, PLG Iceberg, Growth Loops, and more)
- **94 slash commands** for recurring PM tasks, from PRDs and meeting notes to pricing analysis, design direction, code reviews, and a compounding second-brain wiki
- **A design standard** with ten checks, a library of design guides, and scripts that measure a live page, so a screen gets looked at, tested, and fixed before you see it
- **An automation layer** — routines that run skills on a schedule and report back through provider-agnostic notifiers, so recurring work happens without you
- **7 sub-agents** for multi-perspective reviews (engineer, designer, executive, legal, UX researcher, skeptic, customer voice)
- **Persistent memory** that carries facts, feedback, and project state across sessions via a per-turn injection hook
- **Knowledge assets** including 63 curated interview questions, validated survey templates, canvas templates, and 139 AI prompt references
- **Example PRDs** demonstrating modern best practices
- **Workflow chains** that connect skills together for daily routines, PRD lifecycles, strategic planning, and more

## Quick Start

### 1. Install Claude Code
```bash
curl -fsSL https://claude.ai/install.sh | bash

# Verify installation
claude --version
```

### 2. Set Up Your Workspace
```bash
# Clone this repository
git clone <repo-url>
cd pm-jarvis

# Launch Claude Code in this directory
claude
```

### 3. Install the Hooks
```bash
# Copy the settings template to enable persistent memory and the source preflight
cp config/settings-template.json .claude/settings.json
```

Two hooks: one injects your memory index each turn, the other reports every connected source as live, bad, or missing at the top of each session, so a dead credential surfaces before a sweep quietly omits that source. The preflight stays silent until you register a check in `config/source-preflight.json`. See `hooks/README.md` for details.

### 4. Configure Your Workspace
Fill out these files to personalize the system:
- `config/house-style.md` with your writing voice rules (word choice, punctuation, tone)
- `config/persona.md` with your preferred interaction style (directness, challenge level)
- `context-library/business-info-template.md` with your product details
- `context-library/stakeholder-template.md` with key stakeholder profiles
- `context-library/writing-style-*.md` with your preferred styles per audience

### 5. Try Your First Command
```
/daily-plan        # Get a prioritized plan for today
/prd-draft         # Draft a PRD with your company context
/meeting-notes     # Process a meeting transcript into action items
```

Pick whichever fits your day. Claude will ask clarifying questions and pull from your context automatically.

### 6. Connect Your Tools (Optional)

Connect Model Context Protocol (MCP) servers for real-time data access from your existing tools.

```bash
# In Claude Code, run:
/connect-mcps connect to amplitude
/connect-mcps connect to linear
/connect-mcps connect to figma
```

**Common tools to connect:**
- **Analytics**: Amplitude, Mixpanel, Posthog, Pendo, Heap
- **Project Management**: Linear, Jira, Asana, ClickUp
- **User Research**: Dovetail, UserTesting, Maze
- **Documentation**: Notion, Confluence, Coda
- **Communication**: Slack, Microsoft Teams

Claude will check for official remote MCP servers first (simplest method), then walk you through manual setup if needed. After connecting, just ask naturally:

- "What's the retention rate for users who signed up last month?"
- "Show me my open tasks in Linear"
- "Create a ticket for the login bug"

All skills work without MCPs by falling back to your context library files. You can connect tools at any time.

## Directory Structure

```
pm-jarvis/
├── README.md                       # You are here
├── CLAUDE.md                       # Lean operating system (~160 lines)
├── LICENSE.md                      # MIT License
│
├── .claude/
│   └── skills/                     # 94 registered slash commands
│                                   #   (each has SKILL.md + evals.md + skill-memory.md)
│
├── config/                         # User-configurable settings
│   ├── house-style.md              # Writing voice rules (configure me)
│   ├── design-standard.md          # UI design rules: the loop, the ten checks, the floor
│   ├── persona.md                  # Interaction style (configure me)
│   ├── source-preflight.json       # Per-source credential checks (configure me)
│   ├── write-surfaces.md           # Per-surface write mode: propose or draft in place
│   ├── notifier-example.md         # Notifier adapter reference (routines report back)
│   └── settings-template.json      # Hook wiring (copy to .claude/settings.json)
│
├── scripts/                        # check_links.py (exits nonzero on a broken link), count_rows.py
│
├── hooks/                          # Claude Code hook scripts
│   ├── inject_memory.py            # Memory injection (UserPromptSubmit)
│   └── preflight_sources.py        # Source credential check (SessionStart)
│
├── memory/                         # Persistent cross-session memory
│   ├── MEMORY.md                   # Index (injected per-turn via hook)
│   └── README.md                   # Memory system documentation
│
├── routines/                       # Scheduled routines (thin schedules around skills)
│   └── example-daily-digest/       # Reference routine
│
├── references/                     # On-demand reference files
│   ├── protocols/                  # Global protocols: context-acquisition, knowledge-capture,
│   │                               #   routines, notifications, skill-evals, skill-patterns,
│   │                               #   evidence-ledger, commitment-gate, freshness-provenance,
│   │                               #   register, prompt-architecture, source-preflight,
│   │                               #   surfacing, tracker-writes, skill-memory
│   ├── design/                     # Design guides: layout, type, color, states, forms, data,
│   │                               #   motion, AI features, accessibility, critique, sources
│   ├── skill-chains.md             # Multi-skill workflow sequences
│   ├── mcp-routing.md              # Tool routing rules
│   ├── file-creation-rules.md      # Output directory taxonomy
│   ├── absolute-rules.md           # Lookup tables behind the absolute rules
│   ├── skill-categories.md         # Skill category breakdown
│   ├── sub-agents.md               # Sub-agent roster
│   └── capabilities.md             # Parallel execution, spawn gate, plan mode
│
├── setup/                          # Installation guides (incl. routine-setup.md)
├── advanced/                       # Advanced workflows and automation
├── sub-agents/                     # 7 specialized review agents
│
├── context-library/                # Your company/product context
│   ├── strategy/                   # Strategy docs + frameworks
│   ├── prds/                       # Your PRDs (reference)
│   ├── research/                   # User research, competitive analysis
│   ├── second-brain/               # LLM-maintained wikis (6 focus areas scaffolded)
│   ├── decisions/                  # Decision logs
│   ├── launches/                   # Launch plans, release notes
│   ├── metrics/                    # Analytics reports, A/B tests, warehouse-map.md
│   ├── meetings/                   # Meeting notes
│   ├── design-system.md            # Pointer to the front-end code product mockups must match
│   └── example-prds/              # Reference PRD examples
│
├── templates/                      # Templates to copy and fill in (14 templates)
│   └── knowledge/                  # PM knowledge assets (survey questions,
│                                   #   interview libraries, canvas templates,
│                                   #   AI prompt references)
│
└── outputs/                        # Active work (all Claude-generated files)
    ├── prds/                       # PRDs being drafted
    ├── meeting-notes/              # Processed meeting notes
    ├── status-updates/             # Stakeholder updates
    ├── analyses/                   # Impact sizing, feature analysis
    ├── research-synthesis/         # Interview synthesis
    ├── decisions/                  # Decision docs in progress
    ├── slack-messages/             # Draft communications
    ├── prototypes/                 # Prototype prompts, wireframes
    ├── journey-maps/              # User/customer journey maps
    ├── surveys/                    # Survey designs
    ├── roadmaps/                   # Roadmap drafts
    ├── board-decks/                # Executive presentations
    ├── business-canvases/          # BMC and Lean Canvas outputs
    ├── okrs/                       # OKR planning documents
    ├── pre-mortems/                # Pre-mortem risk registers
    ├── win-loss/                   # Win/loss analyses
    └── ...                         # Additional output types
```

## How It Works

### The Claude Code Advantage

Unlike ChatGPT or regular Claude:
- Claude Code **reads your entire project directory** automatically
- It **references your context files** in every conversation
- You can **run multiple instances** in parallel for different initiatives
- It **executes code** and **creates files** directly in your workspace

### Layers of Context

1. **Project Knowledge** (`context-library/`) - Company info, writing styles, stakeholder profiles, strategy frameworks, and past decisions that apply across all your work
2. **Skills** (`.claude/skills/`) - 94 registered slash commands for recurring tasks, each with built-in context routing and cross-skill integration
3. **Sub-Agents** (`sub-agents/`) - 7 specialized reviewers for multi-perspective feedback
4. **Memory** (`memory/`) - Persistent facts, feedback, and project state carried across sessions, injected each turn via a hook
5. **Routines** (`routines/`) - Schedules that fire skills on their own and report back through notifiers

When you ask Claude to draft a PRD, it automatically:
- References your company's business info
- Uses your preferred writing style
- Follows your PRD template
- Checks alignment with your strategy and OKRs
- Includes real examples from your library

### Routines and Automation

A **routine** is a thin schedule wrapped around a skill — it never restates the skill, it just decides *when* the skill runs, tracks its own state so it doesn't double-fire, and reports back through a **notifier** (a provider-agnostic adapter; Slack is the reference implementation). This keeps recurring work off your plate: a Monday weekly review, a nightly action-item sweep, a loose-threads radar.

Two guardrails matter for a shared team setup:
- **Notifications are self-notifications.** A routine posts to your own surface from a bot identity — never as you, never to a shared channel unless it explicitly exists to.
- **Unattended runs never wait on a shell prompt.** Agents a routine spawns use `.claude/agents/routine-worker.md`, which has no shell.
- **Unattended runs can't write to others.** Headless routines get read access and can notify you, but sending messages, creating tickets, or editing shared docs always stops for explicit approval.
- **"Already ran" means delivered, not written.** The already-ran marker is stamped on the transport's own confirmation. The dated output file is evidence the work happened and is never the guard — otherwise a run that dies between writing the file and sending the message answers already-ran forever, and the only symptom is silence.

See `references/protocols/routines.md` and `setup/routine-setup.md` to build one, and `config/notifier-example.md` for the notifier contract.

### Skill Quality and Governance

Every skill ships as three files: `SKILL.md` (the method), `evals.md` (pass/fail criteria that run each invocation), and `skill-memory.md` (a living improvement journal). Reusable archetypes for radar, periodic-review, and grooming skills live in `references/protocols/skill-patterns.md`.

Any skill that drops, merges, or suppresses candidates works off a written record rather than recall. It appends one line per lookup as the lookup returns, keeps one ledger row per candidate, and builds its evidence table by joining the two — a cell with no logged query behind it stays empty. A verdict of `UNPROVEN` ships as a one-line question rather than a proposal, because a search that found nothing is not proof the item is dead or alive. Chat silence alone never makes an item open: if you met the person on that topic that day, if they sit in your office, or if the thread concedes the point, the item comes back as "still open?" instead. See `references/protocols/evidence-ledger.md`.

Scores and bodies belong to the tool, not the conversation. Scales are anchored to fixed, external definitions so a number compares across the whole backlog rather than one sitting; the factors go into the tracker's own fields and the tracker computes the score, because a hand-typed computed field goes stale silently. Items are scored at creation, an unassessed factor reads as neutral rather than as zero, bodies get a length budget measured off your own corpus, and an empty section is deleted with its header instead of padded. The chat gets a table to approve from and then one line per item — never the body. Factors go on stories, tasks, and bugs only; an epic's score is the tracker's sum of its children, so a parent is never ranked against a child, and work too big for the top effort band is split into scored children. See `references/protocols/tracker-writes.md`.

How a query is built is a property of the tool, verified rather than assumed. One search tool will AND every term you give it and support no `OR`, so a boolean comes back with zero hits and no error — and that false zero reads exactly like a real one. The rule is one distinctive noun per query, punctuation variants as separate queries, and any zero-hit query containing a space treated as suspect until it has been re-run one term at a time. What each tool actually does gets probed at connect time and recorded, dated, in the Search Dialects table in `references/mcp-routing.md`.

A skill that reads a live source checks it before reading it. A connected source is not a working source — tokens expire, scopes get revoked, and an OAuth refresh needs a browser a scheduled run does not have — and in all three cases the tool answers with an empty result rather than an error. A `SessionStart` hook reports every registered source as live, bad, or missing before work starts, and a source that failed is named with its reason and never counted among the sources a run swept. See `references/protocols/source-preflight.md`.

What a sweep shows you is checked again at the moment it is shown. Each listed thread's tail is re-read just before the list is composed, because an answer can land between discovery and delivery. Whose move it is comes from the user's own last message and any condition in it, never from who spoke last. A "since last run" window narrows discovery only, and every item keeps its deep link in every rendering, digests and notifications included. An item is listed only when you own a move on it or it is a current focus, a question ships only when nothing the run read can answer it, no owner or recency settles it, and the answer would change what happens next, and a ruling you give in session is written down so the next run applies it instead of asking again. See `references/protocols/surfacing.md`.

Some values never come from the agent's memory. "Did it ship?" gets two answers, each from its own source: the code is live (the merged change and its handler), and customers use it (production records from the last 30 days). A Done ticket proves neither, and an "already handled?" lookup filters on resolved date, not created date. Timestamps come from the clock in the command that writes them, counts from a script whose summary line is quoted, and links from a fetch. `scripts/check_links.py` exits nonzero on a broken link, and a second-brain ingest isn't finished until it passes. See `references/protocols/freshness-provenance.md`.

Writes to your own stores are set per surface in `config/write-surfaces.md`. Your review entries are `draft-in-place`: the periodic reviews write the draft straight into the entry, fill only fields that are still empty, skip anything that already exists, and reply with the link. Goal, project, and status changes stay proposals. Every other surface proposes first and writes on your approval.

Drafts in a shared doc tool stay quiet until you say they're ready. They carry no @-mentions, owners are written as plain names, and the page is read back to confirm, because a mention pulls someone into an unfinished page. Each artifact is one file, revised in place: a PRD keeps its stage in the header rather than spawning a file per stage, and there's never an `-r2` copy.

PRDs are organized by theme, never by team, in a fixed order: overview, problem, business metrics and goals, legal and risk constraints, solution, rollout plan, open questions, and a collapsible appendix of design decisions. Metrics and constraints appear at every stage, even if only as "none identified" plus what was checked. Each stage has a word target, and the user's own text is never cut to meet it. Gaps read from the code are graded "inferred from the code" until the engineer confirms them, why-now is sourced from outside the company, and summary lines keep the grade of the section they summarize. Every open question names who answers it, by when, the assumption meanwhile, and the work that depends on it; that work waits only if a bad answer would throw it away. When you return to a PRD, questions past their date come up first. A PRD opens at the Opportunity stage, before any build commitment, and later stages update that same document. `/prd-draft --retro` documents a product already shipped by cross-checking its code, contract, sales and ops material, and ticket acceptance criteria. Each disagreement becomes a gap with an owner.

Sequencing puts strategic weight ahead of the score. Go-live adjacency, partnership value, or a dependency decides where an item goes, and the prioritization score orders what's left. Every placement names its driver, and every open epic-level workstream is listed before anything gets ranked. Product mockups match the shipping UI: they trace tokens, type, components, and icons from the front-end code listed in `context-library/design-system.md`, and label anything new as proposed. A build request that names one screen starts by listing every other place that shows the same thing, so the change is built once as a shared piece. The brand guide governs marketing only. MVP scope, launch and done definitions, and product goals come from your operating-principles doc (`{{OPERATING_PRINCIPLES_DOC}}`); while it's a working draft, it's applied but never presented as settled process.

Screens answer to `config/design-standard.md`. Work starts from a one-page brief with one job, one primary action, and ranked content, and is judged on ten checks scored out of 20, plus a floor no score can buy back: keyboard access, contrast, honest states, nothing cut off. Three scripts in `.claude/skills/design-audit/scripts/` measure a page in a throwaway Chrome, replay the main tasks with real key presses, and scan the code for the usual faults. They need Node 22 and Chrome, install nothing, and send nothing anywhere. The first version is never the one you see, whoever built a screen never gives it its final score, and a change to a screen that ships keeps its components and names everything it removed. For a project outside this workspace, paste `templates/ui-upgrade-prompt-template.md` into the agent there. Where each rule comes from, and who gets the credit, is in `references/design/sources.md`.

Two rules in `CLAUDE.md` fire on every turn, skill or no skill. Before answering a question or writing a brief, a strategy, or an explanation, the reply opens with three lines: what the deliverable is and isn't, what's already settled and where that's written down, and the angle it takes. An edit to a section you name changes that section only, as one verbatim replacement, and any other ideas wait unapplied below it.

`references/protocols/prompt-architecture.md` holds the file-shape standard these files answer to: size budgets, canonical section names, and ten conformance checks you can run with grep. A file over its size ceiling keeps every rule and moves its incident history to a sibling rationale file that runs never load and editors read first, so a later simplification can't bring back a failure that was already fixed.

## Available Skills (94 Total)

Type `/` in Claude Code to see the autocomplete menu with all commands.

### Core PM Workflows (21)
| Command | What it does |
|---------|-------------|
| `/connect-mcps` | Connect MCPs for real-time tool integration |
| `/prd-draft` | Write PRDs in themes rather than teams, on graded evidence; `--retro` for a product already shipped |
| `/prd-lite` | Lightweight feature proposals for prioritization decisions |
| `/prd-review-panel` | Multi-agent PRD review from 7 perspectives |
| `/daily-plan` | Generate PM daily plan with context |
| `/weekly-plan` | Set next week's priorities tied to quarterly goals |
| `/weekly-review` | Review week's progress, meetings, and learnings |
| `/meeting-prep` | Assemble substantive prep for an upcoming meeting from workspace + second-brain context |
| `/meeting-notes` | Transform transcripts into structured action items |
| `/meeting-agenda` | Create structured meeting agendas (supports `--oneonone`) |
| `/meeting-feedback` | Post-meeting effectiveness feedback |
| `/meeting-cleanup` | Batch process multiple meetings from a single day |
| `/status-update` | Generate stakeholder updates (supports `--story`) |
| `/decision-doc` | Document decisions (supports `--deliberate`, `--brainstorm`) |
| `/slack-message` | Draft team communications (supports `--thread`, `--difficult`, `--translate`) |
| `/board-deck` | Prepare executive and board-level presentations |
| `/editing-assistant` | Edit and improve any PM document |
| `/iterate-document` | Surgically update a source-of-truth doc based on what changed since its last revision |
| `/sync-doc` | Reconcile a pasted or exported external doc into its local counterpart |
| `/stakeholder-tactics` | Navigate stakeholder dynamics (map, align, resolve, prepare) |
| `/content-marketing` | Create product-led content assets |

### User Research and Interviews (7)
| Command | What it does |
|---------|-------------|
| `/user-interview` | Process user interviews systematically |
| `/interview-guide` | Create JTBD interview guides (63-question curated library) |
| `/interview-prep` | PM job interview preparation (supports `--mock`, `--brutal`) |
| `/interview-feedback` | Post-PM-interview debrief and improvement |
| `/user-research-synthesis` | Turn interviews into actionable insights |
| `/survey-builder` | Design surveys using validated methodologies (PMF, NPS, CSAT, CES, JTBD, Van Westendorp) |
| `/voice-of-customer` | Aggregate customer feedback into VoC reports |

### Strategic Frameworks (8)
| Command | What it does |
|---------|-------------|
| `/write-prod-strategy` | Product strategy docs using 7-component framework |
| `/strategy-sprint` | Create strategy in 1 day, 1 week, or 1 month timeframes |
| `/business-model-canvas` | Build or critique a Business Model Canvas or Lean Canvas |
| `/okr-planning` | Create and align quarterly OKRs |
| `/prioritize` | LNO Framework task classification |
| `/define-north-star` | Identify and validate your North Star Metric |
| `/metrics-framework` | Leading vs lagging indicators |
| `/journey-map` | Create user and customer journey maps |

### Product Analysis (13)
| Command | What it does |
|---------|-------------|
| `/impact-sizing` | Quantify feature value with driver trees and TAM/SAM/SOM |
| `/feature-metrics` | Define success metrics using STEDII framework |
| `/feature-results` | Post-launch analysis (supports `--edit`) |
| `/activation-analysis` | Diagnose activation funnel (supports `--debug`) |
| `/retention-analysis` | Cohort retention optimization |
| `/expansion-strategy` | Upsell, cross-sell, and account growth tactics |
| `/experiment-decision` | When to A/B test vs ship (supports `--brainstorm`) |
| `/experiment-metrics` | STEDII framework for trustworthy metrics |
| `/feature-request-analysis` | Synthesize and prioritize feature requests |
| `/root-cause-analysis` | Structured problem investigation (5 Whys, fishbone) |
| `/opportunity-sizing` | TAM/SAM/SOM market opportunity evaluation |
| `/pricing-analysis` | Pricing strategy design and analysis |
| `/win-loss-analysis` | Synthesize sales win/loss data into product insights |

### Competitive Intelligence (2)
| Command | What it does |
|---------|-------------|
| `/competitor-analysis` | Deep competitive analysis with SWOT, Porter's Five Forces, PESTEL |
| `/sales-battlecard` | Create competitive battle cards for the sales team |

### Prototyping and Design (8)
| Command | What it does |
|---------|-------------|
| `/design-direction` | Decide what a screen should be before anyone builds it: its question, real references, 3 to 5 directions, one choice with exact values. Output for designers, AI tools, or PRDs; supports `--flow`, `--strict`, and `--style soft`, `minimal`, or `brutalist` for a product with no system yet |
| `/design-audit` | Measure a live page, score ten design checks out of 20, and get the top three fixes with exact values; supports `--quick`, `--competitor`, `--benchmark`, `--change` |
| `/ui-upgrade` | Take an existing UI from audit to a better version on its own branch, with a measured before and after and every removal named; supports `--plan`, `--floor`, `--states` |
| `/prototype` | Build something people can click with Artifacts, or hand it to Figma, Lovable, v0, or Bolt (auto-loads design direction); `--compare` puts several approaches on one page |
| `/generate-ai-prototype` | Generate AI prototype prompts from PRD specs (supports `--with-taste` for design direction) |
| `/napkin-sketch` | Settle what goes on a screen, and in what order, with a sketch in text; `--match` measures a live page first |
| `/prototype-feedback` | Turn reactions into one decision (ship, iterate, or kill) and the next changes; supports `--plan`, `--compare`, `--design` |
| `/design-practice` | Train your own eye for UI in 15 to 30 minutes: commit to an answer first, then see it measured |

### Development and Execution (19)
| Command | What it does |
|---------|-------------|
| `/create-tickets` | Create tickets via Linear/Jira MCP or formatted text — one per domain change, sourced, unsized (supports `--quick`, `--stories`) |
| `/autoresearch` | Run autonomous keep/discard experiment loops against a measurable metric across code, analytics, and PM workflows |
| `/launch-checklist` | Plain launch checklist, one line per task with its owner, grouped by date (supports `--testplan`) |
| `/pre-mortem` | Structured pre-mortem before launches or major decisions |
| `/post-mortem` | Blameless post-mortem after incidents or failed launches |
| `/sprint-planning` | Sprint planning and backlog grooming |
| `/sprint-sync` | Weekly sprint changeover: close out the ended sprint, set the next goal, fix stale tickets, writing only what you approve |
| `/backlog-groom` | Whole-board hygiene pass over the issue tracker (read-only triage checklist; optional score-order ranking, off by default) |
| `/refinement-prep` | Slate the next refinement ceremony off a cleaned tracker (read-only) |
| `/analytics-instrumentation` | Design tracking plans for product features |
| `/deprecation-plan` | Plan and execute feature deprecations |
| `/ai-quality-debug` | Evaluate and debug AI/ML feature quality |
| `/explore-codebase` | Pre-implementation codebase exploration (read-only) |
| `/execution-plan` | Create tracked markdown execution plans |
| `/code-first-draft` | Initial feature implementation (supports `--from-plan`) |
| `/code-review` | Comprehensive code review across 8 dimensions |
| `/peer-review` | Cross-model code review verification |
| `/update-docs` | Update documentation after code changes |
| `/cto-consult` | CTO simulation for technical pushback and phase planning |

### Learning and Growth (1)
| Command | What it does |
|---------|-------------|
| `/learning-mode` | Three-level teaching mode for technical PMs |

### Knowledge Management (2)
| Command | What it does |
|---------|-------------|
| `/second-brain` | Build and maintain a compounding PM knowledge base (Karpathy's LLM Wiki pattern); modes: `init`, `ingest`, `query`, `compile`, `explore`, `lint`, `prep`, `status` |
| `/chat-ingest` | Pull high-signal chat threads into the second-brain knowledge base (channel sweep, topic search, catch-up) |

### Automation and Cadence (12)

These skills are built to run on a schedule as **routines** (see below), though each also works on demand.

| Command | What it does |
|---------|-------------|
| `/action-sweep` | Sweep every connected source for open action items, reconcile against the tracker, execute or propose each |
| `/loose-threads` | Open-loop radar — surface stalled two-way conversations you may be dropping |
| `/proactive-gaps` | Where is the upside, read from outside — problems other institutions wrote down, joined to assets you already own, each with a test and a falsifier |
| `/warehouse-brief` | Weekly inside-out brief — 3 to 5 insights computed from your warehouse, each landed on a live decision and its owner, reconciled a second way |
| `/weekly-readahead` | Draft and publish a weekly read-ahead for a recurring cross-team meeting |
| `/weekly-review-fill` | Base tier of the periodic-review cascade — drafts the week's review straight into your review entry from completed work |
| `/monthly-review-fill` | Rolls up the month's weekly reviews into a synthesized monthly assessment |
| `/quarterly-review-fill` | Rolls up the quarter's monthly reviews into a synthesized quarterly assessment |
| `/decision-log` | Log decisions from meeting notes and chat, and queue the real ones for your review |
| `/team-digest` | Draft one team channel post on what moved, by project, since the last digest you posted |
| `/project-signals` | Append dated, sourced facts to the Signals field in your project plan |
| `/routine-responder` | Turn a routine's notification thread into a two-way conversation and continue the underlying skill |

### Fun (1)
| Command | What it does |
|---------|-------------|
| `/ralph-wiggum` | Devil's advocate reviewer with humor and sharp critique |

## Recommended Workflows

These workflows chain skills together for common PM activities.

**Daily PM Workflow:**
`/daily-plan` → take meeting notes → `/meeting-notes` → `/slack-message` for follow-ups

**Weekly PM Cycle:**
Monday `/weekly-plan` → daily workflow → Friday `/weekly-review` → `/status-update`

**PRD Lifecycle:**
`/user-research-synthesis` → `/impact-sizing` → `/prd-draft` → `/prd-review-panel` → `/create-tickets` → `/launch-checklist` → `/feature-results`

**Strategic Planning:**
`/define-north-star` → `/metrics-framework` → `/write-prod-strategy` → `/prioritize`

**Design-Led Prototyping:**
`/design-direction` → `/prototype` or `/generate-ai-prototype --with-taste` → `/prototype-feedback` → iterate

**Audit and Upgrade an Existing UI:**
`/design-audit [existing-ui]` → `/ui-upgrade` (fix it on a branch) → `/design-audit` again, by someone who did not build it. If the audit says the concept is wrong, `/design-direction` comes first

**Build with AI (for PMs who code):**
`/cto-consult` → `/explore-codebase` → `/execution-plan` → `/code-first-draft --from-plan` → `/code-review` → `/update-docs`

**Pre-Launch Risk:**
`/pre-mortem` → `/launch-checklist` → `/decision-doc`

**New Feature Research:**
`/opportunity-sizing` → `/survey-builder` → `/interview-guide` → `/voice-of-customer` → `/prd-draft`

**Second Brain (compounding knowledge):**
`/second-brain init <focus>` → `/second-brain ingest <source>` → existing skills auto-file into the brain → `/second-brain query` before PRDs or strategy → weekly `/second-brain lint` + `/second-brain explore`

**Periodic-Review Cascade (roll-up, not re-derivation):**
weekly `/weekly-review-fill` → monthly `/monthly-review-fill` (rolls up the weeks) → quarterly `/quarterly-review-fill` (rolls up the months)

**Stay-on-top Radar (run as routines):**
`/action-sweep` (open items across sources) + `/loose-threads` (dropped conversations) + `/proactive-gaps` (upside from outside) + `/warehouse-brief` (upside in your own data) — schedule these so they land in your notifier without you asking

## Pro Tips

1. **Use dictation.** Talk to Claude Code like a colleague. Much faster than typing.
2. **Gossip to your copilot.** "You won't believe what just happened in my stakeholder meeting..." Keep it updated on organizational dynamics.
3. **Plan mode for complex tasks.** Use `Shift+Tab` to review Claude's plan before it executes.
4. **Multiple instances.** Run 2-3 Claude Code sessions in parallel for different initiatives.
5. **Clear context when switching.** Use `clear` to reset the conversation for a new topic.
6. **Upload existing docs early.** Drop your PRDs, strategy docs, research, and meeting notes into `context-library/` for richer outputs from day one.

## How Is This Different From Regular AI Tools?

| Regular ChatGPT/Claude | PM Jarvis |
|------------------------|-------------|
| Forgets your company context | Always knows your business, team, and stakeholders |
| Generic output | Matches your writing style automatically |
| One-shot responses | Evolves PRDs through multiple stages |
| No file system access | Creates and edits files directly in your project |
| Single perspective | Multi-agent reviews from 7 perspectives |
| No tool integration | Connects to your analytics, PM tools, and more via MCPs |
| Only runs when you prompt it | Routines run recurring work on a schedule and report back |
| Starts fresh every chat | Persistent memory carries context across sessions |

## Getting Started Checklist

- [ ] Install Claude Code
- [ ] Clone this repo and run `claude` from the project root
- [ ] Fill out `context-library/business-info-template.md` with your product details
- [ ] Add your writing styles to `context-library/writing-style-*.md`
- [ ] Add stakeholder profiles to `context-library/stakeholder-template.md`
- [ ] Configure your voice (`config/house-style.md`) and interaction style (`config/persona.md`)
- [ ] Install the hooks: copy `config/settings-template.json` to `.claude/settings.json`
- [ ] Connect your tools with `/connect-mcps connect to [tool]`
- [ ] Before your first product mockup, fill in `context-library/design-system.md` (where your front end keeps tokens, type, components, icons)
- [ ] Before your first `/design-audit`, install Node 22 or newer and Chrome, which its scripts run on
- [ ] Before your first `/warehouse-brief`, fill in `context-library/metrics/warehouse-map.md` (tables, grains, traps)
- [ ] Check `config/write-surfaces.md`: which of your own stores take a draft in place
- [ ] Point `{{OPERATING_PRINCIPLES_DOC}}` at your operating-principles doc, if you keep one
- [ ] Try `/daily-plan` or `/prd-draft` for your first command
- [ ] Upload existing PRDs, strategy docs, and research to `context-library/`

## License

MIT. See [LICENSE.md](LICENSE.md).

---

**Ready to start? Fill out your business context, run `/daily-plan`, and see what an AI copilot that actually knows your company feels like.**
