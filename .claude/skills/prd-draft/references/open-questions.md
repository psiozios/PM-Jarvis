# Open Questions That Carry Weight

Bulk reference for `/prd-draft` and `/prd-lite`, and the one home for this method. Read before writing or revising the Open questions section of either, at every stage. `templates/prd-template.md` carries the table shape.

A question with only an owner beside it gives the assistant nothing to chase and gives the reader no sign of what the answer changes. Four facts and one sort fix that.

## The question pass

Run it when the PRD opens, and again whenever new material arrives (a spec, a contract draft, a vendor's documentation). Read the material and list every question it leaves unanswered. List first, sort after.

## Four facts per question

1. **Answer from.** One named person. A team, a channel, or a company does not count.
2. **By.** A date.
3. **Assumed until then.** The assumption work proceeds on while the question is open.
4. **Depends on it.** The piece of work whose shape changes with the answer.

Where the user cannot supply a fact, write "not named yet" or "no date yet" in the cell. Never invent a person or a date to fill it. Raise each missing fact with the user as a finding.

## The sort

One test: if the answer comes back bad, is work thrown away?

- **Yes:** that piece of work waits for the answer, and only that piece. The rest goes ahead.
- **No:** the work goes ahead on the stated assumption.

This is check 5 of `references/protocols/commitment-gate.md` (shape-changing or resolvable in flight), applied from the day the PRD opens instead of at the commitment. When two people disagree on the sort, the work waits.

## After the pass

- **Address each assumption to its named person.** Draft the message as a statement they can correct ("we are assuming [assumption], tell us if that is wrong"), and leave the sending to the user.
- **When an answer arrives,** write it into the row with its source and date, then move whatever it changes into the body of the PRD.
