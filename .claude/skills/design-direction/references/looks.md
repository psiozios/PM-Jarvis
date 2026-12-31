# Starting Systems

For a product with no design system yet: a demo, a throwaway tool, a new project. Pick one, change the typeface or the accent for a reason, then write it down as that project's `DESIGN.md`. Never put one of these over a system that exists.

Every pair was computed with the WCAG formula on 2026-12-30: text and status colors pass 4.5:1 on background, panel, and hover, and `edge` passes 3:1 for control borders. `line` is for dividers only and does not pass, so never make it the only edge of an input. Change a value and you have to check it again.

## Colors

| Role | minimal | soft | brutalist | minimal, dark | soft, dark | brutalist, dark |
|---|---|---|---|---|---|---|
| Background | `#FEFDFC` | `#FFFDFB` | `#FDFDFD` | `#100F0D` | `#120F0C` | `#0F0F0F` |
| Panel | `#F7F6F2` | `#FAF5F1` | `#F6F6F6` | `#1A1815` | `#1C1714` | `#181818` |
| Hover | `#EFECE8` | `#F2EBE7` | `#EDEDED` | `#262420` | `#29231E` | `#242424` |
| Line, dividers | `#E2DFDA` | `#E6DED8` | `#DFDFDF` | `#32302C` | `#352F2A` | `#303030` |
| Edge, controls | `#838079` | `#887E77` | `#808080` | `#77746E` | `#7B736C` | `#747474` |
| Secondary text | `#6A6760` | `#6F655E` | `#676767` | `#ABA9A4` | `#AFA8A2` | `#A9A9A9` |
| Text | `#221F19` | `#251D17` | `#1F1F1F` | `#EEEDEA` | `#F0ECE9` | `#EDEDED` |
| Accent | `#1666AA` | `#07617C` | `#1F1F1F` | `#73B0EE` | `#76C4DD` | `#EDEDED` |
| Text on accent | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#100F0D` | `#120F0C` | `#0F0F0F` |

Status, shared. Light: done `#146D34`, needs attention `#875814`, failed `#B7191C`. Dark: `#67D283`, `#F0BA59`, `#F7857D`. The accent never doubles as a status, which is why none of them is green or red.

## The rest

| | minimal | soft | brutalist |
|---|---|---|---|
| **For** | Tools, docs, admin | Consumer, onboarding, first use | Dense data, monitoring, developer tools |
| **Typeface** | One quiet sans. The system font is a fine start | One sans with rounder shapes, sizes one step up | One tight sans, plus mono for code and ids only |
| **Sizes** | 12, 14, 16, 24 | 13, 16, 20, 32 | 12, 14, 20 |
| **Weights** | 400, 600 | 400, 600 | 400, 700 |
| **Corners** | 6px controls, 8px panels | 10px controls, 16px panels | 0 |
| **Depth** | 1px lines, shadow only on what floats | Tint, one soft shadow on what floats | 1px lines, no shadow at all |
| **Rows** | 40px | 52px | 32px |
| **Between groups** | 32px | 48px | 24px |
| **Motion** | 150ms on state changes | 200ms, one entrance on first run | None |
| **Goes wrong when** | Everything is gray, so nothing leads | Space replaces content and the job needs scrolling | Style gets in the way of reading |

Copy the numbers and the result is competent and anonymous. What makes a product look like itself comes from its content and its references.
