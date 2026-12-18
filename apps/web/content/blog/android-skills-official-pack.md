---
title: "Android Skills: Install the Official Pack in One Command"
description: "Android skills are Google's official instructions for coding agents. Install the whole pack with one command, see where it lands and which skills to try first."
slug: android-skills-official-pack
date: 2026-12-18
tags: ["Claude Code", "Codex", "Agent Skills"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Android Skills: Install the Official Pack in One Command

Your coding agent sounds very sure of itself on Android. Google's README is less sure: its Android skills focus on "use cases and workflows where evaluations show LLMs underperform".

Android skills are Google's official instructions for coding agents. A skill is a markdown file (SKILL.md) that spells out one task for your agent. With Android CLI, `android skills add --all` installs the whole pack, and Claude Code and Codex can take it as a plugin instead. Then ask for the task in plain words, such as "Make my app UI edge-to-edge." Your agent should find and use the matching skill on its own.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the [android/skills README](https://github.com/android/skills) and Google's docs for [Android skills](https://developer.android.com/tools/agents/android-skills) and [Android CLI](https://developer.android.com/tools/agents/android-cli), as they stood on December 18, 2026.

## What are Android skills, in plain words?

They're task instructions Google publishes for coding agents, each in its own [SKILL.md file](/blog/what-is-skill-md). The README describes "AI-optimized, modular instructions" that follow the guidance on developer.android.com.

The pack is picky. Per the README, it skips "well-established areas where LLMs are already proficient", basic Jetpack Compose best practices included.

Android skills follow [the agent skills open standard](/blog/agent-skills-open-standard-vs-vendor-folders), so, in the docs' words, "they are compatible with any AI tool that supports skills."

You don't have to call a skill by name. The docs say the model "autonomously decides when to employ a skill".

## Which command installs Android skills?

`android skills add --all`, run with Android CLI. Claude Code and Codex each get a two-line plugin route as well.

Not sure you have Android CLI? Run `command -v android`. If it returns a path, it's installed.

```bash
android skills add r8-analyzer --project=.
android skills add --all
```

The top line installs one skill into the current directory. The bottom one installs them all "to directories for all detected agents", says the README.

Mind the trap. The README's note on `--all` reads: "If omitted, only the `android-cli` skill will be installed." Forget the flag and your whole pack is one skill.

In Claude Code, the pack is a plugin. Two lines add the repo as a marketplace (here's what a [Claude skills marketplace](/blog/claude-skills-marketplace) is), then install from it:

```text
/plugin marketplace add android/skills
/plugin install android-skills@android-skills
```

Prefer folders you can see? You can also [install skills in Claude Code](/blog/how-to-install-skills-in-claude-code) by hand.

Codex has its own pair:

```bash
codex plugin marketplace add android/skills
codex plugin add android-skills@android-skills
```

Hungry for more? Try the [best Codex skills](/blog/best-codex-skills).

## Where do the skills land?

With Android CLI, they land in the skill directories of every agent it detects. Two flags let you steer.

- `--agent` takes a comma-separated list of agents. The CLI docs give `gemini`, `claude` and `codex` as examples, as in `android skills add --agent=gemini edge-to-edge`.
- `--project` takes the path to a project root. The docs say it installs the skill "into the specified project directory rather than globally."

No agent directories at all, and no `--agent`? The README says the skills go to `~/.gemini/antigravity/skills`, for Gemini and Antigravity.

Android Studio is the by-hand case. Its docs tell you to download the skill from GitHub and save it in `.agents/skills` or `.android-studio/skills`, at your project root or in your home directory.

## Which Android skills are worth a look first?

The README doesn't rank them, so take this as an editorial pick.

- `edge-to-edge` migrates your Jetpack Compose app to adaptive edge-to-edge. It also fixes buttons or lists "obscured by or overlapping with the navigation bar" or status bar.
- `adaptive` makes your UI adapt to phones, tablets, foldables, laptops, desktop, TV, Auto and XR.
- `r8-analyzer` reads your build files and R8 keep rules to spot redundant and overly broad ones. Handy when you want to optimize your app's size.
- `migrate-xml-views-to-jetpack-compose` gives your agent a structured workflow for migrating an Android XML View to Jetpack Compose.
- `navigation-3` helps you install and migrate to Jetpack Navigation 3, deep links and multiple backstacks included.
- `agp-9-upgrade` upgrades a project to Android Gradle Plugin (AGP) version 9.
- `anr-audit-and-fix` audits your codebase for ANR (Application Not Responding) risks and diagnoses ANR stack dumps.
- `ios-to-android` ports or implements Android functionality from an iOS/Swift codebase.

Want the rest? `android skills list --long` lists all available skills with their descriptions.

## Can you grab just one skill with Skillpack?

The Skillpack CLI takes a single skill by its path in the repo, and a dry run shows the plan before any file moves.

On December 18, 2026, a Skillpack CLI 0.3.5 dry run of `skillpack install github:android/skills/performance/r8-analyzer --dry-run --scope project` wrote no skill files. The dry run listed where the skill would go:

- `.agents/skills/r8-analyzer`, shared
- `.codex/skills/r8-analyzer` for Codex
- `.claude/skills/r8-analyzer` for Claude Code

It also named the exact commit it would copy, starting `8e780adf`.

Then came the surprise. It listed executable files inside the skill: `scripts/analyze.py`, `scripts/convert_pb_to_json.py` and `scripts/keep_radius_pb2.py`. So a skill can carry more than a markdown file. Google's docs call that resource bundling: "Include scripts, templates, or additional documentation alongside your main SKILL.md instructions".

The output carried a label too: "WARNING: This third-party skill has not been verified by Skillpack." A promise followed: "Skillpack will only copy files; it will never run package scripts."

## What happens when a skill gets an update?

Run `android skills update` to get it. One catch: it overwrites a skill you customized, unless you renamed it.

```bash
android skills update --all
android skills update wear-compose-m3
```

The first updates all skills, the second a specific one. `android skills add` does the same job on a skill you already have: the docs say it "will update it to the latest version."

About that catch. The docs warn you: "If you customize a skill, you should rename it, or it will get overwritten when you update it using `skills add`." Rename first. Then update.

Now you know what Android skills are, how they reach your agent, where they land, which to try and what an update does. Once a few earn their spot, [create a free Skillpack workspace](/login) and share them with your whole team.

Your five minutes for today: run `android skills add --all` (with the flag!), then type "Make my app UI edge-to-edge." into your agent. It may still sound very sure of itself. The README's advice: "AI can make mistakes, so always double-check the results."

```faq
items:
  - question: "What are Android skills?"
    answer: "Android skills are Google's official instructions for coding agents, housed in the android/skills repository on GitHub. Each skill is a markdown file (SKILL.md) that provides a technical specification of a task and follows the guidance on developer.android.com. Per the README, the pack focuses on use cases and workflows where evaluations show LLMs underperform."
  - question: "Do Android skills work with Claude Code?"
    answer: "Yes, Android skills work with Claude Code. The README gives a plugin route: run /plugin marketplace add android/skills, then /plugin install android-skills@android-skills. Google's docs add that Android skills follow the agent skills open standard, so they are compatible with any AI tool that supports skills. The Android CLI docs also list claude as an example value for the --agent flag."
  - question: "Will updating overwrite a skill I changed?"
    answer: "Yes, updating will overwrite a skill you changed unless you rename it first. Google's Android skills docs say that if you customize a skill, you should rename it, or it will get overwritten when you update it using skills add. The same docs say skills add updates a skill you already have installed to the latest version."
```
