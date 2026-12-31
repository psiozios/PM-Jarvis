---
name: prototype-feedback
description: Turns reactions to a prototype into a decision - ship, iterate, or kill - and the exact next changes. Checks it against its PRD and design direction, plans the test, and compares versions side by side. Use prototype to build one in the first place.
user-invocable: true
disable-model-invocation: false
---

Separates what people did from what they said, checks the prototype against its PRD, and ends on one of three words: ship, iterate, kill. Every change it recommends is specific enough to paste into the next round.

## Quick Start

**What to provide:** the prototype (a link, a file, or a screenshot) and whatever reactions you have.

```
/prototype-feedback <prototype>              analyze reactions and plan the next round
/prototype-feedback --plan <prototype>       a test script and who to ask, before anyone sees it
/prototype-feedback --compare <a> <b> <c>    the same task on several versions, then a choice
/prototype-feedback --design <prototype>     visual critique, plus a check against the design direction
```

**What you get:** one decision with its reason, the findings behind it, and a next round of five changes at most.

## Binding Rules

- **Never invent a reaction, a count, or a saving.** With no user evidence yet, title it an expert review and say so in the first line.
- **Praise is not evidence.** "Looks great" says nothing about whether the task works, and a good-looking prototype hides its own problems.
- **Fixes stay inside the existing components.** One that would swap a component type, remove something from the screen, or truncate it goes in as layout options for the user to pick from, never as the fix itself (`.claude/skills/prototype/SKILL.md`, Binding Rules).
- **Requests for feedback are drafts.** The user sends them.

## Context Routing

| Source | Where | What to extract |
|--------|-------|-----------------|
| The prototype | Open it and use it yourself, first | What it does, as opposed to what the prompt asked for |
| PRD | `outputs/prds/`, `context-library/prds/` | Requirements, success metric, kill criteria |
| Reactions | `context-library/meetings/`, `context-library/research/`, or a live source through `references/mcp-routing.md` | Exact words, and what people did |
| Shipping UI | The front-end code at the paths in `context-library/design-system.md` | Tokens and components the prototype must match. Flag any that is neither in the code nor labeled proposed (`references/protocols/register.md`, UI Authority) |
| Design direction | `outputs/prototypes/*-design-direction.md` | What the screen was meant to answer, and what done looks like |
| Earlier rounds | `outputs/prototypes/*-feedback-round-*` | What was already found, fixed, or accepted |

All sources degrade to the local files when a tool is not connected. One that is connected but fails is reported by name with its reason (`references/protocols/source-preflight.md`).

## Workflow

1. **Use it yourself** before reading any notes. Walk the main task, then go back, then break it. Write down what surprised you.
2. **Pull the bar from the PRD:** the success metric and what would kill the idea. No PRD? Take it from the direction, or from the question the prototype was built to answer. If nothing is written down, propose it now, before reading reactions. A bar set afterward always gets met.
3. **Split the evidence** into three piles: what people did, what they said, what someone inferred. Quotes stay word for word, with who and when, or "date not given".
4. **Map the PRD:** each requirement is implemented, partial, or missing. Without one, map the direction's ranked content and say so.
5. **Write the findings** by the rules in `references/design/critique.md`: place, evidence, cost, change. "What happened" holds only what was seen or said. A motive nobody voiced goes under inference. Count people honestly, as in "3 of 5 opened the wrong menu". Never turn five people into a percentage.
6. **Look from three sides:** the person using it, the engineer who would build it, the designer who would own it. Keep a side only if it found something the others did not.
7. **Decide,** using the table below, and say what evidence would reverse it.
8. **Write the next round** as a refine block, five changes at most, in the format from `.claude/skills/generate-ai-prototype/references/tool-prompts.md`.

| Decision | When |
|---|---|
| **Ship it to spec** | People finish the main task without help, and no high-severity finding is open |
| **Iterate** | The idea holds, and a specific thing gets in the way. Name the thing and the round after which you stop |
| **Kill** | People do not want the outcome, the current way is quicker, or it misses the bar from step 2 |

