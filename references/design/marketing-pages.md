# Marketing Pages

A landing page, a launch page, a pricing page: anything that explains a product to someone new. The connected brand system decides voice, type, color, and pictures (`references/protocols/register.md`). This file covers what it leaves open. Tags in brackets are source keys, listed in `references/design/sources.md`. No tag means the rule is this repo's own. Every example is invented.

## The first view

- **Say what it is, who it's for, and what to do next,** in words a stranger understands. The first 10 seconds decide whether people stay. The first screen gets 57% of the viewing time, the first two get 74%. [NN]
- **Two tests for a headline.** Put a rival's name on it: does it still fit? Turn it into its opposite: would anyone ever say that? If it fits, or nobody would, it says nothing yet. [NN]
- **Let the next section show at the bottom edge.** A full-screen opening looks like the whole page. In one test, six of eight people didn't realize it scrolled. [NN]
- **Show the product, the place, or the people.** Pictures that carry information get studied, decorative ones get skipped. [NN] So no glow, abstract shape, or stock photo. No picture yet? Show the product's own facts there, and ask for one.
- Logo top left, linked to the home page. No pop-up on arrival. [NN]
- The accent color goes on the main button, never also on the menu.

## The one action

- **One filled button, named for what happens next:** "Book a tour". "Get started" draws in people who only wanted to learn more, and drops them in a form. [NN]
- The same action keeps the same words everywhere on the page. One copy is filled in any view: the one in the header is outlined, and among plans only the recommended one is filled.
- Beside it, a plain link for people who aren't ready: "See how it works".
- Say what pressing it commits them to, "No card needed", and only if it's true.

## Prices

- **Show them.** Price is what business buyers look for first, too. If it depends, give an example or a range. [NN]
- On a pricing page the figures are larger than the title. The first one people see is one they can start at, never a rate that comes only with the largest plan.
- Say what is billed and when, with the monthly and the yearly figure side by side.
- **Comparing plans:** plans in columns, features in rows, five plans at most, the same wording in every column. Plan names stay in view while the table scrolls. A phone shows two plans at a time, or switches between them with tabs. [NN] The table starts with the price, and a plan's button names it: "Choose Standard".
- Yes and no are words, or a mark with a name a screen reader can say. WCAG 1.1.1

## Proof

- **Never invent a customer, quote, logo, number, or award.** A claim nobody can back stays out until the owner answers a question about it.
- A real name, a real number, and a link to the source beat an adjective. Contact details and prices are easy to find: people trust sites that say things up front. [NN]
- A quote sits beside the claim it supports.
- **Slides never turn by themselves.** People take them for ads, and each one is seen only part of the time. [NN] Anything that moves for more than 5 seconds needs a stop button. WCAG 2.2.2

## Words

- **Cut, break up, calm down.** In a 1997 test the same site scored 58% higher with about half the words, 47% higher when it could be scanned, 27% higher without the sales language, and 124% higher with all three. [NN]
- No small label above each heading, no tagline on each card. Delete those first, then see whether the layout still needs help. [E]
- Under "Questions", the ones customers really ask. Whatever stops someone from buying (price, terms, canceling) stands on the page itself, never only inside a closed row. [NN]

## Motion

- One entrance on the opening, once, or none. [E] The headline, tagline, and logo are there at once: text that arrived on scroll slowed people down. [NN]
- **Nothing waits for the scroll to appear.** A fast scroller, a printer, and a full-page picture all get an empty page. `measure.mjs` counts it as text hidden until scrolled. [E]
- No count-ups, no parallax. The page scrolls at the person's own speed: most people in a usability test were at least mildly lost when it didn't. [NN]

## On a phone

- Keep the links people need most in view. Behind a menu button, content was over 20% harder to find. [NN]
- Text stays 16px or more, the main button is as wide as the column, and the first view still says what the product is.
