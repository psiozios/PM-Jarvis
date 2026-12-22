---
name: prototype-feedback
description: Review a prototype you already built — a v0, Lovable, or Bolt link, or something made in-session — against its PRD, design direction, and user research, returning must-fix, should-fix, and nice-to-have. Repeats round by round until validated. Use prototype to build one in the first place.
user-invocable: true
disable-model-invocation: false
---

# Prototype Feedback Loop Workflow

Rapidly iterate on prototypes using AI-powered building and automated feedback collection.

## Quick Start

1. Share a prototype link (v0/Lovable/Bolt) or describe what you built
2. I check the related PRD, design system, and user research for context
3. I run a structured feedback analysis (PRD alignment, usability, multi-perspective)
4. I deliver prioritized recommendations: must-fix, should-fix, and nice-to-have
5. You iterate on the prototype and we repeat until validated

**Example:** "Review my checkout prototype: [link]. PRD is in outputs/prds/checkout-redesign.md"

**Output:** Saved to `outputs/prototypes/[feature]-feedback-round-[N].md`

**Time:** 30 minutes per feedback round

## Context Routing

**Check these files before providing feedback:**

| Source | Files/Folders | What to Extract |
|--------|---------------|-----------------|
| PRD | `outputs/prds/`, `context-library/prds/` | Requirements, acceptance criteria, success metrics |
| Shipping UI | the front-end code at the paths in `context-library/design-system.md` | Tokens, type, components, icons the prototype must match; flag any component that is neither in the code nor labeled proposed (`references/protocols/register.md`, UI Authority) |
| Stakeholder Profiles | `context-library/stakeholder-*.md` | Who reviews this, their priorities and concerns |
| User Research | `context-library/research/` | User pain points, quotes, behavior patterns |
| Past Prototypes | `outputs/prototypes/` | Previous feedback rounds, resolved issues |
| Design Direction | `outputs/prototypes/*-design-direction.md` | Target parameters (variance, motion, density), style preset, anti-patterns |


For live tool data (task tracker, chat platform, issue tracker, metrics source), route through `references/mcp-routing.md` — read it when the task wants data no local file holds. All sources degrade to the files above when a tool is not connected. A source that is connected but fails — an expired credential, a revoked scope, an OAuth refresh with no browser — is reported unavailable by name with its reason and never listed among the sources swept (`references/protocols/source-preflight.md`).

## Tools and Timing

**Tools:** v0/Lovable/Bolt + NotebookLM + Claude
**When:** Validating new features before full build

---

## Feedback Analysis Template

Use this structure for every feedback round:

### PRD Alignment Check

| PRD Requirement | Prototype Status | Gap? |
|----------------|-----------------|------|
| [Requirement 1] | Implemented / Partial / Missing | [Description if gap] |
| [Requirement 2] | Implemented / Partial / Missing | [Description if gap] |
| [Requirement 3] | Implemented / Partial / Missing | [Description if gap] |

### Usability Assessment

| Heuristic | Rating (1-5) | Issues | Recommendation |
|-----------|-------------|--------|----------------|
| Visibility of system status | | | |
| Match between system and real world | | | |
| User control and freedom | | | |
| Consistency and standards | | | |
| Error prevention | | | |
| Recognition over recall | | | |
| Flexibility and efficiency | | | |
| Aesthetic and minimal design | | | |

### Multi-Perspective Feedback

**Engineering view:** [Technical feasibility, performance concerns, implementation complexity, tech debt risks]

**Design view:** [Visual consistency, interaction patterns, accessibility gaps, design system alignment]

**User view:** [Ease of use, value clarity, friction points, learning curve, "would they actually use this?"]

### Tool-Specific Feedback Adjustments

Adjust feedback focus based on which tool generated the prototype:

**v0.dev prototypes (single components):**
- Focus on: Component behavior, interaction states, visual polish, responsive behavior
- De-emphasize: Navigation flow, multi-page consistency, backend integration (v0 is component-level)
- Ask: "Does this component work in isolation? How will it integrate with the existing UI?"

