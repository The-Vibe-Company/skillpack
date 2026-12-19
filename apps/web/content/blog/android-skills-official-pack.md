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

Your coding agent sounds very sure of itself on Android. Google's README is less sure: Android skills focus on "use cases and workflows where evaluations show LLMs underperform".

Android skills are Google's official instructions for coding agents. A skill is a markdown file (SKILL.md) for one task. With Android CLI, `android skills add --all` installs the whole pack, and Claude Code and Codex can take it as a plugin instead. Then ask for the task in plain words, such as "Make my app UI edge-to-edge."

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the [android/skills README](https://github.com/android/skills) and Google's docs for [Android skills](https://developer.android.com/tools/agents/android-skills) and [Android CLI](https://developer.android.com/tools/agents/android-cli), and Google's blog post [Inside Android Skills: Built for deprecation](https://developer.android.com/blog/posts/inside-android-skills-built-for-deprecation). Sources read on December 18, 2026.

## What are Android skills, in plain words?

They're task instructions Google publishes for coding agents, each in its own [SKILL.md file](/blog/what-is-skill-md). The README describes "AI-optimized, modular instructions" that follow the guidance on developer.android.com.

The pack is picky. Per the README, it skips "well-established areas where LLMs are already proficient", basic Jetpack Compose best practices included.

Android skills follow [the agent skills open standard](/blog/agent-skills-open-standard-vs-vendor-folders), so, in the docs' words, "they are compatible with any AI tool that supports skills."

No need to call a skill by name: the docs say the model "autonomously decides when to employ a skill".

## Which command installs Android skills?

`android skills add --all`, run with Android CLI. Claude Code and Codex each have a two-line plugin route.

To check for Android CLI, run `command -v android`; a path means it is installed.

```bash
android skills add r8-analyzer --project=.
android skills add --all
```

The top line installs one skill into the current directory. The bottom one installs them all "to directories for all detected agents", says the README.

Mind the trap. The README's note on `--all` reads: "If omitted, only the `android-cli` skill will be installed." Run `android skills add` with no skill name and no flag, and you get one skill, `android-cli`.

In Claude Code, the pack is a plugin. Two lines add the repo as a [Claude skills marketplace](/blog/claude-skills-marketplace), then install from it:

```text
/plugin marketplace add android/skills
/plugin install android-skills@android-skills
```

Codex has its own two lines:

```bash
codex plugin marketplace add android/skills
codex plugin add android-skills@android-skills
```

Whole pack or one skill? [Inside Android Skills](https://developer.android.com/blog/posts/inside-android-skills-built-for-deprecation) says that every installed skill injects 100 to 200 tokens into the baseline context of every task you start. It adds: "In most cases, hoarding basic skills is both counterproductive and expensive." So match the install to the job. One task, such as auditing your R8 keep rules? Install just that skill with `android skills add r8-analyzer --project=.`. Several Android tasks ahead? Run `android skills add --all`, knowing each installed skill adds its share to the baseline context.

Where each route lands:

| Route | Command | Where it lands |
|---|---|---|
| Android CLI, one skill | `android skills add r8-analyzer --project=.` | the current directory |
| Android CLI, whole pack | `android skills add --all` | skill directories of every detected agent |
| Android CLI, chosen agents | `android skills add --agent=gemini edge-to-edge` | skill directories of the agents you list |
| Android CLI, no agent directory and no `--agent` | `android skills add` | `~/.gemini/antigravity/skills` |
| Android Studio, by hand | download from GitHub | `.agents/skills` or `.android-studio/skills`, project root or home directory |

## Where do the skills land?

Two flags let you steer where the skills go.

- `--agent` takes a comma-separated list of agents, for example `gemini`, `claude` or `codex`, as in `android skills add --agent=gemini edge-to-edge`.
- `--project` takes the path to a project root. The docs say it installs the skill "into the specified project directory rather than globally."

With no agent directories and no `--agent`, the README says the skills go to `~/.gemini/antigravity/skills`, for Gemini and Antigravity.

In Android Studio, the docs tell you to download the skill from GitHub and save it in `.agents/skills` or `.android-studio/skills`, at your project root or in your home directory.

## Which Android skills are worth a look first?

The README doesn't rank them, so this is an editorial pick.

- `edge-to-edge` migrates your Jetpack Compose app to adaptive edge-to-edge and fixes buttons or lists "obscured by or overlapping with the navigation bar" or status bar.
- `adaptive` makes your UI adapt to phones, tablets, foldables, laptops, desktop, TV, Auto and XR.
- `r8-analyzer` reads your build files and R8 keep rules to spot redundant and overly broad ones. Use it to optimize your app's size.
- `migrate-xml-views-to-jetpack-compose` gives a structured workflow for migrating an Android XML View to Jetpack Compose.
- `navigation-3` helps install and migrate to Jetpack Navigation 3, deep links and multiple backstacks included.
- `agp-9-upgrade` upgrades a project to Android Gradle Plugin (AGP) version 9.
- `anr-audit-and-fix` audits your codebase for ANR (Application Not Responding) risks and diagnoses ANR stack dumps.
- `ios-to-android` ports or implements Android functionality from an iOS/Swift codebase.

For the rest, `android skills list --long` lists all available skills with their descriptions.

## Can you grab just one skill with Skillpack?

Yes, the Skillpack CLI installs a single skill by its repo path. On December 18, 2026, a Skillpack CLI 0.3.5 dry run of `skillpack install github:android/skills/performance/r8-analyzer --dry-run --scope project` wrote no skill files. Targets:

- `.agents/skills/r8-analyzer`, shared
- `.codex/skills/r8-analyzer` for Codex
- `.claude/skills/r8-analyzer` for Claude Code

It also named the commit it would copy, starting `8e780adf`, and listed executable files inside the skill: `scripts/analyze.py`, `scripts/convert_pb_to_json.py` and `scripts/keep_radius_pb2.py`. Google's docs call this resource bundling: "Include scripts, templates, or additional documentation alongside your main SKILL.md instructions".

The output carried a label: "WARNING: This third-party skill has not been verified by Skillpack." It added: "Skillpack will only copy files; it will never run package scripts."

## What happens when a skill gets an update?

Run `android skills update`. One catch: updating overwrites a skill you customized, unless you renamed it.

```bash
android skills update --all
android skills update wear-compose-m3
```

The first updates all skills, the second a specific one. `android skills add` does the same on an installed skill: the docs say it "will update it to the latest version."

The docs warn you: "If you customize a skill, you should rename it, or it will get overwritten when you update it using `skills add`." Rename first, then update.

Once a few skills earn their spot, [create a free Skillpack workspace](/login) and share them with your whole team.

Your five minutes for today: run `android skills add --all`, then type "Make my app UI edge-to-edge." into your agent. The README's advice: "AI can make mistakes, so always double-check the results."

```faq
items:
  - question: "What are Android skills?"
    answer: "Android skills are Google's official instructions for coding agents, housed in the android/skills repository on GitHub. Each skill is a markdown file (SKILL.md) that provides a technical specification of a task and follows the guidance on developer.android.com. Per the README, the pack focuses on use cases and workflows where evaluations show LLMs underperform."
  - question: "Do Android skills work with Claude Code?"
    answer: "Yes, Android skills work with Claude Code. The README gives a plugin route: run /plugin marketplace add android/skills, then /plugin install android-skills@android-skills. Google's docs add that Android skills follow the agent skills open standard, so they are compatible with any AI tool that supports skills. The Android CLI docs also list claude as an example value for the --agent flag."
  - question: "Will updating overwrite a skill I changed?"
    answer: "Yes, updating will overwrite a skill you changed unless you rename it first. Google's Android skills docs say that if you customize a skill, you should rename it, or it will get overwritten when you update it using skills add. The same docs say skills add updates a skill you already have installed to the latest version."
```
