# A Flow Inside a Real Codebase

Use this with `--flow`, when the flow or interaction belongs in an existing repo and the end goal is an implementation prompt for a coding agent. The repo has usually settled the visual language already, so the work is the journey and not the palette.

Run it as a loop with the user, never in one shot.

1. **Ground before designing.** Read the real repo first: the components, hooks, data model, migrations, routes, and any sync logic. Find the source behind the request too, and who raised it. Then reframe the ask against what exists. Part of what is requested is often already built, and the real gap is narrower than the ask. Say that before proposing anything.
2. **Lock the journey before the pixels.** Present the flow as concrete steps, plus the 3 to 4 decisions that change the data model or the scope, each with a recommendation. Get those calls first.
3. **Mock the states in the product's own tokens.** Render the real states (first use, resting, empty, editing, failed) with the repo's styles, fonts, and components, so the user decides on what people will see. For an internal tool, light and faithful to the code beats polished and ungrounded.
4. **Argue both sides of the contested interaction.** When a pattern is open (dialog or inline, popover or drawer, blocking or deferred), make both cases. Say which side wins on each point, name the one factor that decides it, and say so when your own earlier framing was wrong.
5. **Walk the whole flow once more before writing.** Cover reopening, editing, empty states, and how sub-flows combine. Does anything stack? Where does the person land after saving? Check structural facts in the code: is that surface a page or a dialog, and which route holds the list?
6. **Write the implementation prompt.** Name real paths, tables, routes, and the repo's own conventions, and point the agent at its `CLAUDE.md`. Include:
   - acceptance criteria and a build order
   - an explicit out-of-scope list
   - what must not change: facts shown, actions, routes
   - the riskiest single change, often one in the backend that the request never mentions
   - how to check it: the measuring script, the states to open, the widths

   Save it to `outputs/prototypes/`.

A design tool that cannot read the repo is the right choice only for open visual exploration, or when the deliverable is an artifact to share. Think, argue, and specify here, then push the settled design out.
