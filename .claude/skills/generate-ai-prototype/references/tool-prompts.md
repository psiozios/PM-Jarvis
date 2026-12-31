# Parts for v0, Lovable, and Bolt

**Start from the block in `.claude/skills/design-direction/references/handoff-formats.md`** (`--for-v0`, `--for-lovable`, `--for-bolt`). It covers the job, the ranked content, the values, the data, the states, and what to avoid. Then add the parts below that this tool and this screen need. Attach one screenshot of the product, or of the reference, and say which single thing to copy from it.

## Interactions

```text
What happens
- When they [action], [result]. If it fails: "[message]", and [what they can do].
- When they [action], [result].
- Pressing [button] twice does not [save, send, or order] twice.
```

## Several screens

```text
A flow with [N] screens.

Screen 1: [name]
- The person wants to: [one job]
- Shows, in order of importance: [ranked content]
- Collects: [fields, format rules, which are optional]
- Primary action: "[label]", goes to screen 2

Screen 2: [name]
- Carries over: [what was entered before, and where it shows]
- Primary action: "[label]". Back: "[label]", nothing is lost

Last screen: [review or confirmation]
- Shows everything entered, each part editable
- After "[label]": [what it says, and what the person can do next]

Everywhere: "Step 2 of 4", the browser's back button works, entered data survives going back, works at 390px.
```

## Only for Lovable: data and access

```text
Data
- [Entity]: [field, type, example]
- [How entities relate]

Who can do what
- [Role]: can see [ ], can change [ ]
- Rules: [for example, "people edit only their own items"]

Sign-in: [none, or the simplest that proves the point]
Pages: [name, address, what it is for]
Seed it with: [the sample rows, pasted in full]
```

## Only for v0

- Name components from shadcn/ui, and Tailwind classes where a value matters.
- Ask for TypeScript, and for one component or one page. Leave out sign-in, navigation, and data storage.

## Only for Bolt

- Say the framework. Put the sample data inline as JSON.
- Keep it to one page. Add the rest in refine rounds.

## Starting points by screen

| Screen | What the prompt has to settle |
|---|---|
| Dashboard | The one question it answers. One lead figure with its period and comparison, then the list that explains it. Not a row of equal cards |
| Form or wizard | Which fields are required, the format of each, when errors show, and what the review step lets people change |
| Settings | How the settings are grouped, which save at once, and how the page says so |
| First use | The one thing worth doing first, what can wait, and how to come back to it later |
| List with detail | What each row shows, the order, what happens to the list when a row opens, and what an empty search says |

## A look taken from a screenshot

```text
Match this product. From the attached image:
- Text: [font], body [n]px weight [n], titles [n]px weight [n]
- Colors: background [hex], text [hex], secondary text [hex], border [hex], action [hex]
- Controls: [height]px high, corners [n]px, [filled or outlined]
- Spacing: [n]px inside a group, [n]px between groups
Use these values. Do not add a color, a font, or a shadow that is not listed.
```

Read the values from the code where you can. A color picked from a compressed picture is a guess, so say so.

## Out of scope, always

End the prompt with what it must not build. Without it, these tools add a sidebar, a settings page, a profile menu, and a chart.

## The refine block

For something already built in the tool. Never send a fresh prompt for a change.

```text
Refine the existing prototype.

Keep: [what works]
Change: [from this, to that, with the value]
Add: [what, where, and how it behaves]
Remove: [what, and why]

Keep as is:
- Every component type, field, label, and action not listed above
- Full text everywhere, nothing truncated or hidden behind "show more"
- If something doesn't fit, show two or three layout options and wait
```

The last block carries the edit rule into the prompt. Include it in the first prompt too when the feature changes a screen that already ships.

## Reading what comes back

1. Compare it with the brief. What did it decide without you?
2. Blur the screenshot. After the main button, is the first-ranked item the loudest?
3. Open the empty and error states. Tools often describe them and never build them.
4. Send one refine block with at most five changes. After three rounds on the same problem, change the prompt from the top.
