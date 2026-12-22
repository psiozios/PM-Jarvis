# Templates: /decision-log

Read at step 1, when mapping the log's live fields and opening the run file. The rules for filling these are in `.claude/skills/decision-log/SKILL.md`.

## The row

Map each line to the live field that does the same job, whatever it is called there.

```
Decision        <one sentence, worded as what was decided, or the question if Open>
Status          <Open / Decided / Superseded>
Decider         <name>
Decided on      <date the ruling was made>
Source          <deep link, one per source>
Why             <the reason the source gives>
Follow-up       <who owes what next>
Revisit if      <the condition that would reopen it>
Conflicts with  <link to the row it contradicts>
Re-review       <why it is back, with a link; cleared once the user ticks Reviewed?>
Reviewed?       <the user's tick>
```

The row's body holds the Record, one dated block per replacement:

```
Record
<YYYY-MM-DD> <field>: was "<replaced text>", replaced on <source link>
```

## The run file

`outputs/state/decision-log-run-<YYYY-MM-DD>.md`

```markdown
# Decision Log Run: <DATE> (opened <STAMP>, since <POINTER>)

**Swept:** <sources that answered>  **Unavailable:** <source, reason; "none">

## Conversations read
- <DM or group>: decided <what>; promised <who, what, by when>; [link](<deep link>)
- Personal: <N>

## Planned writes
| # | Row | Change | `Reviewed?` | Source | Status: planned / confirmed / failed |

## Hand-off to the action sweep
- <promise or follow-up>, owed by <name>, [source](<deep link>)

## Settled rows checked
<last row reached; N not reached>
```
