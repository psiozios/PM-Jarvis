---
name: prototype
description: Turns a PRD or feature description into something people can click - built here as HTML or React, or handed off as a prompt for v0, Lovable, or Bolt, or as a Figma spec. Maps every screen to a requirement, builds every state, and checks the render before showing it.
user-invocable: true
disable-model-invocation: false
---

Turns requirements into a prototype that settles a question. It is the cheapest way to find out a plan is wrong. It is also disposable: build the uncertain part, skip what everyone agrees on, and stop once the question is answered.

## Quick Start

**What to provide:** a PRD, a feature description, or a napkin sketch.

```
/prototype                               reads your latest PRD and recommends a type
/prototype artifacts                     builds HTML or React right here
/prototype v0 | lovable | bolt           a prompt to paste into that tool
/prototype figma                         a handoff spec for a designer
/prototype --compare <feature>           two to four approaches on one page, behind a picker
/prototype [paste a description]         recommends the type from what you wrote
```

**What you get:** a prototype or a ready-to-paste prompt, with every requirement mapped, every state built, and a list of what is not real.

## Binding Rules

**A UI edit stays inside the existing components.** This binds every change to a screen that already exists: a shipped screen, a mockup, or an earlier round of a prototype. It lives here, and the other design skills point to it.

- **Never swap a component type.** A dropdown stays a dropdown unless the user asked for that swap.
- **Never drop information the user didn't name.** Every field, label, column, and action that was on the screen is still on it after the edit.
- **Never truncate.** No clipped text, no ellipsis, and no "show more" added to make room.
- **If the content doesn't fit, stop and show layout options first.** Give two or three, say what each one changes, and build the one the user picks.

This rule covers what an edit may change. Where tokens, type, and components come from is UI Authority in `references/protocols/register.md`. When the thing being changed also appears on other screens, list them before editing (`.claude/skills/code-first-draft/SKILL.md`, Step 3, "Build general, not one-off") and let the user pick which ones the change covers.

**In every prototype:**

- **Sample data is invented, and says so.** Shape it like the real thing: long names, large numbers, one row, two hundred rows. Never put customer data in a prototype or an outside tool.
- **Every state of the part you build is there,** and people can reach it. A state in a comment does not count.
- **Nothing half-made.** No placeholder text, no dead buttons that look alive. If a control does nothing, it is not there, or it says so.

## Context Routing

| Source | Where | What to extract |
|--------|-------|-----------------|
| PRD | `outputs/prds/`, `context-library/prds/` | Requirements, flows, edge cases, what success means |
| Direction and sketches | `outputs/prototypes/*-design-direction.md`, `*-napkin-sketch.md` | The ranked content, the chosen approach, the values |
| Earlier versions | `outputs/prototypes/<feature>-*` | What was tried, what people said |
| The product's look | The front-end code at the paths in `context-library/design-system.md`. The brand guide is for marketing pages only (`references/protocols/register.md`, UI Authority) | Tokens, type, components, icons. Anything new is labeled proposed |
| Research | `context-library/research/`, or a live source through `references/mcp-routing.md` | Real words, real confusion |
| Reviewers | `context-library/stakeholder-*.md` | Who will look at this and what they care about |

All sources degrade to the local files when a tool is not connected. One that is connected but fails is reported by name with its reason (`references/protocols/source-preflight.md`).

## Workflow

Read `config/design-standard.md` first.

1. **Name the question** this prototype answers, and what result would change the plan. If nothing would, do not build it.
2. **Gather** the sources above, then present what you found and ask only for what is missing. With no PRD, offer three ways on: write one first (`/prd-draft`), take a short verbal brief, or explore roughly.
3. **Fill the brief** in `templates/ui-brief-template.md`: one job, one primary action, content ranked, states. If a design direction exists, its brief and its values are yours, so skip this. If not, take the product's tokens.
4. **Pick the type,** give the reason, and let the user override it.

   | Type | Best for |
   |---|---|
   | **Artifacts** | One screen, a short flow, or a static page, to look at today |
   | **v0** | A polished component or page in React |
   | **Lovable** | Several pages with data and sign-in |
   | **Bolt** | A quick full-stack build that will change a lot |
   | **Figma spec** | A designer will build it in an existing system |

