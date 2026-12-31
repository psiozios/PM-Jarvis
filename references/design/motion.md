# Motion

Values behind the Motion check in `config/design-standard.md`. Most of them come from Emil Kowalski's [skills](https://github.com/emilkowalski/skills) (MIT), restated here in short form. This file is enough for most work. The last section says when to install his set. Tags in brackets are source keys, listed in `references/design/sources.md`. No tag means the rule is this repo's own.

## Should it move at all

Ask how often one person sees it, before any curve. [E]

| Seen | Motion |
|---|---|
| 100+ times a day, a command palette, or anything with a shortcut key | None |
| Tens of times a day | Color or opacity, 150ms or less. A menu used this often opens at once and fades out |
| Now and then: dialog, drawer, toast | The standard recipes below |
| Once or rarely | A little delight is allowed |

- **Name the purpose or delete it:** feedback, where something came from, a state change, softening a jump, explaining. "Looks nice" is not one. [E]
- **Never move data someone is reading.** No number count-ups on load, no charts that redraw on every visit, no rows that slide in. [E]
- **Never on page load** in a product. Render the first state still, animate later changes. [E] [DD]
- No scroll reveals, no endless pulse or shimmer on things that stay on screen. [E]
- When a panel moves in, nothing inside it animates on its own. [E]
- Tab switches, sidebar navigation, row hover, and command menus are instant. [E]
- **Judge it at the 50th use of the day.** Then fix in this order: delete, reduce, easing, origin, interruption, performance, polish. [E]
- Five to seven moving things in a whole app is plenty. [E]

## Values

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);        /* entering, leaving, pressing */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);    /* moving something already on screen */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);     /* drawers and sheets */
```

Define them in the same change that uses them. An undefined variable cancels the whole transition without an error. Hover and color changes use `ease`, progress uses `linear`, nothing uses `ease-in`. Never invent a curve. [E]

| Element | Time | Recipe |
|---|---|---|
| Press | 150ms | `scale(0.97)`, 0.98 on rows and wide buttons, never on disabled controls |
| Tooltip | 125 to 200ms | Waits 100 to 200ms, neighbors open at once. Hover cards and hover menus wait 300ms |
| Menu, select, popover, used now and then | 150 to 250ms | From `scale(0.95)` and opacity 0, growing from its trigger |
| Dialog | 250ms in, 200ms out | From `scale(0.96)`, centered, backdrop fades with it |
| Side panel, desktop | 300ms | `--ease-drawer`, slides from its own edge |
| Sheet, phone | 500ms | The same curve, follows the finger |
| Toast | 300ms, 200 if frequent | Rises from its edge |
| Accordion | 200ms | Measured height and opacity |
| Everything else | 200ms, never past 300 | An overlay leaves about 20% faster than it enters. Only hover may fade out slower |

**Bounce is zero** in work tools, admin, and dashboards. Springs are for things a finger drags. [E]

A product that already has its own press and its own timing keeps them. Two motion styles are worse than one imperfect one. [K]

## Rules that catch most defects

- Animate `transform` and `opacity` only. Exceptions: `clip-path`, a measured accordion height, blur under 20px. [E]
- Never `transition: all`, and never a transition with no property named. [E]
- Never enter from `scale(0)`. [E]
- **Anything people can toggle twice in a second uses transitions, not keyframes,** so it can turn around midway. [E]
- State changes on the click. The animation shows it and never decides it. Never block input while something moves. [E]
- A closing overlay stops catching clicks at once. A closed one that stays mounted gets `visibility: hidden`, so it leaves the tab order. [E]
- Hover styles sit inside `@media (hover: hover) and (pointer: fine)`. [E]
- Stagger 30 to 80ms, under 300ms in total, never in menus or daily lists. [E]
- Every motion also leaves a still cue: a color, an icon, a word. [K]

## What generated code gets wrong, most common first

`node .claude/skills/design-audit/scripts/scan-code.mjs <folder> --only motion` finds most of these.

1. Nothing happens on press
2. `transition: all`
3. Motion on things people use all day
4. Over 300ms, or `ease-in`
5. A popover that grows from its center and not from its trigger
6. Entering from `scale(0)`
7. Keyframes, or `mode="wait"`, on something people can reverse
8. Hover styles that stick on touch screens
9. No `:focus-visible`, and no reduced-motion version
10. A border or bold text on hover that shifts the layout

## Reduced motion

Ship it in the same change. Under `prefers-reduced-motion: reduce`, movement and scaling stop, color and opacity stay at about 200ms, staggers collapse, loops pause. Spinners and progress keep running. Check that the override wins: a weaker selector loses without a warning. [E] [K]

## Review motion

Slow the page to 10% in the browser's Animations panel, then check:

1. Open and close it as fast as you can click. It has to stop where the last click left it.
2. Press Escape halfway. Focus returns to the trigger.
3. Click the page behind while it closes. The click lands.
4. Open it near a screen corner. It still grows from its trigger.
5. Turn on reduced motion. Nothing travels, everything still makes sense.

Verdict is Block or Approve, with a before and after for each finding. [E]

## When to install Emil's own skills

This file covers a tool or a dashboard. Install his set when you write motion code by hand, build a component library, or work on drag, swipe, or native phone screens. His repo explains how, and carries skills for animating components, reviewing motion, stress-testing a component, gestures, layout shift, and several named libraries. Where his files and `config/design-standard.md` differ, the standard wins. The known case: he allows cutting off secondary text such as roles and descriptions, and the Binding Rules in `.claude/skills/prototype/SKILL.md` do not.
