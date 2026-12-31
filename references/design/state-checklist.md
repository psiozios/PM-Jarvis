# State Checklist

Every state a screen can be in, by kind of screen. Read the part you are building. How each state looks and reads is in `references/design/states-forms-copy.md`. This is the repo's own synthesis, starting from Hurff's five states of a screen (scotthurff.com) and the public guidance of Carbon, Cloudscape, GOV.UK, PatternFly, and NN/g. Every example is invented.

**How to use it:** mark each line *shown*, *missing*, *cannot happen*, or *not reached*. Force it in the browser, never argue it from the code. For every request, force five answers: slow, refused, an empty list, nothing at all, and the wrong shape. `measure.mjs --fake "/api/things=refused"`, in the `/design-audit` scripts, does that on any page without touching the server (`=slow`, `=[]`, `=""`, `={}`).

## Any screen

| State | Must show |
|---|---|
| First load | The page frame at once. A skeleton only where data goes |
| Refresh | The old data stays, with its age: "Updated 14:32 UTC" |
| Partial | What arrived, what is missing, how to get the rest |
| Failed | What failed, what is safe, Try again if trying can help |
| Counts, badges, and status marks, before the data or after a failure | No number and no color. Never 0, never the look that means "none" |
| No permission | The name of the thing, and who can grant access |
| Offline or stale | The last known data with its age, and what still works |
| Session expired | Sign in again, land in the same place, input kept |
| Two fast requests | The older answer never replaces the newer one |

## List or table

| State | Must show |
|---|---|
| Never used | What will live here, and one button to start if the product can make one |
| All done | A good result, with no pushy button |
| No match | The words and filters in force, one click to clear them |
| Failed | Said in the body with Try again. Never the text for an empty list |
| One row | Still looks intended. "1 order", never "1 orders" |
| Very many | Count, range, a way to page |
| Hover, focus, selected | Three different looks |
| Some, page, all selected | The count, the actions, and whether other pages are in it |
| Bulk action running | "120 of 312", page still usable |
| Bulk action part failed | How many worked, which failed and why, retry only those |
| Row removed | It leaves, Undo appears, and it returns if the server refuses. Focus goes to the next row |
| Row changed by someone else | The new value is marked. Nothing jumps under the pointer |
| Side panel, nothing chosen | "Choose an order to see its details" |

## Form

| State | Must show |
|---|---|
| Untouched | Labels, hints, which fields are optional, honest defaults |
| Wrong | Text at the field with the fix. Input kept |
| Fixed | The error goes as soon as it is right |
| Several wrong | Focus on the first one. A summary if any is off screen |
| A field that depends on another | Appears below its trigger. Nothing above it moves |
| Sending | The button is busy and keeps the focus. A second press does nothing |
| Refused by the server | A message above the button. All input kept |
| Connection lost while sending | Whether it was sent, and how to check |
| Saved | Confirmation where the person acted, and what happens next |
| Leaving with changes | "Leave" or "Keep editing" |
| Draft restored | Says so, with its date and a way to discard it |
| Locked | Normal contrast, and who or what holds the lock |

## Record page

| State | Must show |
|---|---|
| Not found or deleted | Which of the two, and the way back to the list with its filters. No "Try again": it cannot help |
| No value | "Not provided", never an empty gap |
| Changed by someone else | Who and when, then a choice of version |
| Status in motion | Since when, what comes next, who must act |
| History | Who, what, when with the time zone, old value to new |

## Dashboard

| State | Must show |
|---|---|
| Panels load alone | A fast one never waits for a slow one |
| One panel failed | Message and Try again inside that panel |
| No data yet | What it will show, and from when. No chart of zeros |
| A true zero | "0", unlike "no data" and unlike "not loaded" |
| Unfinished period | "So far" beside this month's figure |
| A limit crossed | A word and an icon, linked to the records behind it |
| All fine | One calm line. No row of "0 errors" |

## Long job

| State | Must show |
|---|---|
| Accepted | The job's name, and "You can leave this page" |
| Running | "120 of 312", the current step, time left once it is reliable |
| Waiting for a person | Who has to do what, told to them where they are |
| Slower than usual | Says so. No invented movement |
| Stopped | What was changed, what was not, and whether it can go on from there |
| Part failed | Counts, reasons, retry only those |
| Finished while away | A message with the result and a link |
| Started twice | The second start is prevented, or named as a repeat |

## AI answer

These add to the states in `references/design/ai-features.md`.

| State | Must show |
|---|---|
| Plan ready | Three to seven short steps, each one editable, one button to start |
| Sample ready | A few results beside the old values, then "Run for all 1,240" |
| Waiting for approval | What, on what, how to undo. No answer means no action |
| Several things done, some failed | What worked, what did not, retry only those |
| A source is out of reach | Which one, and what the answer rests on without it |
| Asked again | The new version beside the old one, which still opens |
| Edited by a person | The AI mark goes. The AI version is one step back |
| Limit reached | Which limit, when it resets, what still works |
| AI down | The manual way works |
