# File Creation Rules

## The Two-Zone Model

| Zone | Purpose | Who writes | Location |
|------|---------|-----------|----------|
| **Outputs** | Active work in progress | The assistant | `outputs/` |
| **Context Library** | Finalized reference and history | The user (with assistant help on confirm) | `context-library/` |

**Rule:** The assistant writes new files to `outputs/` only. Never to `context-library/`, `config/`, `templates/`, or any other location without explicit instruction from the user.

Once the user finalizes work from `outputs/`, they can move it to `context-library/` for future reference.

## Output Directory Taxonomy

| Directory | What goes here | Created by |
|-----------|---------------|-----------|
| `outputs/prds/` | PRDs being drafted | `/prd-draft`, `/prd-lite` |
| `outputs/meeting-notes/` | Processed meeting notes | `/meeting-notes`, `/meeting-cleanup` |
| `outputs/status-updates/` | Stakeholder updates | `/status-update` |
| `outputs/team-digests/` | Team channel digest drafts, one per run; the draft each posted digest is diffed against | `/team-digest` |
| `outputs/briefs/` | Outside-in upside scans and inside-out warehouse briefs | `/proactive-gaps`, `/warehouse-brief` |
| `outputs/analyses/` | Impact sizing, feature analysis | `/impact-sizing`, `/feature-results`, `/activation-analysis`, `/retention-analysis` |
| `outputs/research-synthesis/` | Interview synthesis, research | `/user-research-synthesis`, `/user-interview` |
| `outputs/decisions/` | Decision docs in progress | `/decision-doc` |
| `outputs/slack-messages/` | Draft communications | `/slack-message` |
| `outputs/prototypes/` | Prototypes, prompts, wireframes, design directions, UI audits, feedback rounds, upgrade reports | `/prototype`, `/generate-ai-prototype`, `/napkin-sketch`, `/design-direction`, `/design-audit`, `/prototype-feedback`, `/ui-upgrade` |
| `outputs/design-practice/` | Practice log and saved references | `/design-practice` |
| `outputs/journey-maps/` | User/customer journey maps | `/journey-map` |
| `outputs/surveys/` | Survey designs | `/survey-builder` |
| `outputs/roadmaps/` | Roadmap drafts | various |
| `outputs/board-decks/` | Executive presentations | `/board-deck` |
| `outputs/business-canvases/` | BMC and Lean Canvas | `/business-model-canvas` |
| `outputs/okrs/` | OKR planning docs | `/okr-planning` |
| `outputs/pre-mortems/` | Pre-mortem risk registers | `/pre-mortem` |
| `outputs/post-mortems/` | Post-mortem reports | `/post-mortem` |
| `outputs/win-loss/` | Win/loss analyses | `/win-loss-analysis` |
| `outputs/content/` | Launch copy, changelogs, onboarding | `/content-marketing` |
| `outputs/plans/` | Tracked execution plans | `/execution-plan` |
| `outputs/daily-plans/` | Dated daily plans | `/daily-plan` |
| `outputs/weekly-plans/` | Weekly priority plans | `/weekly-plan` |
| `outputs/weekly-reviews/` | Weekly retrospectives | `/weekly-review` |
| `outputs/launches/` | Launch checklists in progress | `/launch-checklist` |
| `outputs/interview-guides/` | Research interview guides | `/interview-guide` |
| `outputs/interview-feedback/` | PM job-interview debriefs | `/interview-feedback` |
| `outputs/reviews/` | Adversarial document critiques | `/ralph-wiggum` |
| `outputs/mcp-integration-logs/` | MCP connection logs | `/connect-mcps` |
| `outputs/skill-test-results/` | Skill test output | testing |
| `outputs/ledgers/` | Per-candidate dedup ledgers and their lookup logs, written **before** any proposal list | `/action-sweep`, `/loose-threads`, `/chat-ingest`, `/meeting-cleanup`, `/voice-of-customer`, `/feature-request-analysis`, `/refinement-prep`, `/proactive-gaps`, `/warehouse-brief`, `/decision-log`; source re-check ledgers after a source change (`references/protocols/freshness-provenance.md` rule 7) |
| `outputs/state/` | Skill run state: window markers, carried-item counters, dated run files (`<skill>-run-<date>.md`), and the user's rulings (`rulings-<skill>.md`, `references/protocols/surfacing.md` §6). One owner per file, named for its skill | any skill that reads "since last run" |

**`outputs/state/` exists because a skill's state file needs a declared home.** A bare `.last-sweep` at the repo root breaks the rule above — the assistant writes under `outputs/` — and leaves nobody able to find it. Name the file for its owner: `outputs/state/.last-sweep`, `outputs/state/carried-loose-threads.json`. Routines are the exception and keep their state beside their own prompt, per `references/protocols/routines.md` discipline #2.

## Context Library Taxonomy

These folders store finalized, user-curated reference material:

| Directory | Content |
|-----------|---------|
| `context-library/prds/` | Finalized PRDs, one-pagers, feature briefs |
| `context-library/strategy/` | Roadmaps, OKRs, vision docs, GTM, framework references |
| `context-library/research/` | User research, competitive analysis, personas |
| `context-library/decisions/` | Decision logs, trade-off docs, RFCs |
| `context-library/launches/` | Launch plans, release notes, go-live checklists |
| `context-library/metrics/` | Analytics reports, A/B test results, dashboard exports, and `warehouse-map.md` (tables, grains, traps; read before any warehouse query) |
| `context-library/meetings/` | Meeting notes, retros, syncs, 1:1s |
| `context-library/example-prds/` | Reference PRD examples |
| `context-library/second-brain/` | LLM-maintained wikis by focus area |
| `context-library/other/` | Anything that doesn't fit above |

## Naming Conventions

- Use kebab-case for file names: `voice-task-capture.md`
- Include dates where relevant: `2025-03-15-stakeholder-sync.md`
- One file per artifact, revised in place: a PRD is `[feature].md` with its stage in the header, never a file per stage or a `-v2` copy (`references/protocols/knowledge-capture.md` §6)
