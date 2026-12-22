# Risk Section Protocol

**Principle: ONE FORMAT, ONE LIVE TABLE PER PROJECT, AND AN ACCEPTED RISK IS STILL A ROW.**

Governs how a risk is written down, whichever skill or template records it. Read it before adding, rating, accepting, or closing a risk. The PRD template, `/prd-lite`, `/pre-mortem`, `/launch-checklist`, and `/decision-log` all use this one format.

## 1. The table

```markdown
Impact key: High = [what High means here] · Medium = [...] · Low = [...]

| Risk | Rating (impact x likelihood) | Status | If it happens | Revisit if |
|------|------------------------------|--------|---------------|------------|
| [Cause], so [consequence] for [whom] | [High / Medium / Low] x [High / Medium / Low] | [open / mitigating / accepted / closed] | Notice: [signal]. Do: [action], [who] | [event or date; required when accepted] |
```

- **Risk** names the cause first, then the consequence and who bears it. "Vendor delay" is a topic. "[Vendor] ships the API late, so [customer segment] can't import on launch day" is a risk. Two causes make two rows.
- **Rating** is impact first, then likelihood. The impact key sits above every table, because High means nothing until someone has said what it costs. A row is high-impact when its impact is High, whatever its likelihood.
- **Status** is one of four words:
  - `open`: nobody is reducing it yet, and nobody has agreed to live with it.
  - `mitigating`: a named person is reducing it. Give the name and the date.
  - `accepted`: someone with the authority to live with it has said so. Link the decision log entry.
  - `closed`: the cause is gone, or the window for it has passed. Give the date.
- **If it happens** says how we notice, then what we do and who does it. With no plan, write `Fallback missing`. A blank cell reads as covered.
- **Revisit if** is the event or date that reopens the question. It is required on an accepted row and optional on the rest.

Where there are no risks yet, write "None identified" and what was checked.

## 2. Where each piece lives

| Piece | Home |
|-------|------|
| The live table | The project page: the project's page in `{{PROJECT_PLAN_DB}}`, or the PRD (section 4) where the project has no page there. Where both exist, the PRD links to the project page and carries no second copy |
| Who accepted a risk, when, and why | The decision log (`/decision-log`), or a `/decision-doc` where no log is set up |
| The work that reduces a risk | The launch checklist, as plain task lines. The risk, its rating, and its status never appear there |

Where a pre-mortem or a PRD Lite records a risk before the project page exists, its rows use the same five columns and move onto the page unchanged.

Rows go to a shared page as a proposal the user approves (`config/write-surfaces.md`).

## 3. The rules

- **An accepted risk gets a row**, wherever it was accepted, a call or a chat thread included. The run that records the acceptance in the decision log also proposes the row, so neither exists without the other.
- **A run never accepts a risk itself.** `accepted` needs a named person's statement and its source. Until then the row stays `open` or `mitigating`.
- **Rows are never deleted.** A risk that went away is `closed` and stays in the table.
- **A met Revisit-if condition reopens the risk.** Its row goes back to `open` until someone decides again. The log entry follows `/decision-log`'s own re-review rule.
- **No launch with an `open` high-impact row.** It has to be mitigating, accepted, or closed first. `/launch-checklist` checks this for the go/no-go.
