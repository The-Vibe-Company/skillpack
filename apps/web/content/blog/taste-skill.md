---
title: "Taste Skill: What It Fixes in Your Agent's Landing Pages"
description: "Taste Skill makes your coding agent build a landing page from your facts and check it in a real browser. See what it fixes, then what to install and type."
slug: taste-skill
date: 2026-12-14
tags: ["Claude Code", "Agent Skills", "Frontend"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Taste Skill: What It Fixes in Your Agent's Landing Pages

"Make a modern, premium landing page for my bakery." The Taste Skill guide files that exact request under "Thin", because words like modern or premium "add nothing".

Taste Skill, installed under the name `design-taste-frontend`, is an open-source Agent Skill (MIT license) for coding agents such as Claude Code, Codex and Cursor. It makes your agent build a company site from the facts you hand over. The skill deals the palette, the fonts and the hero layout itself. It uses real photographs and real brand icons. Then it checks the page in a real browser, at desktop and phone widths, before it hands the page over.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the Leonxlnx/taste-skill repo, its [README](https://github.com/Leonxlnx/taste-skill/blob/main/README.md) and its [SKILL.md](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md), and from the [tasteskill.dev guide](https://www.tasteskill.dev/guide), as they stood on December 14, 2026.

## What does Taste Skill fix on your page?

It replaces the template habits with house rules. They sit in the skill's SKILL.md, the instruction file your agent reads (this primer covers the [SKILL.md file format](/blog/what-is-skill-md)). The rules are short and bossy:

- **No captions.** "No caption or description under any image, render or visual." Licence credits go in one footer line.
- **One section per screen.** The hero gets the first screen alone.
- **Equal left and right content edges.**
- **Calm hover effects.** A linked card lifts and buttons press on click. The rule ends with "No tilt, carousels or timed tabs."
- **Shaders for tech pages.** Effects go where the trade has a technical subject, "never on a local cafe, bakery, guesthouse or shop: those get photographs."

So the bakery gets photographs.

The file also has a section titled "Never". It bans "a fade-in on every section", along with "Violet or lavender in the page's own design" and "invented reviews, quotes, customers or figures". The purple gradient is out. So is the made-up customer quote.

## Why does it grade its own homework?

The skill ships a checker and a finish gate, so the page gets tested in a browser before your agent hands it over.

The checker is `scripts/consistency.mjs`. Per the README, it renders the page in headless Chrome at several widths and prints PASS, WARN or FAIL per rule. The browser checks catch empty visuals, contrast drops, misaligned columns and placeholder text.

Then comes the gate: `scripts/gate.mjs` "holds the finish until no fixable FAIL is left, three rounds at most". The guide says the build runs until the gate's last line is `GATE: PASS`, or `GATE: OPEN` after three rounds. Tell the agent to ship the page as it is, and the open FAILs go in the report.

In Claude Code, the gate also runs as a Stop hook, a command that fires when the agent finishes. The [hooks vs skills](/blog/claude-code-hooks-vs-skills) comparison explains how the two differ.

## What do you need before you install it?

You need Node 22 or newer and an installed Chrome, Edge or Chromium. ffmpeg is optional.

That's the whole shopping list. The README adds: "It installs nothing and needs no API keys." Skip one item and the guide knows the symptom: `GATE: ERROR` usually means Chrome or Node 22 is missing.

## Which install command should you pick?

Take the `npx skills` command unless you have a reason not to. It's the first one in the README.

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```

To update later, run the same command again.

Claude Code has a plugin route too. Run `/plugin marketplace add Leonxlnx/taste-skill`, then `/plugin install taste-skill@taste-skill`, both inside Claude Code. The plugin namespaces the skill under `taste-skill:`, so it doesn't collide with your other skills.

For one folder copied into your project, use the Skillpack CLI. Grab `install.sh` (macOS, Linux) or `install.ps1` (Windows) from the [Skillpack releases](https://github.com/The-Vibe-Company/skillpack/releases), then run:

```bash
skillpack install github:leonxlnx/taste-skill/skills/taste-skill --scope project --max-skill-size 50000000
```

That last flag has a story. The Skillpack team ran a dry run on December 14, 2026, and the first try stopped on the default size limit. The skill folder ships a big asset kit, photographs included. Raising `--max-skill-size` fixed it.

The second dry run named three target folders: `.agents/skills/design-taste-frontend` (shared), `.codex/skills/design-taste-frontend` (Codex) and `.claude/skills/design-taste-frontend` (Claude Code). It warned that Skillpack has not verified this third-party skill. It listed the skill's scripts, `scripts/gate.mjs` and `scripts/consistency.mjs` among them, as executable files. Then it promised: "Skillpack will only copy files; it will never run package scripts."

Add `--dry-run` to preview without changing files.

## What should your first prompt say?

Facts. The guide's line is "Give the facts, not the look." The skill needs "the kind of business, what it sells and the one action the page must get".

This template is trimmed from the guide's own, with every line kept as written:

```text
Use the design-taste-frontend skill to build the website for [client].
What it is: [what it makes, sells or does, and for whom]
Kind: [a place people come to, a service people hire, a physical product, hardware, software or a game]
The one main action: [book a table, order beans, start a trial], which goes to [URL, email address or checkout]
Facts: [prices, opening hours, dates, seats or sizes, the year it started]
```

"Replace the brackets and drop any line you cannot fill," the guide says. On a place, the skill assumes missing hours and prices, marks them on the page and lists them for you to confirm. It stops there: "The skill never invents customers, quotes, reviews or business figures."

The guide's own usable bakery prompt names the bakery, its seats, its hours, its products, a photos folder and the action the page should get. Nobody wrote "premium".

Your turn. Open your last landing page request and rewrite it with those lines.

## Taste Skill or UI UX Pro Max?

Landing page: Taste Skill. Visual system for a product: UI UX Pro Max. That call is editorial. It comes from Skillpack's roundup of [frontend design skills for Claude Code](/blog/best-claude-code-skills-frontend-design).

The same roundup describes the [UI UX Pro Max skill](/blog/ui-ux-pro-max-skill) as a searchable library of styles, palettes and font pairs. Taste Skill builds the page and checks it. Beyond design, there's a list of [Claude Code skills worth installing](/blog/best-claude-code-skills).

Back to the bakery. Send the facts this time, then read the gate's last line. If the skill doesn't load, the guide's fix is to run the install command again (or `/plugin update` for the plugin), start a new session, then name `design-taste-frontend` in the prompt. Still quiet after that? Work through the checklist for a [skill that won't trigger](/blog/claude-code-skills-not-working). Once your agent's pages stop looking like the template, you can [create a free Skillpack workspace](/login) and hand the same skills to your team.

```faq
items:
  - question: "Is Taste Skill free?"
    answer: "Taste Skill is open source under the MIT license, and its README says it installs nothing and needs no API keys. To run its checks, you need Node 22 or newer and an installed Chrome, Edge or Chromium. One more note from the README: Taste Skill has no official token, coin, or crypto project."
  - question: "Does Taste Skill work outside Claude Code?"
    answer: "Yes, Taste Skill works outside Claude Code. Per its guide, in Codex you start a new session after installing, then mention $design-taste-frontend or pick it from /skills. In Cursor, you install with the skills CLI and name the skill in the prompt. For OpenCode and any agent that reads SKILL.md files, name the skill. A Skillpack CLI dry run on December 14, 2026 listed .agents/skills, .codex/skills and .claude/skills targets."
  - question: "Does Taste Skill work with React or Next.js?"
    answer: "Yes, Taste Skill works with React and Next.js. Per the README, an existing React, Vue, Svelte, Astro or Tailwind project is built in its own stack, and a Next.js brief is built as a static export. An empty folder gets a static page from assets/starter.html. The browser checks run on the served or built page."
```
