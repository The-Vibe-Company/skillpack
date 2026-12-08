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

Type "Build a landing page for my SaaS product" and nothing else, and your agent has to guess the colors and the fonts on its own. The UI UX Pro Max skill hands it a design library to look those up first.

It's an open-source skill (MIT license) from the [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) repo. The skill folder holds searchable design data, plus a Python script your agent uses to query it. For a new page, the skill's instructions tell the agent to generate a design system first and build second. The README says the skill activates automatically when you request UI work, in Claude Code, Cursor, Codex CLI and the other agents on its supported list.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the nextlevelbuilder/ui-ux-pro-max-skill repo (its README, the ui-ux-pro-max SKILL.md and the plugin manifest), as they stood on December 8, 2026.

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

Back comes a whole direction: pattern, style, colors, typography, effects, and anti-patterns to avoid. In the README's example output for Serenity Spa, the style is "Soft UI Evolution" and the avoid list includes "AI purple/pink gradients". For a spa, at least, the purple gradient is out.

To keep those choices across sessions, the agent adds `--persist` with `--output-dir`. The script saves the design system to `design-system/<project-slug>/MASTER.md`.

One reality check from the README: "Search results provide design guidance; they do not automatically rewrite your app."

## Which install should you pick?

The README labels its CLI route "Recommended" and stops there, so here's an editorial pick. Take the Claude Code plugin for the whole bundle, the `uipro` CLI for other agents, or a one-folder install for this skill alone.

**The plugin, in Claude Code.** Type `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill`, then `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill`. Mind what's in the box. The plugin's manifest points at the repo's whole `.claude/skills/` folder, which holds seven skills: `banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling` and `ui-ux-pro-max`.

**The CLI, for other agents.** Run `npm install -g ui-ux-pro-max-cli`, then `uipro init --ai claude` inside your project. Swap `claude` for `cursor`, `codex`, `copilot` or `kiro`, among others. `uipro init --dry-run` previews without writing files. Going the `copilot` route? Here's the guide to [add skills to GitHub Copilot](/blog/github-copilot-skills).

**One folder only.** With the GitHub CLI, run `gh skill install nextlevelbuilder/ui-ux-pro-max-skill .claude/skills/ui-ux-pro-max`. Or use the Skillpack CLI: grab `install.sh` (macOS, Linux) or `install.ps1` (Windows) from the [Skillpack releases](https://github.com/The-Vibe-Company/skillpack/releases) to install it, then give it the folder URL:

```bash
skillpack install https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/main/.claude/skills/ui-ux-pro-max --scope project
```

Add `--dry-run` to preview without changing files. The Skillpack team ran that dry run on December 8, 2026. It named the exact commit it would copy and three landing spots: `.agents/skills/ui-ux-pro-max` (shared), `.codex/skills/ui-ux-pro-max` (Codex) and `.claude/skills/ui-ux-pro-max` (Claude Code).

It warned that Skillpack has not verified this third-party skill. It also listed the skill's executable files, starting with Python scripts such as `scripts/search.py`. Then came the promise: "Skillpack will only copy files; it will never run package scripts."

## Do you need Python to run it?

Yes. The search script requires Python 3.x. Per the README, the scripts use the standard library only, install nothing and make no network calls.

If Python is missing, installing it is your job. Agents using this skill are instructed to ask you instead of installing software themselves.

Skill staying quiet when you ask for UI work? Name it. One README prompt opens with "Use the ui-ux-pro-max skill to" and then states the job. Still nothing? Work through this checklist for when a [skill isn't triggering](/blog/claude-code-skills-not-working).

## Is it the same as frontend-design?

No. frontend-design is Anthropic's design skill, and UI UX Pro Max is a library your agent looks things up in.

The UI UX Pro Max docs don't compare the two, so this part is editorial. Skillpack's roundup of [frontend design skills for Claude Code](/blog/best-claude-code-skills-frontend-design) says of UI UX Pro Max: "It works as a lookup library. Pair it with frontend-design for a point of view, or with a review skill." For a wider shortlist, see the [best Claude Code skills](/blog/best-claude-code-skills) list.

Back to that SaaS landing page. Install the skill, send the same prompt, and watch whether your agent runs the search before it writes code. Once your setup has skills worth keeping, you can [create a free Skillpack workspace](/login) and pass them around your team.

```faq
items:
  - question: "Is UI UX Pro Max free?"
    answer: "Yes, the UI UX Pro Max skill in the nextlevelbuilder/ui-ux-pro-max-skill repository is open source under the MIT license. The README calls that repository the Basic version. The README also describes a Premium version with extended brand design skills, such as brand identity, logo design, banners and presentation slides, and points to uupm.cc for details."
  - question: "Does UI UX Pro Max work outside Claude Code?"
    answer: "Yes, UI UX Pro Max works outside Claude Code. The README's supported list for automatic activation includes Cursor, Windsurf, Codex CLI, Gemini CLI, OpenCode and GitHub Copilot, among others. Kiro, Roo Code and KiloCode use Workflow Mode, where you call the skill with the /ui-ux-pro-max slash command. The uipro CLI takes an --ai flag to choose the agent, and --ai all covers all assistants."
  - question: "When should the agent skip UI UX Pro Max?"
    answer: "The agent should skip UI UX Pro Max for work with no visual side. The SKILL.md lists pure backend logic, API or database design, non-visual performance work, infrastructure or DevOps, and non-visual scripts. The exception is any task that changes how something looks, feels, moves, or is interacted with. In that case the skill applies."
```
