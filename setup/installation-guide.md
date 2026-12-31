# Installation Guide

Get your PM Jarvis up and running in 15 minutes.

## What You'll Install

1. **Claude Code** - Your AI coding assistant in the terminal
2. **Cursor** - AI-powered code editor (optional but recommended)
3. **This Repository** - Your PM Jarvis files

---

## Step 1: Install Claude Code

### Prerequisites
- MacOS, Linux, or Windows with WSL
- Terminal access
- Stable internet connection
- Optional, for the scripts that measure a page: Node 22 or newer, and Chrome
- One of: **Claude Pro** ($20/mo), **Claude Max** ($100-200/mo), or an Anthropic API key (get one at console.anthropic.com)

### Installation

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

### Verify Installation
```bash
claude --version
```

You should see version information printed.

### Set Your API Key
```bash
export ANTHROPIC_API_KEY='your-api-key-here'
```

**Make it permanent** by adding to your shell config:

```bash
# For bash
echo 'export ANTHROPIC_API_KEY="your-api-key-here"' >> ~/.bashrc
source ~/.bashrc

# For zsh
echo 'export ANTHROPIC_API_KEY="your-api-key-here"' >> ~/.zshrc
source ~/.zshrc
```

---

## Step 2: Download PM Jarvis

1. Download the zip file from your purchase
2. Extract to a folder called `pm-jarvis`
3. Open terminal and navigate to that folder:
```bash
cd ~/Downloads/pm-jarvis
```

---

## Step 3: Install Cursor (Optional)

Cursor is a fork of VS Code with AI built in. Great for editing markdown files and code.

### Download
Visit: https://cursor.sh

### Why Cursor?
- Built-in AI chat (Cmd+K for inline edits, Cmd+L for chat)
- Great markdown preview
- Git integration
- File tree navigation
- Works with Claude Code out of the box

### Alternative
You can use any text editor you prefer:
- VS Code
- Sublime Text
- Even TextEdit/Notepad works

---

## Step 4: First Test Run

Let's verify everything works:

### Test 1: Claude Code Basics
```bash
cd pm-jarvis
claude "Read CLAUDE.md and explain what this system does"
```

You should see Claude read the master context file and explain the PM Jarvis.

### Test 2: Use a Slash Command
```bash
claude "Use /meeting-notes to process this transcript: 'Had a meeting with Sarah about the new dashboard. She wants faster load times and better mobile support. Action items: research competitors, prototype in Figma, schedule follow-up.'"
```

Claude should format this into structured meeting notes with action items.

### Test 3: Create a File
```bash
claude "Create a one-pager for a feature that adds voice notes to our task manager"
```

Claude should generate a one-pager document.

---

## Step 5: Install the Memory Hook

The memory system uses a Claude Code hook to inject your memory index into every conversation. This gives Claude cross-session context without loading full memory files each turn.

```bash
cp config/settings-template.json .claude/settings.json
```

This wires up a `UserPromptSubmit` hook that reads `memory/MEMORY.md` and injects it as context. See `hooks/README.md` for details on how tiered injection works.

If you already have a `.claude/settings.json` with other settings, merge the `hooks` section from `config/settings-template.json` into your existing file manually.

---

## Step 6: Configure Your Workspace

Fill out these files to personalize the system for your company and preferences:

