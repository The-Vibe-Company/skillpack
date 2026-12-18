---
title: "GitHub Copilot Skills: Add Agent Skills in 5 Minutes"
description: "GitHub Copilot skills are agent skills: SKILL.md folders Copilot loads when a task fits. Where they go in VS Code, Visual Studio or the CLI, and how to add one."
slug: github-copilot-skills
date: 2026-11-23
updated: 2026-12-14
tags: ["GitHub Copilot", "Agent Skills", "SKILL.md", "Copilot CLI", "VS Code"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# GitHub Copilot Skills: Add Agent Skills in 5 Minutes

Your friend with Claude Code keeps saying "I made a skill for that." You use Copilot. Good news: you can do the exact same thing.

A GitHub Copilot skill (GitHub calls them agent skills) is a folder with a `SKILL.md` file inside. Put it in `.github/skills/` in your repo, or in `~/.copilot/skills/` for your local work. Copilot reads the description, and when your request matches, it loads the instructions. You can also call it by name with a slash. It works in the Copilot CLI, the Copilot app, the cloud agent and code review on GitHub.com, and agent mode in VS Code, Visual Studio and JetBrains IDEs, according to [GitHub's docs](https://docs.github.com/en/copilot/concepts/customizations/agent-skills). IDE support depends on your version.

Here's the 5-minute version, plus the one command to run before you install a stranger's skill.

Disclosure: Skillpack, the site you're reading, publishes and installs `SKILL.md` packages. The commands below come from the [GitHub cloud agent](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills), [Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills), [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) and [Visual Studio](https://learn.microsoft.com/en-us/visualstudio/ide/copilot-agent-skills) docs as they stood on December 14, 2026.

## Where do Copilot skills live?

In one of two places, depending on who should get the skill.

- **Project skills**, shared with everyone who clones the repo: `.github/skills/`, `.claude/skills/` or `.agents/skills/`.
- **Personal skills**, just for you, in every project: `~/.copilot/skills/` or `~/.agents/skills/`. Visual Studio also reads `~/.claude/skills/`.

Want your personal skills in the cloud agent too? Put them in `.copilot/skills` in your dotfiles repository. That covers cloud sandbox sessions. Sessions that run on GitHub Actions don't pick them up, per GitHub's docs.

Each skill gets its own subfolder, named in lowercase with hyphens. So the path looks like `.github/skills/release-notes/SKILL.md`. The file must be called `SKILL.md`. Not `skill.md`. Not `instructions.md`. Copilot is picky here, and honestly, fair.

## What goes in your first Copilot skill?

Make the folder, then the file. The frontmatter needs two fields: `name` and `description`.

```markdown
---
name: release-notes
description: Write release notes from merged pull requests. Use when asked for release notes or a changelog.
---

1. List the pull requests merged since the last tag.
2. Group them under Features, Fixes and Chores.
3. Write one plain sentence per change. No marketing words.
4. End with a "Thanks" line naming the authors.
```

The `name` should match the folder name. The `description` is the important bit, because that's what Copilot reads to decide whether your skill fits the task. Write it like a bouncer's guest list: what the skill does, and when to let it in.

Need a script? Drop it in the same folder and tell the skill when to run it. Copilot makes every file in the skill's folder available alongside the instructions.

## Two ways to call a skill in Copilot

Two ways. Let Copilot pick it on its own when your request matches the description. Or name it yourself with a slash:

```text
Use the /release-notes skill for everything merged this week.
```

In the [Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills), a few commands save you from guessing:

- `/skills list` shows what's available.
- `/skills reload` picks up a skill you just added, no restart.
- `/skills get release-notes` tells you where the skill lives.
- `/skills` on its own lets you switch a skill on or off.

Prefer the terminal? `copilot skill list` does the same outside a session.

In [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills), type `/` in chat and your skills show up next to your prompts. To see them all, or make a new one, run **Chat: Open Customizations** from the Command Palette and pick Skills. Two frontmatter switches control that menu. `disable-model-invocation: true` means "only when I ask." `user-invocable: false` hides it from the slash menu and leaves it to Copilot.

## Do Copilot skills work in Visual Studio and JetBrains?

Yes, in agent mode. [Visual Studio](https://learn.microsoft.com/en-us/visualstudio/ide/copilot-agent-skills) needs version 18.5 or later of Visual Studio 2026 and a Copilot subscription. It finds skills in your repo and your user profile on its own, and tells you in the chat when one kicks in. It reads the same folders as above. It also ships built-in .NET and Azure skills, switched off by default. Turn on the ones you want under **AI Customization**, then **Skills**.

JetBrains IDEs are on GitHub's list too. Support depends on your IDE version, so check GitHub's Copilot feature matrix before you blame your `SKILL.md`.

## Can you install a stranger's skill without regrets?

[GitHub CLI](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills) now has a `gh skill` command, in public preview, for GitHub CLI 2.90.0 or later. It searches, previews, installs and updates skills straight from GitHub repos.

```shell
gh skill search changelog
gh skill preview github/awesome-copilot documentation-writer
gh skill install github/awesome-copilot documentation-writer
```

Not sure where to look? GitHub's docs point to two collections: the community `github/awesome-copilot` repo and Anthropic's `anthropics/skills`.

Do not skip the `preview` line. [GitHub says it plainly](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills): skills are not verified by GitHub and may contain prompt injections or malicious scripts. `preview` shows you the `SKILL.md` and its files before anything lands on your disk. Reading a skill takes a minute. Cleaning up after a sketchy one takes your afternoon.

Two more habits worth stealing:

- Want a version that never moves? Add `--pin` with a tag or commit, and `gh skill update` will leave it alone.
- Be stingy with `allowed-tools: shell` in the frontmatter. It lets the skill run terminal commands without asking you first. GitHub's own warning: only do it for [skills you've read and fully trust](/blog/claude-skills-marketplace).

## Do your Claude Code skills work in Copilot?

Mostly, yes. Copilot reads `.claude/skills/` in your repo, so a project skill written for Claude Code shows up without moving anything. It's the same open `SKILL.md` format from [agentskills.io](https://agentskills.io). Personal skills are the catch. GitHub's docs list `~/.copilot/skills/` and `~/.agents/skills/` for those, so a skill that only lives in `~/.claude/skills/` may need a copy.

Same story in other tools. [Cursor](/blog/how-to-use-skills-in-cursor) and [Codex](/blog/how-to-use-skills-in-codex) read the shared format too, each with its own folders. If you want the field-by-field version, there's a full guide to [the SKILL.md format](/blog/what-is-skill-md).

Bonus for reviewers: Copilot code review on GitHub.com can use skills in `.github/skills/` when they're relevant. GitHub suggests a review-flavored folder name like `code-review` if you want it picked up reliably.

## Are these the same as Microsoft 365 Copilot skills?

No. Searching "copilot skills" also turns up skills for Microsoft 365 Copilot Chat, Microsoft's work assistant. They use the same `SKILL.md` format, but you upload them in Copilot Chat under **Agents**, then **More agents**, and Microsoft says they're [only for Microsoft Copilot (Premium) users](https://learn.microsoft.com/en-us/plugins/build-copilot-chat-skills). This page is about GitHub Copilot, the one that writes code.

## Skill or custom instructions?

Copilot also has custom instructions, like `.github/copilot-instructions.md`. GitHub's docs suggest an easy split. Instructions for things that apply to almost every task, like your own house rules (for example, "use tabs" or "tests live in `/spec`"). Skills for detailed workflows that matter some of the time, like release notes or debugging a failing GitHub Actions run.

Instructions are always in the room. Skills walk in when they're needed. That keeps Copilot's context light and your skill files short.

## Your 5-minute plan

1. Create `.github/skills/release-notes/SKILL.md`.
2. Paste the example above and tweak the steps to how your team actually works.
3. Open the Copilot CLI and run `/skills list`, or type `/` in VS Code chat.
4. Ask for this week's release notes and watch it go.

If the skill never shows up, check the folder name, the exact file name and the frontmatter first. [Why skills don't load](/blog/claude-code-skills-not-working) walks through the usual suspects. And when you want a starter pack of ready-made skills, the guide to [installing skills in Claude Code](/blog/how-to-install-skills-in-claude-code) walks through four ways to get them. The skills are plain `SKILL.md` folders, so they're not locked to one tool.

```faq
items:
  - question: "Where do I put GitHub Copilot skills?"
    answer: "Project skills go in `.github/skills/`, `.claude/skills/` or `.agents/skills/` in your repository. Personal skills go in `~/.copilot/skills/` or `~/.agents/skills/`. Each skill is its own folder with a `SKILL.md` file inside."
  - question: "How do I use a skill in GitHub Copilot?"
    answer: "Copilot loads a skill on its own when your request matches its description. You can also call it by name with a slash, for example \"Use the /release-notes skill\". In the Copilot CLI, `/skills list` shows what's available."
  - question: "Do GitHub Copilot skills work in Visual Studio?"
    answer: "Yes, in agent mode, from Visual Studio 2026 version 18.5 with a Copilot subscription. Visual Studio reads `.github/skills/`, `.claude/skills/` and `.agents/skills/` in your repo, and `~/.copilot/skills/`, `~/.claude/skills/` and `~/.agents/skills/` in your user profile."
  - question: "Are GitHub Copilot skills the same as Microsoft 365 Copilot skills?"
    answer: "No. Both use the SKILL.md format, but Microsoft 365 Copilot skills are uploaded in Copilot Chat and are only for Microsoft Copilot (Premium) users. GitHub Copilot skills live in folders like `.github/skills/` and work in the Copilot CLI, VS Code, Visual Studio, JetBrains IDEs and on GitHub.com."
  - question: "Do Claude Code skills work with GitHub Copilot?"
    answer: "Project skills do. Copilot reads `.claude/skills/` in your repository, and both tools use the same SKILL.md format. Personal skills are the catch: GitHub's docs list `~/.copilot/skills/` and `~/.agents/skills/`, so a skill that only lives in `~/.claude/skills/` may need a copy."
```
