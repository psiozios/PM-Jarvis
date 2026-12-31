---
name: generate-ai-prototype
description: Writes a copy-paste-ready prompt for v0, Lovable, or Bolt that builds your feature, loaded with the PRD requirements, exact values, and data those tools need to get it right. Produces the prompt only and builds nothing itself - use prototype when you want it built in-session.
user-invocable: true
disable-model-invocation: false
---

Writes one prompt that an outside tool can build from without seeing this workspace. These tools fill every gap with the most common choice, so a good prompt leaves fewer gaps: it ranks the content, gives values, supplies the data, and names what to leave out.

## Quick Start

**What to provide:** a feature name, a PRD, or a description, and the tool if you already know it.

```
/generate-ai-prototype <feature>                 recommends the tool, then writes the prompt
/generate-ai-prototype v0 | lovable | bolt <feature>
/generate-ai-prototype --with-taste <feature>    loads the saved design direction (automatic when one exists)
/generate-ai-prototype --refine <feature>        a follow-up prompt for something already built
```

**What you get:** a prompt to paste, what it should produce, and what to check when it comes back.

## Binding Rules

- **The prompt stands alone.** No local file paths, no "see the PRD". The tool cannot read this workspace.
- **Values, not adjectives.** "Clean and modern" returns the average of everything. A size, a weight, a color, and a gap do not.
- **Sample data is invented,** and shaped like the real thing: the longest name, the largest number, one row, two hundred rows. Never paste customer data into an outside tool.
- **Nothing left to fill in.** No "[insert X]" in the prompt the user receives.
- **A screen that already ships keeps its components.** The prompt carries the "Keep as is" block (`.claude/skills/prototype/SKILL.md`, Binding Rules), because the tool can't read the rule itself.

## Context Routing

| Source | Where | What to extract |
|--------|-------|-----------------|
| Source PRD | the named PRD, `outputs/prds/`, `context-library/prds/` | Requirements, non-goals, the states the prototype has to cover |
| Shipping UI | the front-end code at the paths in `context-library/design-system.md` | Tokens, type, components, icons the product ships. The prompt names them, and anything new is labeled proposed (`references/protocols/register.md`, UI Authority) |
| Design direction | `outputs/prototypes/*-design-direction.md` | The question, the ranked content, the values, what it rejects. The brand guide governs marketing, never product UI |
| User research | `context-library/research/` | Who this is for and what they are trying to do |
| Prior prototypes | `outputs/prototypes/` | What was already tried, so the prompt does not repeat it |

For live tool data, route through `references/mcp-routing.md` when the task wants data no local file holds. All sources degrade to the local files when a tool is not connected. One that is connected but fails is reported by name with its reason (`references/protocols/source-preflight.md`).

## Workflow

1. **Gather** the sources above. Ask only for what is missing: which flows must work, and whether this changes a screen that already ships.
2. **Fill the brief** in `templates/ui-brief-template.md`, unless a design direction already carries one. No direction and the look is open? Offer `/design-direction` first.
3. **Pick the tool** and say why.

   | Tool | Best for | Limits |
   |---|---|---|
   | **v0** | A polished component or page in React, with shadcn/ui and Tailwind | Front end only in most uses |
   | **Lovable** | Several pages with data and sign-in | Works in its own stack |
   | **Bolt** | A quick, simple build you will throw away or change a lot | Keep it to one page |

4. **Write the prompt.** Start from the tool block in `.claude/skills/design-direction/references/handoff-formats.md`, then add the parts this tool and this screen need from `.claude/skills/generate-ai-prototype/references/tool-prompts.md`. One prompt covers the whole flow, however many screens it has. In v0 and Bolt, write one per page.
5. **Check it as the tool would.** Read only the prompt. Every choice you would have to make yourself is a gap: fill it, or name it as open.
6. **Deliver** the output below.
7. **When the result comes back,** review it with "Reading what comes back" in the same reference, then send one refine block.

## Output Template

````markdown
# [Feature]: prompt for [v0 / Lovable / Bolt]

**Attach:** [one screenshot, and the single thing to copy from it]

## Paste this

```text
[the full prompt]
```

## What should come back
[screens, states, and the one interaction to try first]

## Requirements
- [x] [covered, and where in the prompt]
- [ ] [not covered, and why]

## If it needs changes
[the refine block, with this feature's names filled in]
````

Save to `outputs/prototypes/[feature]-[v0, lovable, or bolt]-prompt.md`, revised in place each round.

## Output Quality Self-Check

- [ ] No placeholder, no local path, and no adjective standing in for a value
- [ ] The job, the one primary action, and the ranked content open the prompt
- [ ] The core flow is complete, going back included
- [ ] Empty, loading, partial, error, and success each have their real words
- [ ] Sample data is realistic, invented, and includes the awkward cases
- [ ] Colors, type, and components come from the product, or are labeled proposed
- [ ] It says what not to build
- [ ] A prompt that changes an existing screen carries the "Keep as is" block

## Formal Eval

After the prompt is written, run the self-check, then spawn a separate eval agent in a clean context window. Hand it the prompt, the PRD or brief, this skill's `evals.md`, and `config/house-style.md`. Loop until zero FAILs, then log the run in `evals.md`.

See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/prd-draft` -> before generating, when there is no spec to load into the prompt
- `/design-direction` -> before generating, when nobody has decided what the screen should be
- `/napkin-sketch` -> before generating, when layout has not been settled
- `/prototype` -> when you want it built in-session rather than handed to an external tool
- `/prototype-feedback` -> after the external tool builds it, to review the result
- `/create-tickets` -> when the approved prototype becomes engineering work

## When to Use

- The prototype has to live at a link other people can open
- It needs real data, sign-in, or several pages that work together

## When NOT to Use

- One screen or a short flow to look at today (`/prototype artifacts`)
- The code belongs in your own repo (`/code-first-draft`)

## Common Mistakes

- **Every feature in the first prompt.** The core flow first, the rest in refine rounds.
- **One prompt per screen.** Separate prompts give you separate products.
- **Only the good day.** Tools describe an error state and never build it unless the words are there.
- **Prompting around the prompt.** After three rounds on the same problem, rewrite it from the top.
