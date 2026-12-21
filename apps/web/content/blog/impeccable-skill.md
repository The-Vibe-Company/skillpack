---
title: "Impeccable Skill: 4 First Commands and 2 Traps to Dodge"
description: "Impeccable skill adds 24 design commands and a 63-rule slop detector to your coding agent. See which commands to type first and the two traps to dodge."
slug: impeccable-skill
date: 2026-12-21
tags: ["Claude Code", "Agent Skills", "Frontend"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Impeccable Skill: 4 First Commands and 2 Traps to Dodge

Ask a coding agent for a page and you can guess the result: Inter for everything, on a purple-to-blue gradient. The Impeccable README says these habits "show up again and again, across models and projects".

The Impeccable skill is an open-source design skill, an instruction file your coding agent reads, under the Apache 2.0 license. It adds 24 commands and a 63-rule slop detector. Install it with `npx impeccable install`, reload your coding tool, and run `/impeccable init`. After that, the commands worth typing first are `critique`, `audit` and `polish`. Two traps sit in the README: copying the folder by hand skips the design hook, and scanning `src/` skips contrast rules until you scan a running URL.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the [pbakaus/impeccable repo](https://github.com/pbakaus/impeccable), the home of [impeccable.style](https://impeccable.style), as they stood on December 21, 2026.

## What does the Impeccable skill actually do?

It gives your agent a design vocabulary, plus two ways to check the result. Paul Bakaus created it, and the README says it started from Anthropic's `frontend-design` skill.

In the README's words, "Make it pop" leaves your agent to guess. Type `/impeccable bolder the pricing cards` and the skill "loads a playbook written for that one move and points it at one target".

About those 24 commands. The README's table holds 23, and the 24th, `craft`, "is a deprecated alias for a plain build request". So you get 23 to type. One [SKILL.md file](/blog/what-is-skill-md), [the one in this repo](https://github.com/pbakaus/impeccable/blob/main/.claude/skills/impeccable/SKILL.md), lists them all, each with its own playbook.

Bring a page you already have. The README says Impeccable "is strongest on interfaces that already exist: point it at a page or a component and iterate".

## Which Impeccable commands should you type first?

Type `init` once, then `critique`, `audit` and `polish`. The order is an editorial pick: the README starts with `init` and calls `polish` "the final pass before shipping".

`/impeccable init` runs once per project. It "reads your code, asks only what it can't infer" and writes `PRODUCT.md`. The README adds: "Every later command reads it." So it goes first.

Then name a command and a target. These three lines go in your agent:

```text
/impeccable critique the pricing cards
/impeccable audit
/impeccable polish settings
```

`critique` "scores the design against usability heuristics and ranks what to fix first". `audit` checks accessibility, performance, theming and responsive behavior, with findings ranked P0 (blocking) to P3 (polish), per [reference/audit.md](https://github.com/pbakaus/impeccable/blob/main/.claude/skills/impeccable/reference/audit.md). `polish` closes the job.

Aim small. Per the README, "a single section reviewed closely beats a whole page at a glance".

Typing `audit` a lot? `/impeccable pin audit` gives you `/audit` as its own shortcut.

## Why does the slop detector need no API key?

The detector is a rulebook. The [README](https://github.com/pbakaus/impeccable/blob/main/README.md) counts "63 deterministic rules" that flag the tells from the top of this page, "plus quality problems like cramped padding and skipped headings". Its next line: "No LLM, no API key."

It runs in three places. In your agent, a design hook "scans every UI file your agent edits and hands the findings back before the agent calls the work done". In your terminal or CI, the CLI needs no agent. In your browser, a Chrome extension overlays the same findings on a live page.

Take the hook. "This is where most slop gets caught," says the README, and it gives the reason: "without the hook, the detector only runs when someone remembers to run it." The pairing makes more sense after [Claude Code hooks vs skills](/blog/claude-code-hooks-vs-skills).

Now the scan trap. Two CLI commands from the README:

```bash
npx impeccable detect src/
npx impeccable detect http://localhost:5173
```

They look like twins. The README says source files like JSX and TSX "get the pattern rules only". Rules that need a rendered page, "such as low contrast and tiny text", run when you scan a URL. So a clean `src/` scan says nothing about contrast. Scan your dev server too.

In CI, exit code `2` means findings and `1` means a target couldn't be scanned. The skills deserve a gate too, so here's a way to [check agent skills in CI](/blog/how-to-check-agent-skills-in-ci).

## Which install command gives you the full setup?

`npx impeccable install`, run from your project root. "No account needed," says the README. The top line below goes in your terminal. The bottom one goes in your agent after a reload, and on Codex you type `$impeccable init`.

```text
npx impeccable install
/impeccable init
```

The installer detects your coding tools and "offers the design hook where your tool supports one". The README's advice is two words: "Accept the hook." In Codex, open `/hooks` and approve the project hook before it runs, as [reference/hooks.md](https://github.com/pbakaus/impeccable/blob/main/.claude/skills/impeccable/reference/hooks.md) explains.

Here's the install trap. Copying the skill folder by hand looks harmless. The README's note: "A manual copy skips the design hook and subagents." Its fix is `npx impeccable install`, which writes each tool's hook.

A second folder route hit a wall. On December 21, 2026, a Skillpack CLI 0.3.5 dry run targeted `github:pbakaus/impeccable/.claude/skills/impeccable`. The CLI exited with code 5 and one line: "GitHub tarball file size differs from Git tree". Stick with the installer.

Claude Code has a plugin route too: `/plugin marketplace add pbakaus/impeccable`, then open `/plugin` and install Impeccable.

Row 1 is the only CLI route that writes the design hook for your tool.

| Route | Command or action | What you get or miss |
|---|---|---|
| Installer | `npx impeccable install` | Skill plus the design hook where your tool supports one |
| Manual copy | Copy the skill folder by hand | Skips the design hook and subagents |
| Claude Code plugin | `/plugin marketplace add pbakaus/impeccable` | Install from `/plugin` inside Claude Code |
| Skillpack CLI 0.3.5 dry run | `github:pbakaus/impeccable/.claude/skills/impeccable` | Exit code 5 on December 21, 2026: tarball size differs from Git tree |

## When should you pick Impeccable over Taste Skill?

Pick Impeccable when the interface already exists and you want to review it step by step. For a landing page from scratch, [Taste Skill](/blog/taste-skill) fits better. That's an editorial call.

Taste Skill (MIT license) swaps template habits for house rules, then checks the page in a real browser. Impeccable "builds new pages too", but its README calls that the "harder mode". More options sit in this roundup of [frontend design skills for Claude Code](/blog/best-claude-code-skills-frontend-design).

Once a few design skills earn their spot, [sign in to Skillpack](/login) and share them with your whole team.

## Which two commands to run on one component?

One component, two commands. Install with `npx impeccable install`, reload, and run `/impeccable init`. Then type `/impeccable critique` followed by the name of the component that bugs you most.

Next, start your dev server and scan its URL, as in `npx impeccable detect http://localhost:5173`. That's the scan that runs the contrast and tiny-text rules. If the page from the opening is yours, now you'll know.

```faq
items:
  - question: "Is the Impeccable skill open source?"
    answer: "Yes, the Impeccable skill is open source under the Apache 2.0 license, per its README and package.json. Paul Bakaus created it, and the README says Impeccable started from Anthropic's frontend-design skill. The README gives one install command, npx impeccable install, run from your project root, and adds that no account is needed."
  - question: "Does the Impeccable skill work with Claude Code and Codex?"
    answer: "Yes, the Impeccable README lists Claude Code and Codex CLI among the tools it works with, next to GitHub Copilot and Gemini CLI. In Claude Code you type /impeccable init, or install it as a plugin with /plugin marketplace add pbakaus/impeccable. On Codex you type $impeccable init, then open /hooks and approve the project hook before it runs."
  - question: "Does the Impeccable slop detector need an API key?"
    answer: "No, the Impeccable slop detector needs no LLM and no API key, per the README. It runs 63 deterministic rules through a design hook in your agent, a CLI in your terminal or CI, or a Chrome extension. Source files like JSX and TSX get the pattern rules only. Low contrast and tiny text rules run when you scan a URL."
```
