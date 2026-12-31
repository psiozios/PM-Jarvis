# Record Before, Verify After

The runs behind the report. The three tools are in `.claude/skills/design-audit/scripts/`, with their guide. Read this at steps 2 and 7 of `/ui-upgrade`.

## Before: what to record

- **Measure.** `measure.mjs --out <dir> --name before --squint --focus` on each screen, and on each state with `--fake "/api/things=refused"`. Keep the JSON.
- **Tasks.** `flows.mjs`: write the main tasks as key presses and clicks, and run them on the old version first. The fake server has to answer slowly, about 400ms. An instant one hides a button that drops the keyboard's place while it waits.
- **Code.** `scan-code.mjs <src>`: what the code gets wrong before anyone looks.
- **What a picture cannot show.** List from the code: handlers, routes, shortcuts, test ids, analytics events, and every `catch` that only logs. Each of those is a failure the page hides.

## After: what to run

1. **What went missing.** `measure.mjs --diff before.json after.json`, for the empty and failed states too: that is where things disappear. No number, date, or address may be gone. Explain every other line under GONE. Fewer rows of the main list in the first view (MAIN LIST) is a cost: fix it, or name what it bought.
2. **The pictures, opened.** The marks only set a ceiling. A label that sits off its line, two parts of a header that collide at one width, and a focus ring that vanishes on a red field all pass the script.
3. **The tasks.** `flows.mjs`, with normal and with reduced motion.
4. **The states.** Every line of `references/design/state-checklist.md`, forced, and every Try again both ways: it fails again, and it works.
5. **Everything that opens.** Every panel, pop-up, menu, and search box, open, at both widths: what is cut, covered, or out of view, before and after, and whether the page still fits the screen. No measure of a page at rest sees any of that. On a test copy, press one of every kind of control.
6. **The project's own checks.** Type check, build, and tests, by its own script names. Read the script first: a type check pointed at the wrong folder passes without reading one source file.
7. **Today's data.** Rebuild in the test page what the live page shows, late items and odd labels included. Tidy examples hide what real data breaks.
8. **The hard cases.** Worst-case data, 320px, 200% zoom, one pixel past each breakpoint and container query, and `--print` for anything people print.
9. **The features themselves.** Click through each one you touched. Visual fixes break behavior more often than people expect.

## Writing it up

- **Take each "was" and "now" from a saved run, the code, or a picture.** If none of them shows it, run the old version again. A column written from memory claims fixes for things the old version already did.
- **Test data is test data.** Never quote a count from the fixtures as if it were real use.
- **Read a live number live.** A count taken from a saved copy goes stale, and a question built on it asks the user about work that is already done. Read it on the running page, and press nothing there.
- **Pair pictures that show the same thing.** Name the item to click, never "the first one".
- **Never report from the code alone.** The page may already say it.