**Match the critique to where it was built.** Judging the wrong layer wastes the round.

| Built in | Look hardest at | Not yet |
|---|---|---|
| v0 | How the component behaves, its states, phone width | Moving between pages |
| Lovable, Bolt | The whole flow, dead ends, whether data is still there after a reload | Exact styling |
| Artifacts | The idea and the order of the content | Fine detail |
| Figma | Real data, edge cases, the product's own components | Speed, how it is built |
| A sketch | Structure, missing screens and states | Anything visual |

**The other modes:**

- **`--plan`:** use `.claude/skills/prototype-feedback/references/test-script.md`. Test the task and never the design. Say who to ask and why them.
- **`--compare`:** use `.claude/skills/prototype-feedback/references/compare-versions.md`.
- **`--design`:** run `/design-audit --quick` and answer in chat, in its shape. If a direction file exists, add three lines under it: does it answer the question the direction names, do the values match its table (`measure.mjs --detail type,color,spacing` lists what the page really uses), and did any rejected default come back.

## Output Template

```markdown
# [Feature]: feedback, round [N]

**Decision:** [ship to spec / iterate, and stop after round N / kill], because [one sentence]
**Would reverse it:** [evidence]
**The bar:** [metric or question, where it came from, and whether it was set before or after the reactions]
**Based on:** [n people, who, when. n sessions watched, n messages read. What was not tested]

## What people did
| Step | What happened | Who, how many | Evidence |

## What people said, then what I infer
> "[exact words]" [name, date]
[Inference, marked as such, including what I saw using it myself]

## Findings
| # | Severity | Where | What happened | Evidence | What it costs | Change |

## PRD map
| Requirement | Status | Gap |

## Next round
[refine block, five changes at most]

## Left alone on purpose
[findings not being fixed, and why]
```

Save to `outputs/prototypes/[feature]-feedback-round-[N].md`, or `[feature]-comparison.md` for `--compare`. The prototype itself is edited in place.

## Output Quality Self-Check

- [ ] The decision is one word, with its reason and what would reverse it
- [ ] The bar was written down before the reactions were read
- [ ] Doing, saying, and inferring are kept apart, and quotes are exact
- [ ] Every PRD requirement is mapped
- [ ] Each finding has evidence, a cost, and a specific change
- [ ] Numbers are counts of real people
- [ ] Any swap, removal, or truncation is offered as layout options, not listed as a fix
- [ ] In round 2 or later, each earlier finding is marked fixed, still there, or accepted

## Formal Eval

After the write-up, run the self-check, then spawn a separate eval agent in a clean context window. Hand it the write-up, the PRD and reactions it cites, this skill's `evals.md`, and `config/house-style.md`. Loop until zero FAILs, then log the run in `evals.md`. `--design` runs the self-check only.

See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/prototype` -> when the next round needs building
- `/design-direction` -> when the concept failed, so another round of polish would be wasted
- `/design-audit` -> when the look needs a full scored report, or the UI has shipped
- `/prd-draft` -> when the decision is ship, and the spec has to record what was learned
- `/user-research-synthesis` -> when there are more than about five sessions to work through
- `/create-tickets` -> when must-fix items become engineering work

## When to Use

- People have clicked through a prototype and you have notes, a call, or messages
- Two or more versions exist and someone has to choose
- You are about to put a prototype in front of people

## When NOT to Use

- The UI has shipped or belongs to a competitor (`/design-audit`)
- It still needs building or rebuilding (`/prototype`)

## Common Mistakes

- **"Would you use this?"** People are polite. Ask what they did last time.
- **Explaining the screen** before they try it.
- **Fixing everything that was mentioned.** One person's preference is not a finding.
- **A fourth round on the same problem.** By then the concept is the problem.
