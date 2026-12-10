---
title: "Obsidian Skills: Which of the 7 Your Agent Actually Needs"
description: "Obsidian skills teach Claude Code, Codex or Cursor to write real Obsidian notes. See what each of the 7 does, which ones need extra tools, and where to start."
slug: obsidian-skills
date: 2026-12-07
tags: ["Obsidian", "Agent Skills", "Claude Code"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Obsidian Skills: Which of the 7 Your Agent Actually Needs

Your agent can write Markdown all day and still fumble an Obsidian note the moment it needs a wikilink or a callout. Obsidian skills are the official fix: a pack that teaches your agent the house rules.

The pack lives at [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills). It holds 7 skills, folders of instructions your agent loads for one task: writing Obsidian Markdown, building Bases and Canvas files, driving the Obsidian CLI, among other jobs. They follow the [Agent Skills specification](https://agentskills.io/specification), so they work with any agent that supports skills, Claude Code and Cursor included. You don't need all 7 on day one. The docs don't rank them, so here's an editorial pick: start with `obsidian-markdown` and add the others when you need them.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the obsidianmd/obsidian-skills repo (its README and each SKILL.md), the Obsidian Help page [Connectors](https://help.obsidian.md/connectors) and the community plugin page for Claude Code Skills, as they stood on December 7, 2026.

## What are Obsidian skills, exactly?

They're instructions for your agent, published by Obsidian for its own formats and tools, each one in its own [SKILL.md file](/blog/what-is-skill-md). Obsidian's help center calls them Connectors.

The pack's [plugin README](https://github.com/obsidianmd/obsidian-skills/blob/main/plugins/obsidian/README.md) says it contains skills only, with no MCP server, hooks, or background processes.

## Which of the 7 do you actually need?

You can start with one. To choose the rest, sort the skills by what each one needs to run.

**Nothing but your files.** The Connectors page says the Markdown, Bases and Canvas skills only describe file formats, so they work in any agent that can read and write files in your vault.

- `obsidian-markdown` covers Obsidian Flavored Markdown: wikilinks, embeds, callouts and properties. It tells the agent to use `[[wikilinks]]` for notes inside the vault, because Obsidian tracks renames automatically.
- `obsidian-bases` creates and edits Obsidian Bases, the `.base` files with views, filters, formulas and summaries.
- `json-canvas` creates and edits `.canvas` files for visual canvases, mind maps and flowcharts.

The editorial pick again: `obsidian-markdown` for everyone, and the other two if you use Bases or Canvas.

**The desktop app, running.** `obsidian-cli` uses the `obsidian` command to read, create, search and manage notes, tasks and properties in a running Obsidian. It needs the desktop app running with Obsidian CLI turned on, plus an agent that can run commands on your computer. Mind the name. The skill tells the agent not to install the unrelated npm package `obsidian-cli`, because the real command ships with the Obsidian installer.

**A separate tool.** Defuddle, Knap and Obsidian Headless aren't bundled with the skills. When one is missing, the skill asks before installing it from npm.

- `defuddle` extracts clean Markdown from web pages. It strips navigation and ads, which saves tokens.
- `knap` renders Markdown from templates and JSON or CSV data, in batches if you like. It needs Node.js 20 or later.
- `obsidian-headless` syncs and publishes vaults from the command line, without the desktop app. It's in open beta and needs Node.js 22 or later. Sync and Publish each need an active subscription.

## Want the whole pack or just one skill?

Both work. The plugin routes below give you the whole pack. For just one skill, copy its folder or hand its URL to the Skillpack CLI.

In Claude Code, the whole pack takes two lines in your terminal:

```bash
claude plugin marketplace add obsidianmd/obsidian-skills
claude plugin install obsidian@obsidian-skills
```

The first line adds the repo as a marketplace, and the second installs the `obsidian` plugin from it. New word? Here's what a Claude [skills marketplace](/blog/claude-skills-marketplace) is.

Other agents have their own door:

- **Cursor.** Install Obsidian from the Cursor Marketplace. The guide to [skills in Cursor](/blog/how-to-use-skills-in-cursor) covers the basics.
- **ChatGPT and Codex.** Add Obsidian from the ChatGPT plugin directory. The README says the plugin works in both.
- **Kiro.** Run `kiro-cli powers install obsidian`. Kiro ships it as a power, and [Kiro skills vs powers](/blog/kiro-skills-vs-powers) explains the difference.
- **GitHub Copilot, OpenCode and other agents.** Run `npx skills add https://github.com/obsidianmd/obsidian-skills`, which asks which agents to install into. Or copy the folders in `plugins/obsidian/skills/` into your agent's skills folder, such as `~/.copilot/skills/`, the by-hand way to [add skills to Copilot](/blog/github-copilot-skills).

Just want `obsidian-markdown`? Copy its folder from `plugins/obsidian/skills/`. Or use the Skillpack CLI: grab `install.sh` (macOS, Linux) or `install.ps1` (Windows) from the [Skillpack releases](https://github.com/The-Vibe-Company/skillpack/releases) to install it, then give the CLI the folder URL:

```bash
skillpack install https://github.com/obsidianmd/obsidian-skills/tree/main/plugins/obsidian/skills/obsidian-markdown --scope project
```

Add `--dry-run` to preview without changing files. The Skillpack team ran that dry run on December 7, 2026. It showed where the skill would land:

- `.agents/skills/obsidian-markdown`, shared
- `.codex/skills/obsidian-markdown` for Codex
- `.claude/skills/obsidian-markdown` for Claude Code

It named the exact version it would copy and found no files that run code. It also warned that Skillpack has not verified this third-party skill, and promised: "Skillpack will only copy files; it will never run package scripts."

## Is the Claude Code Skills plugin the same thing?

No. Similar name, different thing: Claude Code Skills is a separate community plugin listed on [community.obsidian.md](https://community.obsidian.md/plugins/claude-code-skills), and it isn't the official pack.

You highlight text in a note and right-click to pick one of your Claude Code skills. The answer streams into a side panel. The plugin is desktop only. It needs the Claude Code CLI installed and reads skills from `~/.claude/skills/`.

## Anything to know before pointing it at your vault?

Yes, two things the install steps don't mention: your notes join the conversation, and a failed CLI command can still exit with status 0.

The Connectors page says you keep "total ownership of your data" and that Connectors don't send anything by themselves. But when an agent uses them, the notes it reads become part of the conversation, and the AI model you use processes them. Review your agent's privacy policy before you point it at a vault with sensitive notes.

The second one is sneaky. Per the [`obsidian-cli` skill](https://github.com/obsidianmd/obsidian-skills/blob/main/plugins/obsidian/skills/obsidian-cli/SKILL.md), the CLI exits with status 0 even when a command fails. The skill tells the agent to read the output before reporting that a command succeeded. If your agent says "done" a little too fast, ask what the output said.

For skills beyond note-taking, browse these [Claude skill examples](/blog/claude-skills-examples).

Back to that fumbled note. Install `obsidian-markdown`, ask your agent for a note with a wikilink and a callout, and check how it handles the house rules. Once your setup has skills worth keeping, remember that Skillpack is a tool to share skills with your whole team. You can [create a free Skillpack workspace](/login) when they're ready to pass around.

```faq
items:
  - question: "Do Obsidian skills work without Claude Code?"
    answer: "Yes, Obsidian skills work without Claude Code. The README says the skills follow the Agent Skills specification, so they work with any agent that supports skills. It names Claude Code, Claude, ChatGPT, Antigravity, Cursor, GitHub Copilot, Grok Bot, Hermes Agent, Kiro, Muse and OpenCode. Obsidian is an official plugin for Claude, ChatGPT, Dots, Cursor, Grok Bot, Hermes and Kiro, and most other agents can install the skills from GitHub."
  - question: "Do I need the Obsidian desktop app open?"
    answer: "For the obsidian-cli skill, yes. The obsidian-cli skill needs the Obsidian desktop app running with Obsidian CLI turned on, and an agent that can run commands on your computer. The Markdown, Bases and Canvas skills only describe file formats, so they work in any agent that can read and write files in your vault. The obsidian-headless skill syncs and publishes vaults without the desktop app."
  - question: "Can I update the pack later?"
    answer: "Yes, in Claude Code you can update the Obsidian skills pack with one command. The README of obsidianmd/obsidian-skills says to run claude plugin update obsidian@obsidian-skills to get new skills later."
```
