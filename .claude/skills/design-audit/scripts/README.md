# Measuring a Page

Needs Node 22 or newer and Chrome or Chromium. No packages, no sign-in, nothing sent anywhere. Built and tested on macOS. Elsewhere, set `CHROME_PATH` if Chrome is not found.

| Question | Tool | Touches the page? |
|---|---|---|
| Does it look right? | `measure.mjs` | Reads only. It clicks nothing unless you pass `--do` |
| Does it still work? | `flows.mjs` | **Presses real keys and buttons.** Local or test pages with invented data only |
| What does the code get wrong? | `scan-code.mjs` | Reads source files, opens no page |

What each file does:

| File | What it does |
|---|---|
| `ui-metrics.js` | Counts and measures against `config/design-standard.md`: contrast, targets, type, spacing, color, names, overflow (cut text, a field that shows part of its value, text out of its box, text printed over text, table columns out of view), tables (numbers, headers, columns that nearly touch), broken values, generated-look tells |
| `inventory.js` | Lists every piece of text, control, field, and tooltip, so a redesign can prove nothing went missing |
| `focus-walk.js` | Focuses every control in order and reports missing focus rings, covered controls, and invisible ones. It moves focus, so local or test pages only |
| `measure.mjs` | Opens a page in a throwaway Chrome at several widths, runs the three above, saves pictures |
| `flows.mjs` | Replays tasks with real key presses and clicks, and checks what happened and where the focus went |
| `scan-code.mjs` | Lists the patterns generated code gets wrong, each with its file, line, and replacement |
| `chrome.mjs` | Starts and stops the throwaway Chrome for the others |
| `fixture.html` | A page with planted defects, for the self-test |

## A local page or a file: use the runner

```bash
node .claude/skills/design-audit/scripts/measure.mjs http://localhost:3000/ --out /tmp/shots --name before --squint --focus
```

- Waits up to 2 seconds for entrance animations, since a dialog caught halfway has a false color. If text further down waits for the scroll to appear, it scrolls to the end and back first, and counts that text under MOTION.
- Prints everything at 1440px, then only the lines that differ at 768, 390, and 320px.
- Saves `before-1440.png` and so on, a picture blurred by 10px to judge what is loudest, a gray one, `before.json`, and what it printed as `before.txt`. With `--quiet` it prints only where the files are, so you can judge the pictures before you see a number.
- **States:** `--fake "/api/things=never"` answers in place of the server: `never` (still loading), `refused`, `offline`, `slow` (3 seconds late), a status number, or the JSON to send back, such as `"/api/things=[]"`. It matches any address that contains the text. A `$` at the end means the address stops there, so the list and not one item: `"/api/things$=[]"`. `"POST /api/things=refused"` covers one method. It cannot reach data the server puts into the page itself.
- `--do "document.querySelector('[data-new]').click()"` runs first, so you can open a dialog. `--ready "document.querySelector('table')"` waits for content.
- `--root main` measures one region, which leaves out a prototype's own controls.
- **Detail:** `--detail contrast,targets` prints a section in full. Sections: type, contrast, unsure, targets, names, forms, color, values, actions, spacing, alignment, loudest, motion, overflow, tells, headings, tables, broken.
- **Before and after:** `measure.mjs --diff /tmp/shots/before.json /tmp/shots/after.json` shows every score that moved, and lists what is gone and what is new. Explain each line under GONE. Renamed text shows up in both lists. MAIN LIST says how many rows of the longest list fit the first view, which is what bigger targets and extra lines cost.
- **NOT SHOWN AT THIS WIDTH** names what the phone view drops. Moving it into a menu is fine. Losing it is a finding.
- `--zoom` adds the first width at 200% zoom. `--dark`, `--reduced`, and `--full` cover dark mode, reduced motion, and full-page pictures. `--print` shows the page as it prints.

## Does it still work: replay the tasks

Write the flows before you redesign, run them on the old version, then after every pass.

```bash
node .claude/skills/design-audit/scripts/flows.mjs my-flows.mjs --out /tmp/shots
```

The top of the file shows the format. Each step is a key press, a click, or a check, such as `"is the focus back on the button :: at().name === 'Sort'"`. Steps find controls by the name a person reads. When a label changes, change the name in the flow, never the step.

Worth a flow each: the main task by keyboard alone, every dialog opened and escaped, every message, and every Try again that fails and then works (`fake /api/things=refused`, look, `fake off`, press it). `--only sort` runs part of the list. Every flow starts with empty cookies and storage, but a server keeps what a flow saved, so start it again before you repeat the list. A flow with `reduced: true` runs with reduced motion.

If a check fails after a redesign, find out whether the page broke or the check looked for something that moved. Then fix the right one.

## What the code gets wrong

```bash
node .claude/skills/design-audit/scripts/scan-code.mjs src
node .claude/skills/design-audit/scripts/scan-code.mjs --diff old/src src
```

A hit is a place to look. Some are right as they are. `--only motion,keyboard,words` narrows it.

## A page behind a sign-in: use the browser tool

The runner's browser is signed in to nothing. Open the page in whatever browser tool is connected, set the width, and evaluate the full text of `ui-metrics.js` once. After that, `__ui.get('contrast')` returns any section, and `__ui.run()` measures again. The file is long, so paste it once per page. Never paste anyone else's script into a signed-in page.

## A screenshot only

Nothing here applies. Score what you can see, and mark contrast, targets, motion, and keyboard "not scored".

## Reading the output

- **exact** lines are findings when they fail. **heuristic** lines are where to look.
- `MARKS` feed five of the ten checks: `spacing` goes to Layout, `type` to Type, the lower of `color` and `contrast` to Color, `targets` to Controls, `motion` to Motion. The other five need eyes.
- `MARKS` are ceilings. Take the lowest across the widths. Your eyes can lower it, never raise it.
- "Not measurable" text sits over an image or another layer, or passes on part of a gradient only. Check it by eye. It is not a pass.
- A clean run is not a clean design. No script can tell whether the screen answers the question.

After changing a script, run `--selftest` on `measure.mjs`, `flows.mjs`, and `scan-code.mjs`.