| File | Purpose |
|------|---------|
| `config/house-style.md` | Writing voice rules (word choice, punctuation, tone) |
| `config/persona.md` | Interaction style (directness, challenge level, verbosity) |
| `{{OPERATING_PRINCIPLES_DOC}}` | Replace this token across the repo with the path or link of your operating-principles doc (MVP scope, launch and done definitions, product goals). Leave it if you have none; skills skip it |
| `{{VERBAL_ONLY_TOPICS}}` | Replace with the topics whose figures are never written anywhere, memory included (`references/protocols/freshness-provenance.md` rule 8). Leave it if you have none |
| `{{DIGEST_CHANNEL}}` | Replace with the team channel `/team-digest` drafts for. Leave it until you use that skill |
| `{{PROJECT_PLAN_DB}}` | Replace with your project plan store, the one with project and milestone rows and a Signals field. `/project-signals` appends to that field only. Its project pages also hold the risk table; without one, risks stay in the PRD. Leave it if you have none; the daily routine skips the step |
| `{{DECISION_LOG_DB}}` | Replace with your decision log. `/decision-log` keeps it current. Leave it if you have none; the daily routine skips the step |
| `{{SPRINT_BOARD}}` | Replace with your sprint board. `/sprint-sync` runs the weekly changeover on it, and `/backlog-groom` can keep it in score order if you turn that on. Leave it if you have none |
| `{{IDEA_BOARD}}` | Replace with your feature-idea board. `/voice-of-customer` checks it before proposing a vote or a new idea. Leave it if you have none; asks stay in the report |
| `context-library/design-system.md` | Where your front-end code keeps its tokens, type, components, and icons, so product mockups match the shipping UI |
| `config/write-surfaces.md` | Which of your own stores take a draft written in place, and which stay propose-first |
| `context-library/business-info-template.md` | Your product, market, and company details |
| `context-library/stakeholder-template.md` | Key people, their priorities, communication preferences |
| `context-library/writing-style-*.md` | Audience-specific writing conventions |

---

## Step 7: Customize Your Setup

### How Claude Code Uses Your Context
Claude Code automatically reads `CLAUDE.md` when you launch it in the PM Jarvis directory. No need to tell it manually. Just start Claude Code in the project folder and it will understand the full system.

### Create a Shortcut (Optional)
Add this to your `.bashrc` or `.zshrc`:

```bash
alias pm="cd ~/path/to/pm-jarvis && claude"
```

Now you can just type `pm` to start a PM session!

---

## Common Issues

### Installation timeout or network errors
- **Issue:** Connection timeout when downloading Claude Code
- **Fix:** Ensure you have a stable internet connection and retry
- **Check:** Your firewall/VPN isn't blocking access to Google Cloud Storage
- If problems persist, try from a different network

### "claude: command not found"
- Restart your terminal
- Check installation with: `which claude`
- If using npm install, make sure your npm global bin directory is in your PATH
- Re-run the installation command

### "API key not set"
- Run: `echo $ANTHROPIC_API_KEY`
- If empty, set it: `export ANTHROPIC_API_KEY='your-key'`
- Add to shell config for persistence

### Claude doesn't read files
- Check you're in the pm-jarvis directory: `pwd`
- Try absolute paths: `claude "Read /full/path/to/CLAUDE.md"`

### Rate limits
- Anthropic API has rate limits
- Wait a minute and try again
- Consider upgrading your API tier at console.anthropic.com

---

## File Structure Reminder

```
pm-jarvis/
├── CLAUDE.md                 ← Master context (read this first!)
├── .claude/skills/           ← slash command skills (one directory each; the frontmatter
│                                `description` in every SKILL.md is the current list)
├── routines/                 ← scheduled wrappers around skills (see setup/routine-setup.md)
├── setup/                    ← You are here
├── context-library/          ← Fill these out for your situation
├── sub-agents/               ← Different reviewer perspectives
├── templates/                ← Document templates
├── outputs/                  ← Active work outputs
└── advanced/                 ← Power user features
```

---

## Next Steps

1. ✅ You've installed everything
2. 📝 Next: Set up your environment keys → `environment-keys.md`
3. ✅ Then: Run through the first session checklist → `first-session-checklist.md`
4. 🔁 Once a skill earns its keep on demand, automate it → `routine-setup.md`

---

## Need Help?

**Documentation Issues:** Check the README.md in the root folder

**Claude Code Issues:** Visit docs.anthropic.com/claude/docs/claude-code

**Feature Requests:** This is your system—customize it! Add your own slash commands, sub-agents, and workflows.

---

**Time Investment:** 15 minutes  
**Skill Level:** No coding required  
**Support:** Community-maintained, modify as needed
