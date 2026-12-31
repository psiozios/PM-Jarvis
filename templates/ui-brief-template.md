# UI brief: [screen]

<!-- Draft this from sources before asking the user anything. Ask only what no source answers.
     Half a page is enough. A field you cannot fill is a finding: write "unknown" and who would know.
     Writing one before any design work is an idea from Aakash Gupta's Crash Course in Design for PMs
     (news.aakashg.com/p/design-sense), put here in our own words and with fields added. -->

**Screen:** [name, product, new or existing, route]
**Mode:** [Operate / Read / Persuade, from `config/design-standard.md`]
**Person:** [who arrives, from where, how often, how expert, on what device]
**The one job:** [when ___, they want to ___, so that ___. One sentence, no "and"]
**Done looks like:** [what is true when they leave]

## Content, ranked

1. [the answer or object the screen exists for]
2. [next]
3. [continue to n. Anything you cannot rank against the others probably goes]

**Primary action:** [verb plus object, exactly one]
**Secondary actions:** [three at most, the rest in a named menu]

## States

| Region | Ideal | Empty | Loading | Partial | Error |
|---|---|---|---|---|---|
| [list] | [25 rows] | [what it says, what button] | [skeleton of the same shape] | [one row, one section failed] | [what failed, way out] |

**Worst-case data:** [longest name, largest number, 0, 1, and 1,000 rows]

## Must not change

<!-- Existing screens only. List it from the code or the live page, not from memory. -->
[facts shown, links, actions, handlers, routes, test ids, component types]

## Rules in force

- **System:** [tokens file, component library, `DESIGN.md`]
- **Rulings for this product:** [corrections the user already made, from `DESIGN.md`, the project's `CLAUDE.md`, or memory]
- **Widths that matter:** [320, 390, 768, 1440, or fewer with a reason]
- **Avoid:** [the obvious default for this kind of screen, named out loud]

## References

<!-- Two to four, opened today. Follow one direction whole. Never average them. -->

| Reference | Where I saw it | Take this one thing |
|---|---|---|
| [product, screen] | [link or file] | [the move, with its value] |

## Directions

<!-- For anything new or contested. Skip it for a fix. -->
**Axis:** [who decides / when it appears / how much is automatic / how people interact]

| Direction | Right when | Costs | Verdict |
|---|---|---|---|
| [A] | | | [keep, or dropped because ___] |

## Decisions

[every choice the brief did not make, one line each: what, why, and what would change your mind]
