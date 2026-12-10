---
title: "Kiro Skills vs Powers: Which One Your Agent Actually Needs"
description: "Kiro skills, powers and steering in plain words: what each one does, when to use it, and a five-minute skill you can make today. No setup drama."
slug: kiro-skills-vs-powers
date: 2026-12-10
tags: ["Kiro", "Agent Skills", "Comparison"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Kiro Skills vs Powers: Which One Your Agent Actually Needs

Kiro skills vs powers sounds like a boss fight, and then steering walks in as a third contestant. All three teach your Kiro agent things, and the names don't tell you which is which.

Steering is your house rules, markdown files in `.kiro/steering/` that hold your project's conventions. A skill is a recipe. It's a folder with a SKILL.md file that Kiro loads when your request matches its description, or when you type `/` and its name. A power is an installable kit of skills plus optional MCP tools (connectors to outside tools), switched on by keywords in your conversation. So rules go in steering, a repeatable job becomes a skill, and a tool that needs know-how arrives as a power.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the Kiro docs pages [Agent Skills](https://kiro.dev/docs/skills/), [Powers](https://kiro.dev/docs/powers/), Install powers, Create powers and [Steering](https://kiro.dev/docs/steering/), and the Kiro blog post [Kiro powers now support Agent Plugins](https://kiro.dev/blog/powers-supports-plugins/), as they stood on December 10, 2026.

## What is a Kiro skill, really?

A Kiro skill is a folder with a [SKILL.md file](/blog/what-is-skill-md) inside. It holds instructions for one job, and Kiro loads them when that job comes up.

Kiro reads lightly. At startup, it loads only the name and description of each skill. When your request matches a description, it loads the full instructions. Scripts and reference files come in only as needed. You can also type `/` followed by the skill name and call it yourself.

The folder decides who gets the skill. `.kiro/skills/` belongs to one project, and the docs suggest committing it so the team shares the same workflows. `~/.kiro/skills/` holds your personal workflows across all projects. In Kiro CLI 3.7.1 or later, Kiro also loads skills from the [.agents/skills folder](/blog/agent-skills-open-standard-vs-vendor-folders) in your workspace.

## So what does a power add?

A power adds packaging and, when the job needs them, tools. The docs describe powers as plugins that bundle MCP tools, skills and knowledge into a single installable package.

Plot twist: a power can contain skills. Inside the folder, `plugin.json` is the required manifest, and it declares the keywords that wake the power up. `skills/` holds Agent Skills. `mcp.json` configures the MCP servers, and it's optional. The docs even show a skills-only power with no MCP at all, so a power can be a box of skills with a label on it.

Keywords do the switching. In the docs' example, you install the Stripe power and mention "payment" or "checkout." The power activates and loads Stripe's MCP tools and skills into context. Move on to database work, and the Supabase power activates while Stripe deactivates.

The packaging is going open as well. Kiro's blog says powers are rolling out support for Agent Plugins, "an open, vendor-neutral specification for packaging agent extensions." In practice, "a plugin published to the standard is installable in Kiro as a power."

The skills doc adds a tip: for MCP integrations, powers are usually a better fit. If recipe and connector still blur, [skills vs MCP](/blog/agent-skills-vs-mcp) clears it up.

## Where does steering fit in?

Steering is the standing rulebook. It gives Kiro "persistent knowledge about your project through markdown files," so you stop explaining your conventions in every chat.

Files live in `.kiro/steering/` for one project, or `~/.kiro/steering/` for all your workspaces. A line of front matter, `inclusion:`, sets when each file loads:

- `always`, the default, loads the file into every Kiro interaction.
- `fileMatch` loads the file only when you work with files that match a pattern.
- `manual` waits until you reference it with `#steering-file-name` in chat.
- `auto` includes the file when your request matches its description.

That last one should look familiar. Per the docs, auto "works similarly to skills," and auto steering files appear as slash commands in chat. The real split is portability. A skill follows an open standard you can share or import, while the docs call steering "Kiro-specific context."

Kiro also reads `AGENTS.md` files as steering. They don't support inclusion modes and are always included. Too many file names? See [AGENTS.md, CLAUDE.md and SKILL.md compared](/blog/skill-md-vs-agents-md-vs-claude-md).

## Which one does your agent actually need?

It depends on what you're handing the agent, and the docs give one line per case.

- **A rule to follow across the project?** Steering. "Use for project standards and conventions."
- **A job you repeat?** A skill. "Use for reusable workflows you want to share or import from others."
- **An outside tool plus the know-how to use it?** A power. "Use for integrations where you need both tools and guidance."

They stack. A power can carry skills while steering keeps the house rules.

## Want to make your first skill in five minutes?

You need one folder and one file. Create `.kiro/skills/explain-file/SKILL.md` and paste this:

```markdown
---
name: explain-file
description: Explain what a file does in plain words. Use when asked to explain, summarize or walk through a file.
---

## Example instructions (swap in your own)

- Read the file the user names.
- Say what it does in short, plain sentences.
- List what a new teammate should know before editing it.
```

The frontmatter has rules. The `name` must match the folder name, in lowercase letters, numbers and hyphens only. The `description` says when to use the skill, and Kiro matches it against your requests.

Now type `/` in chat and pick your skill. Or go direct with `/explain-file src/api/client.ts`, and the text after the name goes to the agent as extra context.

No slash command? Verify that the folder name matches what you're typing and that SKILL.md has valid frontmatter. Running a custom agent? Custom agents don't load skills by default, and the last FAQ answer has the fix.

## What about skills you already use?

Some already have a door into Kiro. Two packs covered on this blog show one each.

The [Obsidian skills](/blog/obsidian-skills) pack comes in as a power. Its README says to run `kiro-cli powers install obsidian`. [UI UX Pro Max](/blog/ui-ux-pro-max-skill) comes in by slash command. Its README puts Kiro in Workflow Mode, where you call the skill with `/ui-ux-pro-max`.

Back to those three names. Make the `explain-file` skill, type `/`, and one of them stops being a mystery. Once your team has skills worth passing around, you can [create a free Skillpack workspace](/login) and share them with everyone.

```faq
items:
  - question: "Can a Kiro power contain skills?"
    answer: "Yes, a Kiro power can contain skills. The Kiro docs say powers can contain skills as components, in a `skills/` folder next to the required `plugin.json` manifest, and that skills can exist independently or be bundled inside a power. The Create powers page shows a skills-only power with no MCP. Kiro's blog post on Agent Plugins says a power can now carry one or more structured skills under `skills/`."
  - question: "Do Claude Code skills work in Kiro?"
    answer: "Yes, as long as they are standard SKILL.md folders. Kiro's docs don't name Claude Code, but they say Kiro supports the Agent Skills standard, so you can import skills from the community or other compatible AI tools. To import a skill, open the Agent Steering & Skills section in the Kiro panel, click + and select Import a skill. A repository URL must be a public GitHub or GitLab URL pointing to the skill folder or the SKILL.md file, not the repository root. Imported skills are copied to your skills directory and work immediately."
  - question: "Why doesn't my custom Kiro agent see my skills?"
    answer: "Because custom agents in Kiro don't load skills by default. The docs say you need to explicitly add them to the agent's `resources` field using the `skill://` URI scheme, for example `skill://.kiro/skills/*/SKILL.md`. Steering has the same catch: with custom agents, steering files are not automatically included, so add `file://.kiro/steering/**/*.md` to the agent's `resources` to load them."
```
