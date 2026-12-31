# ASCII Kit

One symbol per meaning, so a reader can tell the primary action from everything else.

## Symbols

| Meaning | Draw it as |
|---|---|
| Primary action, one per view | `[[ Ship order ]]` |
| Secondary action | `[ Export ]` |
| Text link or quiet action | `View history` with `>` after it |
| Text field, filled | `[ Order 4821                ]` |
| Text field, empty | `[ ______________________ ]` with its label above |
| Select | `[ This week       v ]` |
| Checkbox, off and on | `[ ]` and `[x]` |
| Radio, off and on | `( )` and `(o)` |
| Switch | `( on )` and `( off )` |
| Tabs, first one selected | `Open 12 \| Packed \| Sent` with `=====` under the selected one |
| Menu for the rest | `More v` |
| Loading shape | `░░░░░░░░` |
| Selected row | `*` at the left edge |
| Row that opens in place, closed and open | `[+]` and `[-]` at the right edge |
| Rank in the margin | `<- 1`, `<- 2` |
| Note in the margin | `<- opens the detail below` |

Frames: `┌ ┐ └ ┘ ├ ┤ ┬ ┴ ┼ ─ │`. Use one frame for the window and one level inside it. Separate groups with an empty line before you reach for another box. No emoji: they are two columns wide and break the frame.

## Worked example: what to pack next

Invented, and here to show the notation. Never start from this layout, even for a list of work: it is one answer to one question.

Job: whoever runs the packing desk picks the next order, so nothing misses its truck.
Ranked: 1. the next order and what it needs, 2. what is missing, 3. the rest by truck, 4. what has left.

```
┌────────────────────────────────────────────────────────────────────┐
│ Pack next                                          12 orders today │
├────────────────────────────────────────────────────────────────────┤
│ Order 4821                                  truck leaves in 18 min │  <- 1
│ 240 units in 18 boxes, 312 kg                                      │
│ Dock 14, north gate, through the second loading hall on the left   │
│                                                                    │
│ 6 units are not on the shelf. The next delivery is at 14:00.       │  <- 2
│                                                                    │
│ [[ Pack without them ]]   [ Hold the order ]   More v              │
├────────────────────────────────────────────────────────────────────┤
│ Then                                                               │  <- 3
│ Order 4822      36 units     4 boxes    42 min                 [+] │
│ Order 4830   1,200 units    96 boxes    2 h 10 min             [+] │
│ Order 4790       8 units     1 box      no truck yet           [+] │
│ 8 more, all on time >                                              │
├────────────────────────────────────────────────────────────────────┤
│ Left today: 31 orders >                                            │  <- 4
└────────────────────────────────────────────────────────────────────┘
```

Why it works: the next order owns the largest area, the problem sits right above the decision it affects, the rest is sorted by what leaves first, and one action is primary.

## Its states

```
Empty                                   Loading
┌──────────────────────────────────┐    ┌──────────────────────────────────┐
│ Everything is packed             │    │ Pack next                        │
│ The last truck left at 14:20     │    │ ░░░░░░░░░░░░        ░░░░░░░░     │
│                                  │    │ ░░░░░░░░░░░░░░░░░░               │
│ See what left today >            │    │ ░░░░░░░░░░                       │
└──────────────────────────────────┘    └──────────────────────────────────┘

Partly failed                           Error
┌──────────────────────────────────┐    ┌──────────────────────────────────┐
│ 12 orders today                  │    │ The list did not load            │
│ The shelf check failed for 3 of  │    │ Nothing was packed or held.      │
│ them. You can still pack those.  │    │                                  │
│                                  │    │                                  │
│ [ Check again ]                  │    │ [[ Load the list again ]]        │
└──────────────────────────────────┘    └──────────────────────────────────┘
```

## The same screen at 390px

```
┌────────────────────────────────┐
│ Pack next             12 today │
├────────────────────────────────┤
│ Order 4821              18 min │
│ 240 units, 18 boxes, 312 kg    │
│ Dock 14, north gate, through   │
│ the second loading hall on the │
│ left                           │
│ 6 units are not on the shelf   │
│ until 14:00.                   │
│ [[ Pack without them ]]        │
│ [ Hold the order ]    More v   │
├────────────────────────────────┤
│ Then                           │
│ Order 4822   42 min        [+] │
│ Order 4830   2 h 10 min    [+] │
│ Order 4790   no truck yet  [+] │
│ 8 more, all on time >          │
├────────────────────────────────┤
│ Left today: 31 orders >        │
└────────────────────────────────┘
```

Nothing went into a menu. The long dock line wraps and is never cut. The rows below lose their units and boxes, because the truck is what decides the order, and `[+]` still opens both.
