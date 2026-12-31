# AI Features

Read when a model answers, suggests, summarizes, or acts inside a screen. Everything in `config/design-standard.md` still applies. These are the extra failures. Most rules come from Nielsen Norman Group studies through 2026 [NN]. Other source keys are in `references/design/sources.md`. Every example is invented.

## Before you add one

- **Write the problem without the word AI.** Then try a better default, a filter, a prediction, or an automation first. Chat earns its place where an expert would help: dense policy, comparing options, several conditions at once.
- A narrow feature with its own controls beats an open prompt box. Let people pick, and make typing optional.
- AI never replaces or blocks something that works. Search still searches.
- Put it where the task happens, under a plain label.

## What the screen shows, from question to answer

The usual states still apply when the model is only one part of the page. The answer itself needs these on top.

| Moment | What it shows |
|---|---|
| **Nothing asked yet** | What it can do here, as two or three suggestions about the thing on screen |
| **Working** | What it is working on, in words, after about 1s. A Stop control |
| **Arriving** | Text comes in, and the scroll position holds at the top of the new answer |
| **Not sure** | "Not sure: two counts disagree", with what would settle it |
| **Nothing reliable** | "No reliable sources found", and what to try next |
| **Cut short** | What was kept, Retry, and the prompt still there to edit |
| **Answered** | The answer, the sources beside the claims, and the next actions |

## Asking

- Name it by the outcome: "Summarize thread". In a study of 107 people, nobody linked the bare sparkle icon to AI. [NN]
- Suggest prompts about the thing on screen: "Which orders are stuck today?", never "Ask me anything". Put them beside the input as buttons. One click runs or inserts them.
- Offer controls for scope, format, and length next to the box, grouped by purpose.
- State accepted files and size limits before the upload.
- **One short clarifying question at a time,** with options, a free-text choice, and Skip. Ask only for what changes the answer.
- Accept short, misspelled, and partial input.

## Answering

- Answer first, then detail. Paragraphs of two or three sentences, real lists, bold key words. No praise, no repeating the question.
- Structured results get a structured layout: items that can be opened, removed, saved, or edited one at a time.
- Follow-ups are buttons under the answer: copy, shorter, make a table, regenerate. Each one must give a different result.
- Let people edit part of the output without redoing the rest.
- When it cannot do something, say that first, in one sentence, with the next step.

## Trust

- **Put the source beside the claim,** by name, linked to the exact passage. A list at the bottom goes unread.
- **Say how sure it is in words, with one sentence why:** "Not sure: the two reports disagree." Say nothing when the answer is well supported. High, Medium, and Low suit a list people sort. Use a percentage only when it is calibrated.
- The disclaimer is plain, near the input, and names an action: "Can make mistakes. Check quantities before sending." Warn harder at the risky moment, not everywhere.
- Never show invented reasoning as proof. Cite inputs and limits.
- A summary shows how many items it covers, includes the negatives, and links to the originals. The source list stays.
- "Check this" opens the evidence. It does not ask the same model again.
- Every recommendation says why it was picked and how to see all the options.
- No human name, face, or feelings on a work assistant.

## Acting for the person

- Show exactly what will happen before it happens: which object, how many, sent to whom. Anything that spends money or reaches another person waits for a clear yes, and the button names the act.
- **Make what the AI changed obvious,** and let people undo each change by itself.
- A shortcut never submits a guess the person did not make.
- Show how many options exist, not only the three it picked, and keep the facts people compare on.
- Reuse the product's own lists and detail pages inside the assistant.
- Say what data it will read, ask with an active yes, and show only what this step needs.
- Hand off to a person at the first request.

## Measuring it

- Feedback uses named reasons: "Wrong facts", "Outdated policy", "Unclear". Thumbs alone teach nothing.
- Write a labeled set of good, bad, and rejected outputs before launch, and rerun it on every prompt or model change. `/ai-quality-debug` covers how.
