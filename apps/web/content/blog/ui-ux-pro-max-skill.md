---
title: "UI UX Pro Max Skill: What It Does Before Your Agent Designs"
description: "UI UX Pro Max is an open-source skill that makes your agent look up a style, palette and fonts before it builds a page. See what it does and how to install it."
slug: ui-ux-pro-max-skill
date: 2026-12-08
tags: ["Claude Code", "Agent Skills", "Frontend"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# UI UX Pro Max Skill: What It Does Before Your Agent Designs

Type "Build a landing page for my SaaS product" and nothing else, and your agent has to guess the colors and the fonts on its own. The UI UX Pro Max skill hands it a design library to look those up first. Its SKILL.md spells out five steps the agent runs first, and one is marked REQUIRED. Here they are, in order.

It's an open-source skill (MIT license), a folder of instructions and files your agent loads when the task calls for it, from the [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) repo. The skill folder holds searchable design data, plus a Python script your agent uses to query it. For a new page, the skill's instructions tell the agent to generate a design system (the style, colors, fonts and rules the whole page follows) first and build second. The README says the skill activates automatically when you request UI work, in Claude Code, Cursor, Codex CLI and the other agents on its supported list. On GitHub Copilot? See how to [add skills to GitHub Copilot](/blog/github-copilot-skills).

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the nextlevelbuilder/ui-ux-pro-max-skill repo: its [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/b423bd51c526f17ba85c9f1f68a9d67e3be98c70/README.md), the ui-ux-pro-max SKILL.md and the manifest of its Claude Code plugin (an add-on you install with two commands), [`.claude-plugin/plugin.json`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/b423bd51c526f17ba85c9f1f68a9d67e3be98c70/.claude-plugin/plugin.json), as they stood on December 8, 2026.

## What does the UI UX Pro Max skill give your agent?

It gives your agent a catalog to search and a priority list. The catalog covers UI styles, palettes, font pairings, UX guidelines, icons, chart types and tech stacks, all stored as data files inside the skill folder.

The priority list sits in the skill's [SKILL.md file](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md), the instruction file the agent reads. New to the [SKILL.md format](/blog/what-is-skill-md)? Start there. The file ranks its rule categories. Accessibility and touch come first, both marked critical. Charts and data come last. The checks get concrete: no emoji as icons, no removing focus rings.

The same file also lists work to skip, such as pure backend logic or database design, unless the task changes how something "looks, feels, moves, or is interacted with".

## What happens before your agent designs anything?

Your agent does homework. The SKILL.md lays out steps to run first, and it marks one of them REQUIRED for new pages and projects.

1. **Read the request.** The agent notes the product type, audience and style keywords, then detects your stack from project files such as `package.json`. The file says "Never assume a stack". If none is detectable and stack guidance matters, the agent asks you.
2. **Generate a design system.** The REQUIRED one. The agent runs the search script with `--design-system`.
3. **Search narrower, as needed.** `--domain` targets one concern, such as color, typography or charts.
4. **Pull stack guidelines.** `--stack` returns guidance for the stack found in step 1.
5. **Check app UI before delivery.** For native or mobile app UI, the agent reads `references/pro-rules.md` and goes through its Pre-Delivery Checklist.

For step 2, the file gives this example:

```bash
python scripts/search.py "beauty spa wellness service" --design-system -p "Serenity Spa"
```

Back comes a whole direction: pattern, style, colors, typography, effects, and anti-patterns to avoid. In the README's example output for Serenity Spa, the style is "Soft UI Evolution" and the avoid list includes "AI purple/pink gradients". For a spa, at least, the purple gradient is out. For a slash-command design skill that also flags default gradients, check the [Impeccable skill commands](/blog/impeccable-skill) breakdown.

To keep those choices across sessions, the agent adds `--persist` with `--output-dir`. The script saves the design system to `design-system/<project-slug>/MASTER.md`.

One reality check from the README: "Search results provide design guidance; they do not automatically rewrite your app."

## Do you need Python to run it?

Yes. The search script from step 2 requires Python 3.x. Per the README, the scripts use the standard library only, install nothing and make no network calls.

If Python is missing, installing it is your job. Agents using this skill are instructed to ask you instead of installing software themselves. With Python in place, pick a route.

## Which install should you pick?

Claude Code only, everything: the plugin. Another agent: the `uipro` CLI, a command-line tool you run in a terminal. Just this skill: one folder. That pick is editorial; the README calls the CLI route "Recommended".

| Route | For whom | Command |
|---|---|---|
| Plugin | Claude Code users who want the whole bundle | Two slash commands, typed in Claude Code |
| `uipro` CLI | Cursor, Codex, Copilot, Kiro and other agents | `npm install -g`, then `uipro init` |
| One folder | Anyone who wants this skill alone | `gh skill install` or `skillpack install` |

**The plugin's manifest points at the repo's whole `.claude/skills/` folder, which holds seven skills.** In the box: `banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling` and `ui-ux-pro-max`.

```text
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

**The CLI.** Run these inside your project. Swap `claude` for `cursor`, `codex`, `copilot` or `kiro`, among others. `uipro init --dry-run` previews without writing files. If you work in Kiro, [Kiro skills vs powers](/blog/kiro-skills-vs-powers) shows where skills fit next to powers and steering.

```bash
npm install -g ui-ux-pro-max-cli
uipro init --ai claude
```

**One folder.** Use the GitHub CLI:

```bash
gh skill install nextlevelbuilder/ui-ux-pro-max-skill .claude/skills/ui-ux-pro-max
```

Or use the Skillpack CLI. Grab `install.sh` (macOS, Linux) or `install.ps1` (Windows) from the [Skillpack releases](https://github.com/The-Vibe-Company/skillpack/releases), then give it the folder URL:

```bash
skillpack install https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/main/.claude/skills/ui-ux-pro-max --scope project
```

Add `--dry-run` to preview without changing files. The Skillpack team ran that dry run on December 8, 2026. It warned that Skillpack has not verified this third-party skill, then promised: "Skillpack will only copy files; it will never run package scripts."

## Is it the same as frontend-design?

Both help with design, but they work differently. frontend-design is Anthropic's design skill, and UI UX Pro Max is a library your agent looks things up in.

The UI UX Pro Max docs don't compare the two, so this part is editorial. Skillpack's roundup of [frontend design skills for Claude Code](/blog/best-claude-code-skills-frontend-design) says of UI UX Pro Max: "It works as a lookup library. Pair it with frontend-design for a point of view, or with a review skill." Building a landing page that must not look AI-made? [Taste Skill's house rules](/blog/taste-skill) target exactly that. For a wider shortlist, see the [best Claude Code skills](/blog/best-claude-code-skills) list.

Back to that SaaS landing page. Install the skill, send the same prompt, and watch whether your agent runs the search before it writes code. Skill staying quiet? Name it. One README prompt opens with "Use the ui-ux-pro-max skill to" and then states the job. Still nothing? Work through this checklist for when a [skill isn't triggering](/blog/claude-code-skills-not-working). Once your setup has skills worth keeping, you can [create a free Skillpack workspace](/login) and pass them around your team.

```faq
items:
  - question: "Is UI UX Pro Max free?"
    answer: "It's open source under the MIT license. The README calls the nextlevelbuilder/ui-ux-pro-max-skill repository the Basic version. It also describes a Premium version with extended brand design skills, such as brand identity, logo design, banners and presentation slides, and points to uupm.cc for details."
  - question: "Does UI UX Pro Max work outside Claude Code?"
    answer: "Yes, UI UX Pro Max works outside Claude Code. The README's supported list for automatic activation includes Cursor, Windsurf, Codex CLI, Gemini CLI, OpenCode and GitHub Copilot, among others. Kiro, Roo Code and KiloCode use Workflow Mode, where you call the skill with the /ui-ux-pro-max slash command. The uipro CLI takes an --ai flag to choose the agent, and --ai all covers all assistants. A Skillpack CLI dry run on December 8, 2026 named three landing spots for the one-folder install: .agents/skills/ui-ux-pro-max (shared), .codex/skills/ui-ux-pro-max (Codex) and .claude/skills/ui-ux-pro-max (Claude Code)."
  - question: "When should the agent skip UI UX Pro Max?"
    answer: "The agent should skip UI UX Pro Max for work with no visual side. The SKILL.md lists pure backend logic, API or database design, non-visual performance work, infrastructure or DevOps, and non-visual scripts. The exception is any task that changes how something looks, feels, moves, or is interacted with. In that case the skill applies."
```
