# Handoff Formats

One direction, shaped for its reader. Read the section you need.

## --for-designer

The full direction file, with the values marked as a starting point. Open with the question, the ranking of the content, and the states. End with one or two real questions the designer should decide. Say what is fixed (legal text, data that does not exist, a date) and what is open. Never send a list of pixel changes without the problem they solve.

## --for-v0, --for-lovable, --for-bolt

The tool cannot see these files, so the block has to stand alone. Attach one reference image and say which single thing to copy from it.

```text
Build [screen] for [person], who opens it [how often] to [one job].

The one primary action: [verb plus object]. It is the only filled button.

Show, in this order of importance:
1. [the answer]: [size]px, weight [n], [hex]
2. [next]
3. [next]

Values
- Type: [font]. Sizes [list]. Weights [list]. Nothing under 12px.
- Spacing: multiples of 4 only. [n]px inside a group, [2n]px or more between groups.
- Color: background [hex], text [hex], secondary text [hex], border [hex], accent [hex] on the action and the selected item only.
- Corners [n]px. Rows [n]px high. Controls 40px high.
- Motion: [none, or the one moment and its duration].

Data: use exactly this. [paste real-shaped sample data, including the longest name and the largest number]

States, all built: empty says "[string]" with [button]. Loading is a skeleton of the same shape. Error says "[string]" with [way out]. One item. Two hundred items.

From the attached image copy only [the one move].

Leave out: [the obvious defaults for this kind of screen, named].

Before you finish: blur a screenshot and confirm [item 1] is the loudest thing after the main button. Check it at 390px wide. List every choice you made that this prompt did not cover.
```

Tool notes: v0 works in Tailwind and shadcn/ui, so name components from there. Lovable takes several screens in one prompt. For Bolt, keep it shorter and put the data inline.

## --for-prd

```markdown
## Design direction

**The question this screen answers:** [one sentence]
**Direction:** [name], chosen over [the runner-up] because [reason]
**Primary action:** [verb plus object]
**Content, ranked:** 1. [ ] 2. [ ] 3. [ ]
**States to build:** [list, with the strings for empty and error]
**Fixed:** [brand, legal, platform, data limits]
**Rejected:** [direction, one line why]
```

## --strict

For engineers. Values only, no mood. Every row is checkable.

```markdown
## Tokens
[Only new or changed ones. Everything else: link the product's token file.]

## Measurements
| Region | Width | Padding | Gap | Row height | Text style | Color token |

## Breakpoints
| Width | What changes | What shrinks first | What never shrinks |

## Motion
| Element | Trigger | Property | From, to | Duration | Curve | Reduced motion |

## Keyboard and focus
| Key | Where | What happens | Where focus lands |

## Acceptance
- [ ] `measure.mjs` reports zero failing contrast pairs, targets, and unnamed controls at 1440, 390, and 320px
- [ ] Every state in the brief can be opened, with the strings given
- [ ] No fact, link, action, or route from the old screen is missing
```

Curves and durations come from `references/design/motion.md`. No animation library unless the product already ships one.
