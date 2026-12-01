---
title: "Claude Skills Marketplace: Where to Find Trustworthy Skills"
description: "Claude skills marketplace guide: where Anthropic's own skills live, what the independent sites are, and a 5-minute check to run before you install one."
slug: claude-skills-marketplace
date: 2026-12-01
tags: ["Claude Code", "Claude Skills", "Agent Skills"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Claude Skills Marketplace: Where to Find Trustworthy Skills

Search for a Claude skills marketplace and page one hands you a crowd of independent sites. On December 1, 2026, one of the top results was a GitHub issue titled "Skills, plugins, and marketplaces - what's a girl to do?".

Fair question. Start with Anthropic's own shelves: the skills directory inside claude.ai, and the official plugin marketplace that Claude Code adds for you. Use every other site for discovery. Then read before you install, because Anthropic doesn't review third-party marketplaces, and Claude Code shows the same trust warning whatever marketplace a plugin comes from.

Disclosure: Skillpack, the site you're reading, publishes and installs `SKILL.md` packages. The facts come from Anthropic's docs on [its marketplaces](https://code.claude.com/docs/en/plugins/anthropic-marketplaces) and [plugin security](https://code.claude.com/docs/en/plugins/security), read on December 1, 2026.

## Where do Anthropic's own skills live?

Anthropic's own skills live in the claude.ai directory and in the plugin marketplaces for Claude Code.

In claude.ai or Claude Desktop, go to Customize > Skills, click the "+" button, then "Browse skills". Click "Add" on a skill and it's enabled by default, so Claude can use it automatically when relevant. You can toggle it off at any time.

Claude Code installs plugins, which can carry skills (see [skills vs slash commands vs plugins](/blog/claude-code-skills-vs-slash-commands)). Anthropic publishes two general-purpose plugin marketplaces, official and community.

Claude Code adds the official one, `claude-plugins-official`, the first time you start an interactive terminal session, unless a managed policy or an environment variable blocks it. Type `/plugin` and the Discover tab lists what your marketplaces hold.

That shelf holds a surprise. Most of what the official marketplace lists comes from partners and other authors rather than from Anthropic, which maintains a smaller set of its own.

The community marketplace holds third-party plugins that their authors submitted to Anthropic. You add it with `/plugin marketplace add anthropics/claude-plugins-community`. Nearly every entry there is pinned to a commit SHA, and Claude Code refuses to install a different commit.

Anthropic also publishes topic marketplaces such as [anthropics/skills](https://github.com/anthropics/skills). Add it with `/plugin marketplace add anthropics/skills`, then run `/plugin install example-skills@anthropic-agent-skills`. Its README says the skills are for demonstration and educational purposes, so test them before you rely on them.

On the web, [Claude Marketplace](https://claude.com/marketplace/plugins) shows the catalog and marks some plugins "Anthropic verified".

## What about every other Claude skills marketplace?

The rest are independent sites and GitHub repos, and several on page one call themselves independent. They're handy for discovery, and Anthropic's docs say it doesn't review third-party marketplaces.

Many popular plugins aren't in any Anthropic marketplace. They sit in their authors' own marketplaces, usually a GitHub repository with a `.claude-plugin/marketplace.json` file, and you add one with `/plugin marketplace add <owner>/<repo>`.

Then come the directories. skills.sh calls itself "The Agent Skills Directory". It has a leaderboard, and it installs a skill with `npx skills add <owner/repo>`. Its [Audits page](https://skills.sh/audits) combines security audit results from Gen Agent Trust Hub, Socket, and Snyk.

The scanners don't always agree. On December 1, 2026, one row on that page read "Safe" for Gen, "0 alerts" for Socket and "Critical" for Snyk. Same skill, same day. So treat a badge as a hint, and keep reading.

For a shortlist, see the [best Claude Code skills](/blog/best-claude-code-skills), or these [real skills worth copying](/blog/claude-skills-examples).

## Why would a markdown file need trust?

A skill is a set of instructions for Claude. Anthropic's docs say skills enter Claude's context as instructions, so they influence what Claude does with the tools it already has.

In Claude Code, a line written as `` !`<command>` `` runs a shell command before the skill content is sent to Claude. The `allowed-tools` field lets Claude use the listed tools without asking during the turn that invokes the skill, and the docs warn that a skill can grant itself broad tool access.

Plugins raise the stakes. A plugin you install can execute arbitrary code on your machine with your user privileges.

The [Claude Help Center](https://support.claude.com/en/articles/12512180-using-skills-in-claude) names the most significant risks: prompt injection and data exfiltration. Its advice: install skills from trusted sources, and review anything from a less-trusted one before enabling it. Even a colleague's.

## What should you check before you install?

Check where the skill comes from, then read what it ships. The whole pass takes about five minutes.

```bash
# Step 1: where did each marketplace come from?
claude plugin marketplace list

# Step 4: what does the plugin contain? (clone its repo first)
claude --plugin-dir <plugin directory> plugin details <plugin name>
```

1. **Check the source.** The first command prints the source each marketplace was added from.
2. **Open the details pane.** In a session, type `/plugin` and select the plugin. A "Will install" section lists its commands, agents, skills, hooks, and MCP and LSP servers. Nothing installs until you choose a scope and confirm.
3. **Read the files.** Open `SKILL.md` and any scripts. Look for `allowed-tools` and for lines with `` !` ``. New to the file? Read up on [the SKILL.md format](/blog/what-is-skill-md). For a plugin, also read `hooks/hooks.json`, `.mcp.json` and every file in `bin/`, because "Will install" shows that a hook exists but leaves out what it runs.
4. **Take inventory.** The second command prints a `Component inventory` without starting a session.

With auto-update on for a marketplace, Claude Code updates the plugin in the background, so the files you reviewed can change on disk.

Unsure? Try the skill in a throwaway project first. If a whole marketplace loses your trust, removing it uninstalls every plugin you installed from it.

When the skill passes, here are the ways to [install skills in Claude Code](/blog/how-to-install-skills-in-claude-code). Teams can also [check agent skills in CI](/blog/how-to-check-agent-skills-in-ci).

## Where does Skillpack fit?

Skillpack fits after the search. It's a private, versioned skills registry for your team, which is why no section above lists it as a marketplace.

Its job starts once you've vetted a skill and want to keep that exact version. Versions are immutable. One command installs an exact version into Claude Code, Codex and OpenCode:

`skillpack install code-review --tools claude-code,codex,opencode`

A lockfile records the version and its sha256, and `skillpack sync --frozen` checks that the skill matches its locked checksum.

Skillpack checks the archive, manifest, dependencies and declared secrets before anything ships, and it never runs skill package scripts. It's open source, under the MIT license.

Back to that GitHub issue. Start on Anthropic's shelves. Run the check before anything lands on your machine. Once a skill passes, [create a free Skillpack workspace](/login) and lock the version you read.

```faq
items:
  - question: "Is there an official Claude skills marketplace?"
    answer: "Yes, in more than one place. In claude.ai and Claude Desktop, the skills directory sits under Customize > Skills, behind the + button and Browse skills. For Claude Code, Anthropic publishes two general-purpose plugin marketplaces, official and community, and Claude Marketplace on the web shows the catalog and marks some plugins Anthropic verified."
  - question: "Are skills on skills.sh safe?"
    answer: "A listing on skills.sh is a signal to weigh, and the skill still deserves a read before you install it. The skills.sh Audits page combines security audit results from Gen Agent Trust Hub, Socket, and Snyk, and on December 1, 2026 those scanners disagreed on at least one skill. The Claude Help Center advises installing skills from trusted sources and reviewing a skill from a less-trusted source before enabling it."
  - question: "Can I edit a skill from the claude.ai directory?"
    answer: "No, skills installed from the claude.ai directory are view-only. You can use them, but you can't edit their contents. To change one, the Claude Help Center says to download a copy, modify it, and upload it as your own."
```