**Lovable/Bolt.new prototypes (full-stack apps):**
- Focus on: End-to-end user flow, page-to-page navigation, data persistence, error handling
- De-emphasize: Pixel-perfect styling (these tools prioritize function over form)
- Ask: "Does the full flow work? Are there dead ends or missing states?"

**Claude Artifacts (quick mockups):**
- Focus on: Conceptual accuracy, layout structure, content hierarchy
- De-emphasize: Visual fidelity, interaction details (Artifacts are low-fidelity by nature)
- Ask: "Does this capture the right concept? Is the information architecture correct?"

**Figma prototypes (designer-created):**
- Focus on: Design system compliance, accessibility, edge case handling, micro-interactions
- De-emphasize: Technical feasibility (that's the engineer's feedback domain)
- Ask: "Is this usable? Does it handle real-world scenarios beyond the happy path?"

**ASCII/napkin sketches (from /napkin-sketch):**
- Focus on: Layout logic, information hierarchy, flow completeness
- De-emphasize: Everything visual (it's ASCII art, not a design comp)
- Ask: "Is the structure right? Are we missing any screens or states?"

### Prioritized Recommendations

| # | Issue | Severity | Fix | Iteration |
|---|-------|----------|-----|-----------|
| 1 | [Must-fix before beta] | Critical | [Specific fix] | Current |
| 2 | [Should-fix before GA] | Medium | [Specific fix] | Next |
| 3 | [Nice-to-have polish] | Low | [Specific fix] | Later |

**Each fix stays inside the existing components** (`.claude/skills/prototype/SKILL.md`, Binding Rules). A fix that would swap a component type, remove something from the screen, or truncate it goes in as layout options for the user to pick from, never as the fix itself.

---

## Workflow

### Step 1: Build Initial Prototype

**Using v0 (for UI components):**

```bash
# Go to v0.dev
# Paste your feature description:

"Build a task management interface with:
- List view of tasks with checkboxes
- Ability to add new tasks
- Filter by status (all/active/completed)
- Clean, modern design similar to Linear

Include:
- Search functionality
- Due date display
- Priority labels (high/medium/low)"
```

**v0 generates:**
- React component
- Fully functional prototype
- Copy-paste ready code

**Using Lovable (for full-stack apps):**

```bash
# Go to lovable.dev
# Describe full feature:

"Build a customer feedback submission portal:
- Public form for submitting feedback
- Backend to store submissions
- Admin dashboard to review
- Email notifications on new submissions"
```

**Lovable generates:**
- Frontend + backend
- Database schema
- Working prototype with real functionality

**Using Bolt (middle ground):**
- Good for interactive prototypes
- Handles forms, validation, multi-step flows
- Between v0 (UI only) and Lovable (full stack)

**Pro tip:** Start with PRD from your PRD workflow, paste into AI builder, get 80% done automatically.

### Step 2: Refine Prototype (30-60 min)

**Iterate with AI:**

```
"Make these changes:
1. Move the search bar to the top right
2. Add bulk actions (select multiple, mark complete)
3. Make priority labels more prominent
4. Add keyboard shortcuts (enter to add task, / for search)"
```

AI updates code in real-time. Test changes immediately.

**Polish details:**
- [ ] Error states (what happens when something fails?)
- [ ] Empty states (what shows when no data?)
- [ ] Loading states (what shows while loading?)
- [ ] Mobile responsive (does it work on phone?)

### Step 3: Collect User Feedback (1 day)

**Deploy prototype:**
- v0: Export to CodeSandbox or Netlify
- Lovable: One-click deploy
- Bolt: Deploy to their hosting

**Share with users:**

**Email template:**
```
Subject: Quick feedback needed on [Feature] prototype

Hi [Name],

We're exploring [feature] and would love 15 minutes of your time to get feedback on a prototype.

Try it here: [link]
Then book time: [calendly link]

Or just reply with your thoughts!

Thanks,
[You]
```

**Interview script:**
```
1. Don't explain anything. Just share link.
2. Watch them try to use it (screen share).
3. Ask: "What do you think this does?"
4. Ask: "Try to [accomplish task]. Think out loud."
5. Note: Where do they get confused? What surprises them?
6. Ask: "Would you use this? Why/why not?"
7. Ask: "What's missing? What would you change?"
```

**Capture everything:**
- Record sessions (with permission)
- Take notes
- Screenshots of confused moments

### Step 4: Synthesize Feedback (30 min)

**Use NotebookLM:**

1. Upload all interview transcripts
2. Upload session recordings (transcribe first)
3. Upload notes

**Query:**
```
"Analyze these user feedback sessions:

1. What patterns did you see?
   - Where did users get confused?
   - What worked well?
   - What didn't work at all?

2. Group feedback into themes

3. Rate each issue by:
   - Frequency (how many users hit this?)
   - Severity (how bad is it?)

4. Recommend top 3 changes for next iteration"
```

**Output:** Prioritized list of changes to make.

### Step 5: Iterate Prototype (1-2 hours)

**Make top changes:**

```bash
# Back to v0/Lovable/Bolt

"Based on user feedback, make these changes:

High priority:
1. [Change 1 - 80% of users confused by X]
2. [Change 2 - 60% of users couldn't find Y]
3. [Change 3 - 100% of users asked for Z]

Update the prototype to address these issues.

Change only what is listed. Keep every other component type, field, and
action as it is, and don't truncate anything. If something doesn't fit,
show me layout options before changing it."
```

AI updates the prototype. Test yourself.

### Step 6: Second Round of Feedback (1 day)

**Same process, new users (if possible):**
- Show updated prototype
- See if issues are fixed
- Discover new issues

**Or test with same users:**
- "Here's the updated version"
- "Did we address your concerns?"
- "What else needs work?"

### Step 7: Decide to Build or Iterate (30 min)

**Success criteria checklist:**
- [ ] Users understand what it does (>80%)
- [ ] Users can complete core tasks (>70%)
- [ ] Users would actually use this (>60%)
- [ ] No critical usability issues
- [ ] Feedback is mostly positive

**If yes:** Write real PRD and hand off to eng/design  
**If no:** Another iteration or pivot

---

## Automation Opportunities

### Automated Feedback Collection

**Using Typeform + Make.com:**

1. User tries prototype
2. Typeform survey pops up automatically
3. Responses go to Airtable
4. Claude synthesizes daily
5. Slack notification with insights

**Questions to ask:**
- What were you trying to do?
- Did you accomplish it? (Yes/No)
- What was confusing?
- What would you change?
- Would you use this? (1-5 scale)

### Automated Session Recording

**Using FullStory or Hotjar:**
- Tracks all user sessions
- Shows where users click, scroll, rage-click
- Heatmaps show attention patterns
- AI can analyze patterns

### Continuous Feedback Loop

**Weekly cycle:**
1. **Monday:** Build/update prototype
2. **Tuesday-Thursday:** Collect feedback
3. **Friday:** Synthesize and iterate
4. **Repeat** until validated

---

## Example: Full Cycle

**Week 1:**
- Built initial prototype (2 hours)
- Tested with 5 users (1 day)
- Found: Nobody understood the navigation
- Iterated: Simplified nav (1 hour)

**Week 2:**
- Tested new version with 5 users (1 day)
- Found: Nav fixed! But bulk actions confusing
- Iterated: Redesigned bulk actions (1 hour)

**Week 3:**
- Tested again with 3 users (1 day)
- Found: 100% success rate on core tasks
- Decision: Validated! Write real PRD

**Total time:** 3 weeks, ~12 hours of work  
**Alternative:** 7-12 weeks, full build, then discover it's wrong

**ROI:** 6-9 weeks saved, $50K+ in eng time saved

---

## Common Mistakes

**Don't:**
- ❌ Build production code (it's a prototype!)
- ❌ Make it perfect (good enough to test)
- ❌ Test with only internal team (get real users)
- ❌ Ignore negative feedback (embrace it)
- ❌ Iterate forever (set a limit: 3-4 rounds max)

**Do:**
- ✅ Build fast, test fast, learn fast
- ✅ Embrace rough edges (it's fine for a prototype)
- ✅ Get in front of real users ASAP
- ✅ Track feedback systematically
- ✅ Know when to kill bad ideas early

---

## Tool Recommendations

**For UI prototypes:** v0.dev  
**For full-stack apps:** Lovable.dev  
**For interactive flows:** Bolt.new  
**For feedback synthesis:** NotebookLM  
**For session recording:** FullStory or Hotjar  
**For surveys:** Typeform or Tally

**Start free, upgrade if you're using daily.**

---

## Advanced: Multi-Variant Testing

**Test 2-3 approaches at once:**

**Variant A:** Approach 1 (e.g., wizard-style onboarding)  
**Variant B:** Approach 2 (e.g., dashboard-style onboarding)  
**Variant C:** Approach 3 (e.g., tutorial-style onboarding)

**Split users:**
- 5 users per variant
- See which performs best
- Build the winner

**Faster learning, better outcomes.**

---

## Measuring Success

**Prototype velocity:**
- Ideas → prototype: <2 hours
- Prototype → feedback: <2 days
- Iterations per week: 2-3

**Validation quality:**
- User success rate: >70%
- Would-use rate: >60%
- Critical issues found: 0

**Business impact:**
- Features validated before build: 90%
- Failed features caught early: 100%
- Eng time saved: $50K+ per year

---

**Time saved:** 6-9 weeks per feature
**Cost saved:** $50K+ per year in eng time
**Success rate:** 90% (vs. 40% building without validation)

---

## Output Quality Self-Check

Before delivering prototype feedback, verify:

- [ ] **PRD alignment checked** -- Every PRD requirement is mapped to prototype status (implemented, partial, missing)
- [ ] **Usability heuristics scored** -- At least 5 Nielsen heuristics rated with specific issues noted
- [ ] **Multi-perspective feedback included** -- Engineering, design, and user viewpoints are all represented
- [ ] **Recommendations are prioritized** -- Issues ranked by severity with clear fix descriptions and iteration assignment
- [ ] **Context was checked** -- PRD, user research, and stakeholder profiles were referenced (not just generic feedback)
- [ ] **Actionable next steps** -- PM knows exactly what to change in the next iteration
- [ ] **Fixes stay inside the components** -- Any swap, removal, or truncation is offered as layout options, not listed as a fix
- [ ] **Success criteria referenced** -- Feedback connects back to PRD success metrics and kill criteria
- [ ] **Previous feedback rounds referenced** -- If this is round 2+, confirm previous issues were resolved

If any check fails, fix it before delivering. Generic feedback wastes iteration cycles.

---


## Formal Eval

**Do not present the output until this has run.** Spawn a separate eval agent in a clean context window and hand it the output (or its absolute path), this skill's `evals.md`, `config/house-style.md`, and the sources the output cites — E7 cannot be scored without them, and scoring it from plausibility is a vacuous PASS. It returns a PASS / PARTIAL / FAIL / N-A table with remediation for every FAIL. Loop until zero FAILs, then log the run in the Eval Results Log in `evals.md`.

See `references/protocols/skill-evals.md`.

## Mode: Visual Design Critique (--design)

Use `/prototype-feedback --design` for focused visual design feedback on in-progress prototypes. Applies the 7-dimension audit framework (shared with `/design-audit`) to catch visual quality issues before shipping.

```
/prototype-feedback --design

Paste a screenshot, Figma link, or describe what you see.
Tell me: what's the context (new feature, redesign, marketing page) and who's the primary user.

I'll apply visual design critique across 7 dimensions and check against your design direction if one exists.
```

**Note:** For auditing existing/shipped UIs or competitor products, use `/design-audit` instead. This mode is for prototypes still in development.

### Design Direction Validation

If a design direction file exists at `outputs/prototypes/[feature]-design-direction.md` (from `/design-direction`), validate the prototype against those parameters:

- **Variance:** Does the prototype's distinctiveness match the target level?
- **Motion:** Are animations at the right intensity? Too much? Too little?
- **Density:** Is information density appropriate for the target?
- **Anti-patterns:** Does the prototype violate any items on the ban list?
- **Style preset:** If a preset was chosen (soft, minimal, brutalist), does the prototype feel consistent with it?

### 7-Dimension Visual Critique Framework

**1. Typography**
- Is there a clear hierarchy? (Headline, subhead, body, caption are visually distinct)
- Maximum 2-3 type styles in use (not 5+ variations)
- Font sizes appropriate for reading distance and device
- Line length readable (45-75 characters per line for body text)
- Brand-aligned font choices (not default system fonts without intention)

**2. Color and Surfaces**
- Does color communicate meaning, not just aesthetics?
- Sufficient contrast ratios for accessibility (4.5:1 for body text, 3:1 for large text)
- No more than 3-4 primary colors in use
- Surface depth is clear (backgrounds, cards, layers are visually differentiated)
- No AI purple gradients, neon glows, or pure black (#000) backgrounds

**3. Layout**
- Does the layout support natural scanning patterns?
- Is there consistent spacing (4px/8px grid system)?
- Are related elements grouped? Unrelated elements separated?
- Enough whitespace? (Too tight = overwhelming. Too loose = disconnected.)
- No cookie-cutter layouts (generic 3-column icon grids, centered hero when variance > 0.4)

**4. Interactivity**
- Are all interactive states designed? (Hover, focus, active, disabled, loading)
- Feedback for every user action (clicks, submissions, toggles)
- Animations serve a purpose (guide attention, show state change)
- Hardware-accelerated only (transform/opacity, not layout properties)

**5. Content**
- Realistic sample data (not Lorem ipsum or "Jane Doe")
- Microcopy is clear and action-oriented (buttons say what they do)
- Empty, error, and success states are designed
- No AI cliches or generic marketing copy

**6. Components**
- Does this match the design system?
- Are interactive elements (buttons, links, inputs) visually consistent?
- Are similar things styled the same way?
- No emoji used as functional icons (use SVG icons instead)

**7. Code Quality (Visual Impact)**
- Images optimized (no slow loads)
- Animations don't cause layout shift or jank
- Semantic HTML and ARIA labels present
- Responsive behavior works at all breakpoints

### Design Critique Output Format

```
## Visual Design Critique: [Feature / Screen]

### Design Direction Check
[If design direction exists: Does this prototype match the target parameters?
 Variance: [Match/Deviation] | Motion: [Match/Deviation] | Density: [Match/Deviation]
 Anti-pattern violations: [List any]]

### Dimension Scores

| Dimension | Score (1-5) | Key Issue |
|-----------|-------------|-----------|
| Typography | X/5 | [One-line] |
| Color & Surfaces | X/5 | [One-line] |
| Layout | X/5 | [One-line] |
| Interactivity | X/5 | [One-line] |
| Content | X/5 | [One-line] |
| Components | X/5 | [One-line] |
| Code Quality | X/5 | [One-line] |

### Strongest elements
[What's working well -- be specific]

### Issues by severity

**High (fix before launch):**
- [Issue] (Dimension: [X]): [What it is] -> [How to fix it]

**Medium (address in next iteration):**
- [Issue] (Dimension: [X]): [What it is] -> [How to fix it]

**Low (nice to have):**
- [Issue] (Dimension: [X]): [What it is] -> [Suggestion]

### Accessibility flags
- [Any contrast, keyboard, or screen reader issues]
```

## When to Use

- Build → review → iterate prototype workflow. Structured feedback collection and iteration.

## When NOT to Use

- When a different skill better fits the task. Check Cross-Skill Links for alternatives.

## Cross-Skill Links

- `/prototype` -> before feedback, to build the thing being reviewed; after, to apply the fixes
- `/design-direction` -> when there is no direction file to validate the prototype against
- `/design-audit` -> when the target is a shipped UI or competitor product, not an in-progress prototype
- `/generate-ai-prototype` -> when the next iteration goes back through v0, Lovable, or Bolt
- `/prd-review-panel` -> when the open questions are about requirements, not visual quality
- `/create-tickets` -> when must-fix items become engineering work
