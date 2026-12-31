---
name: design-direction
description: Decides what a screen should be before anyone builds it - the question it answers, real references, 3 to 5 directions on one axis, a choice with reasons, exact values. Use before designing or redesigning a UI or flow, or to brief a designer or tool.
user-invocable: true
disable-model-invocation: false
---

Turns "make it better" into a direction someone can build and check: the question, the choice, and the values. Most screens go wrong here, because the first idea is also the most common one.

## Quick Start

**What to provide:** a feature name or PRD, who it is for, and any brand constraint you already know.

```
/design-direction <feature or screen>    brief, references, directions, one choice, exact values
/design-direction --flow <feature>       a flow inside a real repo, ending in an agent prompt
/design-direction --for-designer         also --for-v0, --for-lovable, --for-bolt, --for-prd
/design-direction --strict               tokens, measurements, and motion values for engineers
/design-direction --style <soft | minimal | brutalist>    a starting system, only if the product has none
```

**What you get:** one named direction, the ones it beat and why, every value it needs, and a version shaped for whoever builds it.

## Binding Rules

- **A reference counts only if it was opened today.** Link it. Never describe a product from memory as if you had looked.
- **The product's tokens win over a style.** `--style` is refused when the product has a system, and the reply says which file holds it (`references/protocols/register.md`, UI Authority).
- **A screen that already exists keeps its components.** The direction changes how they look, never what they are or what they show (`.claude/skills/prototype/SKILL.md`, Binding Rules).
- **Nothing that works before the choice.** Once a direction can be clicked, people defend it. Throwaway pictures are fine.
- **Say what is blocked.** A region that needs data the backend does not have is marked, not drawn as if it worked.

## Context Routing

| Source | Where | What to extract |
|--------|-------|-----------------|
| The product today | The front-end code at the paths in `context-library/design-system.md`, its `DESIGN.md`, or the live page | What already exists, which is often half the request |
| The request | `outputs/prds/`, `context-library/prds/`, the meeting or thread behind it | The real problem, and who raised it |
| People using it | `context-library/research/`, or a live source through `references/mcp-routing.md` | The words they use, where they get stuck |
| Brand, for marketing pages only | The connected brand system, with `context-library/business-info-template.md` as the fallback | Palette and type |
| Competitors | `context-library/research/competitive-*.md` | What everyone in the category already does |
| Earlier work | `outputs/prototypes/` | Directions already chosen or rejected |

All sources degrade to the local files when a tool is not connected. One that is connected but fails is reported by name with its reason (`references/protocols/source-preflight.md`).

## Workflow

Read `config/design-standard.md` first. With `--flow`, follow `.claude/skills/design-direction/references/codebase-flow.md` instead of the steps below.

1. **Find the question.** What is the person asking at this moment? Name the direction after it. An invented example: a delivery screen changes shape once its question moves from "where is my parcel?" to "do I have to be home for it?", and the direction becomes "the hour first, the map second".
2. **Fill the brief** in `templates/ui-brief-template.md` from sources. Ask the user only what no source answers, one question at a time.
3. **Look.** Open 2 to 4 real products that answer the same question well. Write down the one move worth taking from each, with its value. Shipped screens beat galleries of concepts.
4. **Write the obvious version.** Two lines on what any model would draw for this request. It is the baseline. It can win, but only with a reason.
5. **Draw 3 to 5 directions** that differ on one named axis: who decides, when it appears, how much is automatic, or how people interact. Same content and same data in each. Show pictures: a still page in the product's own tokens that gets thrown away, or ASCII. If two differ only in looks, they are one direction.
6. **Choose one.** One line each on why the others lost. When a pattern is contested, argue both sides in writing and name the factor that decides it. If the layout inside the winner is still open, sketch it with `/napkin-sketch` now, before the values.
7. **Fix the values.** Every size, weight, gap, color, and duration, from the product's tokens. A value the product lacks is a proposal, marked as one.
8. **Write the states.** Real strings for empty, loading, partial, and error, plus the worst-case data.
9. **Shape it for the reader** with `.claude/skills/design-direction/references/handoff-formats.md`.

### Three dials

A shared vocabulary for talking about a look. Set each one with a reason tied to who uses the screen.

| Dial | Low | Medium | High |
|---|---|---|---|
| **Variance** | The pattern people already know. Default for tools | One unusual move, spent on the information and not the frame | A new structure. Test it with people first |
| **Motion** | State changes only, up to 200ms | Things grow from where they came, under 300ms | One staged moment. Marketing pages only |
| **Density** | One idea a screen, rows 48px and up | Rows about 40px, 16px padding | Rows about 32px, for people who live in it all day |

Older files use decimals: up to 0.3 is low, up to 0.6 is medium, above that is high.

## Output Template

Copy `.claude/skills/design-direction/references/direction-template.md`: the question, the brief, the obvious version, what you looked at, the directions, the screen specified, states, values, floor, and the decisions left for the user.

Save to `outputs/prototypes/<feature>-design-direction.md`.

## Output Quality Self-Check

- [ ] The question is one a person would really ask, and the name follows from it
- [ ] Every reference has a link and one move with a value
- [ ] The directions differ on one stated axis, and each one that lost has a reason
- [ ] Every value has a source, and proposals are marked
- [ ] All states have real strings
- [ ] Nothing contradicts the product's tokens or a ruling the user has made
- [ ] An existing screen keeps its components and its information
- [ ] Contrast, targets, and reduced motion meet the floor

## Formal Eval

After the direction is written, run the self-check, then spawn a separate eval agent in a clean context window. Hand it the direction, the sources it cites, this skill's `evals.md`, `config/house-style.md`, and `config/design-standard.md`. Loop until zero FAILs, then log the run in `evals.md`.

See `references/protocols/skill-evals.md`.

## Cross-Skill Links

- `/design-audit` -> when the screen exists and nobody has said what is wrong with it yet
- `/napkin-sketch` -> when directions need drawing before anyone opens an editor
- `/prototype` -> when one direction won and people should click it
- `/generate-ai-prototype --with-taste` -> when the direction goes into a v0, Lovable, or Bolt prompt
- `/prototype-feedback` -> when several directions were built and need comparing
- `/ui-upgrade` -> when the winning direction goes into a real product
- `/prd-draft` -> when no problem has been written down yet

## When to Use

- A new screen, or one whose concept is contested
- An audit said the idea is wrong and polishing will not fix it
- A designer, a tool, or a PRD needs a brief

## When NOT to Use

- The screen works and needs fixing (`/ui-upgrade`), or someone wants a verdict (`/design-audit`)
- The direction is settled and needs building (`/prototype`)

## Common Mistakes

- **Mood words.** "Calm and modern" fits every product and decides nothing.
- **One layout in three colors,** presented as three directions.
- **The average.** Four references blended into something that looks like none of them.
- **The unusual frame.** People notice it once, then work around it.
- **Skipping the product.** Writing the direction before finding out what already exists.