5. **Build it.**
   - **Here:** structure in grayscale with real content first, then type, color, and every state. Add a small switcher, outside the design, that opens each state. One self-contained HTML file.
   - **With `--compare`:** two to four approaches in one file, behind a picker outside the design. They differ on one named axis and share the same content.
   - **For v0, Lovable, or Bolt:** write the prompt with `.claude/skills/generate-ai-prototype/SKILL.md`, which holds the block for each tool, then come back to step 6 with a screenshot of the result.
   - **For Figma:** fill `.claude/skills/prototype/references/figma-handoff.md`.
6. **Look at it, then use it.** Both tools are in `.claude/skills/design-audit/scripts/`. Measure every state, not only the first (`measure.mjs --squint --root main` leaves out the switcher), and open the blurred picture. Then replay the main tasks with `flows.mjs`, with a double press and a refused request in them: a page can score full marks and still place the same order twice. Correct it before the user sees it, three looks at most.
7. **Map the requirements.** Each one is covered, or listed as uncovered with a reason. With no PRD, say so and map the brief.
8. **Hand over:** what to try first, what is fake, what question to answer while clicking. Then offer `/prototype-feedback`.

**When feedback comes back,** read the earlier version first, then change what the feedback named and nothing else.

## Output Template

Goes in the reply, and behind an "About" link in the switcher bar when someone else will open the page:

```markdown
**Question this answers:** [one sentence]

**Requirements**
- [x] [covered, and where]
- [ ] [not covered: out of scope, later round, or cannot be prototyped]

**Not real:** [data, sign-in, anything that only looks as if it works]
**Next:** [try it, `/prototype-feedback`, or the next version]
```

Save to `outputs/prototypes/[feature]-[type].html`, or `.md` for a prompt or a spec. One file per prototype, revised in place each round with a dated changelog line (`references/protocols/knowledge-capture.md` §6). A second copy exists only when the user asks to compare two, and then each is named for its idea, never `-v2`.

## Output Quality Self-Check

- [ ] The question is stated, and the prototype answers it
- [ ] One primary action per view, and after it the loudest thing is the top-ranked content
- [ ] Empty, loading, partial, error, and success are built and reachable
- [ ] The main flow works from start to finish, including going back
- [ ] Every requirement is mapped, with reasons for the gaps and nothing added
- [ ] The design direction, or the product's tokens, are visible in the values
- [ ] It was looked at after rendering, and at 390px wide
- [ ] On a revision: same component types, nothing missing that the user didn't name, nothing truncated

## Formal Eval

After the prototype or prompt is ready, run the self-check, then spawn a separate eval agent in a clean context window. Hand it the output, the PRD or brief, this skill's `evals.md`, `config/house-style.md`, and `config/design-standard.md`. Loop until zero FAILs, then log the run in `evals.md`.

See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/prd-draft` -> when no requirements exist, or what you learned changed them
- `/design-direction` -> when nobody has chosen an approach yet
- `/napkin-sketch` -> when the structure is unclear and a sketch would settle it faster
- `/design-audit --quick` -> when the prototype is about to be shown
- `/prototype-feedback` -> when people have reacted, or several versions need comparing
- `/user-interview` -> when real users will try it
- `/create-tickets` -> when it was approved and becomes engineering work

## When to Use

- A PRD exists and people need to see it before engineering commits
- Two approaches are live and talking about them has stopped helping
- A user test needs something to touch

## When NOT to Use

- There are no requirements (`/prd-draft`), or the look or concept is undecided (`/design-direction`)
- A real product is being changed (`/ui-upgrade`, `/code-first-draft`), or there is no screen at all

## Common Mistakes

- **Prototyping the login page.** Build the part people disagree about.
- **Accounts, checkout, or an admin panel** in something you will throw away.
- **More than four screens.** The question got lost.
- **Showing the first render.**
