<!-- DESIGN.md: one per product, in the root of its repo. Follows Google Labs' DESIGN.md format (Apache-2.0, still
     marked alpha): tokens first, then prose in this order. Three rules for filling it in:
     1. Copy values from the running code, with where each came from. Never write an accident down as a decision.
     2. Every sentence must change a choice someone would make. Delete the rest.
     3. If the tokens live in code, link the file and list only the roles. Two copies drift. -->

---
version: alpha
name: [Product]
description: [who uses it and for what, in one plain line]
colors:
  primary: "[hex]"
  on-primary: "[hex, 4.5:1 or better on primary]"
  surface: "[hex]"
  on-surface: "[hex]"
  on-surface-muted: "[hex, 4.5:1 on every surface it sits on]"
  border-control: "[hex, 3:1 on surface]"
  error: "[hex]"
typography:
  title: { fontFamily: [font], fontSize: 20px, fontWeight: 600, lineHeight: 1.3 }
  body: { fontFamily: [font], fontSize: 14px, fontWeight: 400, lineHeight: 1.43 }
  label: { fontFamily: [font], fontSize: 12px, fontWeight: 500, lineHeight: 1.33 }
rounded: { sm: 4px, md: 6px, lg: 8px }
spacing: { xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px }
motion:
  state-change: { duration: 150ms, timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }
components:
  button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.md}", height: 40px }
omitted: [what this file leaves out on purpose, such as dark mode]
---

## Overview
[Who uses it, for what job, how often. One product it should sit beside. What it must never feel like.]

## Colors
[The one color that means "you can act on this". What each status color means. What never gets color.]

## Typography
[Which level goes where. How numbers are set in tables.]

## Layout
[Page widths, spacing steps by use, breakpoints, what shrinks first, what never shrinks.]

## Elevation & Depth
[One technique: borders, tints, or shadows, and what is allowed to float.]

## Shapes
[Radius by element size.]

## Motion & Micro-interaction
[What moves, what never moves, what reduced motion does.]

## Voice & Content Strategy
[Case, the noun for each object, the verb for each action, the error formula, dates and numbers.]

## Components
[Link the real code. For each one: when to use it, when not to, and the states it must have.]

## Do's and Don'ts
[Ten lines at most, each one checkable.]

## Decisions
| Date | Decision | Why |
|---|---|---|
| [YYYY-MM-DD] | [a correction that came up twice becomes a row here] | |
