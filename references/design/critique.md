# Critique

How to look at a screen and say something true about it. Read when reviewing, when briefing a reviewer, or when talking to a designer. The scoring table is in `config/design-standard.md`. Tags in brackets are source keys, listed in `references/design/sources.md`. Every example is invented.

## Look before you score

1. **Five seconds.** Open the screenshot. Name what the eye lands on first, second, and third. What is the screen for, and what do you do next? If the first thing seen is not what people came for, Focus is the first finding. [CS]
2. **Blur it** by 5, 10, and 20px, or shrink it to a quarter (`measure.mjs --squint` saves it at 10px, and in gray). Leave out a fixed sidebar or header, and the one filled button: a solid block always wins a blur. The loudest shape of the rest must be the top-ranked item. On a screen people come to read, outline a button that still pulls the eye first. Two equal shapes mean nothing wins. A gap you cannot see is not separating anything. [EK]
3. **Grayscale.** Anything whose meaning disappears was carried by color alone. [RUI]
4. **Replace every text with its style name** ("14 regular gray"). More than about five styles, or two that differ by one step, is a finding. [EK]
5. **Point at any element at random.** If you cannot say why it has that size, place, and color, it is a leftover default. [HOB]

## Walk the task

At each step of the main task, ask four questions. One "no" is a finding. [NN]

1. Will the person be trying to do this?
2. Will they see that the control is there?
3. Will they connect that control with what they want?
4. Afterward, will they see that it worked?

Then check what they can create, read, change, and delete, and whether each state in the brief exists on screen.

**Nielsen's ten, for coverage:** visible status, real-world words, a way out, consistency, error prevention, recognition over recall, speed for experts, less on screen, help with errors, help when stuck. A broken heuristic means look closer. It is not proof of a problem. [NN]

## Look behind the picture

A picture shows one state on one day. These need the running page, on local or test data. [NN]

1. Click everything that looks clickable, and use every control in both directions.
2. Force each request slow, empty, and refused. A failure never says "Saved", and a change shown early is taken back.
3. Type fast, or filter twice. The older answer never replaces the newer one.
4. Search for something that does not exist. Load 10,000 rows.
5. After every press, ask where the keyboard focus is.
6. Check that the state in the code (`aria-expanded`, `aria-selected`) follows the state on screen.
7. Check every count and every claim in the words against the data.
8. Stand one pixel past each breakpoint.

**Before you call something a defect, read its history:** `git log -p -- <file>`. A label, a line, or a number that someone took out is a decision.

## Write a finding

| Part | Example |
|---|---|
| **Where** | Orders list, row actions |
| **What you see** | Three filled buttons in the first view, all the same size |
| **What it costs** | Nobody can tell which one moves the order forward |
| **Change** | Keep "Ship order" filled. Outline the other two |
| **Evidence** | Measured, seen, tested, or opinion |

- No measurement, quote, or screenshot means it is an opinion. Label it, or cut it.
- **Try to disprove it before you write it.** It breaks a stated rule or the brief, the value really reaches this screen, and there is one clear fix. Two out of three is not a finding. [IB]
- Say how sure you are, apart from how bad it is: measured, seen, or needs a person. [AL]
- **One cause is one finding.** A bad gray used in 40 places is one line, fixed at the token. [K]
- **Try fixes in this order:** delete it, use what the platform gives, reuse a component, correct a value, add something new. [K]
- Never claim a business outcome you did not measure. Never say "users will" when you mean "I think". [MOB]
- Say what works, so it survives the next version. [NN]
- "This is in good shape" is a valid result. [UA]
- **Coverage:** each check ends as pass, fail, does not apply, or not tested. "Not tested" is never a pass. [AL]
- **Reviewing a change?** Read the removed lines too, and mark each finding introduced, regression, or already there. [K]

**Severity by what it does to the person,** never by how easy it is to fix:

| | Meaning |
|---|---|
| **High** | Blocks the task, loses work or money, misleads, or breaks the floor |
| **Medium** | Slows most people down, or causes mistakes they can recover from |
| **Low** | Polish. Consistency, rhythm, small copy |

## The reviewer is not the maker

Use a separate agent with a clean context for the final look. Give it the screenshots, the brief, and the standard. Leave out your reasoning and your score. It must refuse to judge without a rendered screen, and answer with a verdict and three reasons. A reviewer who has read your argument reviews the argument, and agrees with it. [P87] The agent that built a screen gives it a higher score than a clean reader does, so its own number never counts as the score. Then check each finding yourself before you repeat it.

**Budget:** one look, one batch of fixes, one confirming look. [HAL] A third look is the last. Then ship, or go back to the brief. If a fix does not work the first time, change the approach. In one study of 662 pages, a second try at the same fix solved 2% more. [RPR]

## Error message score

Rate each line 1 to 4 and average. 3.3 or more is good, under 2.5 needs rewriting. [NN]

Next to its cause. Easy to notice without color. As loud as the problem is serious. Not shown too early. Plain words. Says exactly what is wrong. Says how to fix it. Does not blame. Keeps what was typed. Offers the likely fix.

## Comparing versions

Rate every step of the best path: 1 easy, 2 takes effort, 3 some people would fail or leave. Add them up. One 3 marks the whole task. Compare the same task between versions, never two different tasks. Three raters who did not design it score alone first. [NN]

For several prototypes of the same screen, use the comparison in `/prototype-feedback`.

## Words that land with a designer

Say what the screen is for before anyone comments. Show how far you got, and ask what they would do differently. Ask questions first, and turn each opinion into a goal: "I would make this blue" becomes "people miss the main action". [NN]

| Instead of | Say |
|---|---|
| "Make it pop" | "Three things compete with the main action. Which two can go quiet?" |
| "It feels busy" | "Five things have the same weight. The total should win" |
| "More whitespace" | "The gap inside the group is as big as the gap between groups" |
| "I don't like the color" | "Blue means clickable here, and three labels are blue" |
| "It looks off" | "The title starts 4px left of the table" |
| "Can we make it nicer?" | "What happens with zero rows, or a 40-character name?" |

Hand over what you know that they don't: the rules the screen must obey, the longest real value, what engineering said no to. The parts that carry the brand stay theirs to decide.
