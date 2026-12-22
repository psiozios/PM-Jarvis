# Launch Coverage

Bulk reference for `/launch-checklist`. Read it in Step 2 to decide which tasks this launch needs. It is a source to pick from and is never pasted into the checklist: the `P0`, `P1`, and `P2` tags are working notes that stay out of the file, and the 20 to 35 lines that ship are chosen and merged from here. The rules are in `SKILL.md`.

## Pre-Launch: T-4 Weeks

### Product & Design
- P0: PRD reviewed by all stakeholders - PM
- P0: Design finalized and approved - Design
- P1: User flows documented - Design
- P1: Accessibility requirements defined - Design
- P1: Design QA complete - Design

### Engineering
- P0: Technical design doc approved - Eng Lead
- P0: Engineering estimates validated - Eng Lead
- P0: Dependencies identified and scheduled - Eng
- P0: API contracts defined (if applicable) - Eng
- P1: Database schema reviewed - Eng

### Legal & Compliance
- P0: Legal review initiated - Legal
- P0: Privacy impact assessment complete - Legal/Privacy
- P1: ToS/Privacy Policy updates drafted (if needed) - Legal
- P1: Compliance requirements documented - Compliance
- P0: Security review scheduled - Security

### Analytics & Data
- P0: Success metrics defined (STEDII framework) - PM
- P0: Analytics instrumentation plan - Data/Eng
- P1: Dashboards mocked up - PM/Data
- P0: Kill criteria established - PM
- P1: Data retention policy defined - Legal/Data

## Pre-Launch: T-2 Weeks

### Quality & Testing
- P0: QA test plan created - QA
- P0: Unit tests written and passing - Eng
- P0: Integration tests passing - Eng
- P0: E2E tests passing - QA
- P1: Performance testing complete - Eng/QA
- P0: Security testing complete - Security
- P1: Accessibility testing complete - QA/Design
- P1: Cross-browser/device testing - QA

### Beta & Early Access
- P1: Beta users identified (if applicable) - PM
- P1: Beta cohort configured - Eng
- P1: Beta feedback mechanism set up - PM
- P2: Early access partners notified - PM/Partnerships

### Documentation
- P1: User-facing docs drafted - Docs/PM
- P1: FAQ created - PM/Support
- P1: Help center articles written - Docs
- P1: API documentation updated (if applicable) - Eng
- P2: Internal knowledge base updated - PM

### Support & Success
- P0: Support team briefed - PM/Support
- P1: Support playbook created - Support
- P1: CS team enablement session - PM/CS
- P0: Escalation path defined - Support

### Sales & Marketing
- P1: Sales enablement materials prepared - PM/Sales
- P1: One-pager/pitch deck created - PM/Marketing
- P1: Demo environment ready - Eng/Solutions
- P0: Pricing finalized (if new SKU) - PM/Finance
- P1: Marketing assets created - Marketing

### Rollout Plan
- P0: Rollout strategy finalized - PM
- P0: Feature flags configured - Eng
- P0: % rollout schedule defined - PM
- P0: Rollback plan documented - Eng/PM
- P0: Rollback criteria established - PM

## Launch Week: T-0

### Final Checks
- P0: All stakeholders signed off - PM
- P0: Code freeze (if applicable) - Eng Lead
- P0: Final regression testing - QA
- P1: Load testing complete - Eng
- P0: Launch checklist reviewed with team - PM

### Monitoring & Operations
- P0: Dashboards live and tested - Data/Eng
- P0: Alerts configured - Eng
- P0: On-call rotation set - Eng Lead
- P0: Incident response plan ready - Eng/PM
- P0: Rollback runbook accessible - Eng

### Communications
- P1: Internal announcement drafted - PM
- P1: Customer communication drafted - PM/Marketing
- P1: Email/in-app message scheduled - Marketing/PM
- P2: Blog post ready (if applicable) - Marketing
- P2: Social media posts queued - Marketing
- P2: Press release (if major launch) - Comms

### Launch Day
- P0: Feature flag enabled (or % rollout started) - Eng
- P0: Metrics monitored in real-time - PM/Data
- P0: Support monitoring Zendesk/Intercom - Support
- P0: Team available for issues - All
- P1: Launch comms sent - Marketing/PM

## Post-Launch: T+1 Week

### Monitoring & Triage
- P0: Metrics reviewed daily - PM
- P0: User feedback collected - PM/Support
- P0: Bug triage process active - Eng/PM
- P0: Performance monitoring - Eng
- P0: No critical bugs blocking users - Eng/QA

### Communication
- P1: Stakeholder update sent (early results) - PM
- P1: Support team debrief - PM/Support
- P1: Sales/CS team update - PM
- P2: Early wins documented and shared - PM

### Iteration
- P1: User feedback synthesized - PM
- P0: High-priority bugs prioritized - PM/Eng
- P1: Quick wins identified - PM
- P2: V1.1 backlog created - PM

## Post-Launch: T+4 Weeks

### Impact Review
- P0: Metrics vs targets analyzed - PM
- P1: A/B test results (if applicable) - PM/Data
- P0: User adoption measured - PM/Data
- P0: Success criteria met/missed - PM
- P1: Run `/feature-results` for deep analysis - PM

### Documentation
- P1: Lessons learned captured - PM
- P1: What went well / what didn't - Team
- P2: Process improvements identified - PM/Eng Lead
- P0: Post-mortem (if issues) - PM/Eng

### Next Steps
- P1: Iteration roadmap defined - PM
- P2: V2 scoped (if applicable) - PM
- P1: Success communicated broadly - PM
- P2: Wins celebrated with team - PM/Lead

## From the launch template: more tasks by area

- Market: 10+ customer interviews done, messaging tested, competitive positioning validated - PM
- Product: PRD approved, design complete, engineering complete, QA passed, beta tested - PM
- Sales: training complete, demo certified, battle cards ready, sales deck done - Sales
- Marketing: landing page live, blog post written, email drafted, social scheduled - Marketing
- Support: team trained, help docs written, FAQs created - Support
- Launch day: launch channel open, systems check, feature enabled, announcements sent, monitoring active - PM
- After launch: Day 7 metrics review, Week 2 retrospective, Week 4 first improvement shipped - PM

## Launch brief

This belongs on the project page or in the PRD, never on the checklist. Offer it when neither one holds it yet.

- **Launch:** product or feature name, target date, type (major product launch, new feature, update, bug fix release), rollout strategy, launch owner, overall DRI
- **Ideal customer profile:** company size, target user, pain point, current solution
- **Messaging:** For [target customer] who has [problem], our product is [category] that provides [benefit]. Unlike [competitor], we [differentiation].
- **Goals:** one objective with up to three measurable key results
- **Success metrics:** adoption, revenue, and engagement targets
