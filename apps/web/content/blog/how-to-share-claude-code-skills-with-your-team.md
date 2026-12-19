---
title: "How to Share Claude Code Skills With Your Team (4 Ways)"
description: "Four ways to share Claude Code skills with your team: git repo, plugins, claude.ai sharing or provisioning, and Skillpack's lockfile for multi-agent CI."
slug: how-to-share-claude-code-skills-with-your-team
date: 2026-10-15
updated: 2026-12-18
tags: ["Claude Code", "Agent Skills", "Skillpack CLI", "Teams"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# How to Share Claude Code Skills With Your Team (4 Ways)

To share Claude Code skills with your team, pick one of four routes. Commit them to the repo's `.claude/skills/` for a single project. Ship a Claude Code plugin marketplace for Claude-only teams. Use claude.ai sharing, the org library, or provisioning on Team and Enterprise plans. Use Skillpack's Skills Hub and lockfile for multiple agents and CI.

A skill is a folder with a `SKILL.md` file and maybe a few scripts.

Sending a file is easy. Keeping everyone on the same version is the hard part. A skill pasted in Slack carries no version, so the author's fixes never reach the other copies. New to the format? Start with [What is SKILL.md?](/blog/what-is-skill-md).

## Where Claude Code loads skills from

Every sharing method lands in one of these locations, listed in the December 2026 [Claude Code docs](https://code.claude.com/docs/en/skills).

| Location | Path | Who gets it |
|---|---|---|
| Enterprise | `.claude/skills/<skill-name>/SKILL.md` in managed settings | Everyone under your organization's managed settings |
| Personal | `~/.claude/skills/<skill-name>/SKILL.md` | You, on this machine |
| Project | `.claude/skills/<skill-name>/SKILL.md` | Anyone working in the repo, once committed |
| Nested | `<subdir>/.claude/skills/<skill-name>/SKILL.md` | People working in that subdirectory |
| Additional directory | A directory passed with `--add-dir` | Sessions started with that flag |
| Plugin | `<plugin>/skills/<skill-name>/SKILL.md` | Anyone who enables the plugin, as `/plugin-name:skill-name` |
| claude.ai account | Synced skills | Sessions signed in with that account |

Cowork and cloud sessions don't read `~/.claude/skills/` on your machine; they load the skills enabled for your claude.ai account, and cloud sessions also load skills committed to the repo's `.claude/skills/`. If a shared skill doesn't show up, see [Claude Code skills not working](/blog/claude-code-skills-not-working).

## Option 1: commit skills to the repo

Put the skill in `.claude/skills/` and commit it.

```sh
mkdir -p .claude/skills/release-notes
# add SKILL.md and any scripts
git add .claude/skills/release-notes
git commit -m "Add release-notes skill"
```

Everyone who pulls the repo gets the skill, cloud sessions included, and changes go through pull requests. In a monorepo, a package can carry its own skills in `<subdir>/.claude/skills/`.

**Good for:** skills that belong to one repo, like a deploy recipe or that project's test conventions.

**Where it stops:** skills that apply to many repos. A [code review checklist](/blog/best-claude-code-skills-code-review) gets copied into every repo, and the copies drift.

## Option 2: package skills as a Claude Code plugin

A plugin bundles skills behind a `.claude-plugin/plugin.json` manifest, and it can also carry hooks, agents, and MCP configs. Not sure when you need MCP? Read [Agent Skills vs MCP](/blog/agent-skills-vs-mcp). You distribute the plugin through a marketplace, such as a git repo, and teammates add it with one command ([Claude Code docs](https://code.claude.com/docs/en/plugins/create-marketplace)):

```sh
claude plugin marketplace add <owner>/<repo>
```

**Good for:** Claude Code-only teams that want to ship a bundle, not just skills.

**Where it stops:** it only works in Claude Code. Skills get a namespace, `/plugin-name:skill-name`, and a plugin enabled only in user settings won't load in cloud sessions.

## Option 3: share, publish, or provision from claude.ai

Claude Team and Enterprise plans now offer three paths, and only the last one needs an owner.

**Share with colleagues.** Share a custom skill you created with specific people by name or email, which creates a link. Enterprise plans can also share with a group when the Share with groups toggle is on. Sharing works in chat and Cowork. Shared skills are view-only, show the owner's name, and appear grayed out until the recipient enables them. Owner updates arrive on next use. Access can be revoked anytime, and it ends automatically when someone leaves the org ([Claude Help Center](https://support.claude.com/en/articles/12512180-use-skills-in-claude)).

**Publish to org.** Click "Publish to org" to submit a skill to the organization's library. If the org requires review, you propose Available to install, Installed by default, or Required. A reviewer approves it, can change the option, and picks everyone or specific groups. Optional security scanning holds the listing until it passes, usually a few minutes. Updates go through the same review, and people stay on the approved version until then.

**Owner provisioning.** Owners open `Organization settings > Plugins & skills`, click Add, then upload a skill `.zip` with `SKILL.md` or create a skill. Two Policy tab toggles must be on: Cloud code execution and file creation, and Skills. Provisioned skills are enabled by default, though people can toggle them off ([Claude Help Center](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization)).

Owner-provisioned skills also load in Claude Code for signed-in users. Don't want that? Set `syncClaudeAiSkills` to `false` in Claude Code managed settings.

**Good for:** teams on those plans that work in chat and Cowork as much as in Claude Code.

**Where it stops:** it's tied to Claude accounts, so Codex and OpenCode users get nothing. No file in the repo records the version, which leaves CI with nothing to check.

## Option 4: a versioned Skills Hub with a lockfile

The options above leave a gap: one source of truth, numbered versions, and a lockfile in each repo. [Skillpack](https://skillpack.app) fills it. Disclosure: the author's company, The Vibe Company, builds it. Skillpack is an open-source, self-hostable Skills Hub where organization skills are shared with every member and personal skills stay with their creator. Each publication is an immutable version, and one install can target Claude Code, Codex, and OpenCode.

[Sign up on Skillpack](/login), then follow the steps below.

## Step by step: share a skill with Skillpack

These commands were verified on Skillpack CLI 0.3.5 on 2026-12-18.

### 1. Install the CLI and sign in

The CLI is a native binary for macOS, Linux, and Windows, not an npm package. Get it from the [GitHub releases](https://github.com/The-Vibe-Company/skillpack/releases), then sign in:

```sh
skillpack auth login
```

Something off? Run `skillpack doctor`.

### 2. Validate and publish to your organization

```sh
skillpack skills validate ./release-notes
skillpack skills publish ./release-notes --scope org
```

`validate` checks the package locally, and `publish --scope org` shares it with the organization. Not ready? Use `--scope personal`. `--version` sets the version yourself.

Teammates browse with `skillpack skills list` and read a skill's history with `skillpack skills versions release-notes`.

### 3. Install it into the repo

```sh
skillpack install release-notes --scope project --tools claude-code,codex,opencode
```

A project install writes the shared copy to `.agents/skills/`, then copies it to each requested agent folder, such as `.claude/skills/` for Claude Code. Why two folders? See [open standard vs vendor folders](/blog/agent-skills-open-standard-vs-vendor-folders).

It also records version, source, and sha256 checksums in `.companion/skills.lock.json`. Useful flags: `--dry-run`, `--version`, `--pin`, and `--yes`. More detail is in [how to install skills in Claude Code](/blog/how-to-install-skills-in-claude-code).

### 4. Commit the skills and the lockfile

Commit the installed skill folders and `.companion/skills.lock.json`, so every fresh clone has the skills, cloud sessions included. Don't commit temporary `.skillpack-stage-*` or `.skillpack-backup-*` files.

### 5. Check skills in CI with frozen sync

```sh
skillpack sync --frozen
```

Frozen sync verifies the committed skills against the lockfile, offline. It restores a missing copy from another verified copy in the repo. If every copy is missing, it downloads with your org credentials, or `SKILLPACK_API_KEY` in CI.

Someone edited a skill locally? Frozen sync exits 9 without modifying files or rewriting the lockfile.

After a local edit to one copy, an archived run of Skillpack CLI 0.3.5 printed this:

```text
$ skillpack sync --frozen
WARNING: This third-party skill has not been verified by Skillpack.
Source: https://github.com/anthropics/skills/tree/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/frontend-design
Commit: 2c5958ecac7cee2b583967a2c4981d0f4a75c579
Executable files: none
Its instructions may cause your agent to run commands or access your files and credentials.
Skillpack will only copy files; it will never run package scripts.
locked package drift; files and lockfile preserved
```

The command exited with code 9. For a full pipeline, read [how to check agent skills in CI](/blog/how-to-check-agent-skills-in-ci).

### 6. Ship updates through a pull request

After the author publishes a new version, preview the update in each repo, then apply it:

```sh
skillpack update --all --dry-run
skillpack update --all
```

`update` preserves local edits and pinned versions. Commit the updated skills and lockfile in a pull request, like any dependency bump.

## Which option should you pick?

| | Commit to repo | Claude Code plugin | claude.ai sharing and provisioning | Skillpack |
|---|---|---|---|---|
| Versions | Git history, per repo | Managed in the marketplace | Auto-update or reviewed updates | Immutable versions + lockfile |
| Works across repos | Copy per repo | Yes | Yes | Yes |
| Codex / OpenCode | Manual copies | No | No | Yes |
| Lockfile check in CI | No | No | No | `skillpack sync --frozen` |
| Needs | Nothing | Marketplace repo | Claude Team or Enterprise | Skillpack account |

A simple rule: one repo on Claude Code only, commit to `.claude/skills/`. Many repos, several agents, and CI that must verify versions call for a Skills Hub like Skillpack. You can mix routes. Start with the instructions people already repeat in code review, like the review checklist and runbooks.

## FAQ

```faq
items:
  - question: "What is the best tool to share Claude Code skills with my team?"
    answer: "It depends on scope. For one repo, commit skills to `.claude/skills/`. For Claude Code-only teams that also ship hooks, use a plugin marketplace. On Claude Team or Enterprise plans, use claude.ai sharing or the org library. For several repos, several agents, and CI checks, use Skillpack with its lockfile."
  - question: "Can I share a Claude skill with a colleague without an admin?"
    answer: "Yes, on Claude Team and Enterprise plans. Share a custom skill you created with specific colleagues by name or email. Group sharing is Enterprise only. The skill is view-only and grayed out until the recipient enables it. Updates arrive on next use, and you can revoke access anytime."
  - question: "Do shared skills work in Cowork and Claude Code cloud sessions?"
    answer: "Only some do. Cowork and cloud sessions don't read `~/.claude/skills/` on your machine. They load skills enabled for your claude.ai account, and cloud sessions also load skills committed to the repo's `.claude/skills/`. Plugins enabled only in user settings don't load in cloud sessions."
  - question: "Can one shared skill work in Claude Code, Codex, and OpenCode?"
    answer: "Yes, with Skillpack. Run `skillpack install <slug> --scope project --tools claude-code,codex,opencode`. The shared copy goes to `.agents/skills/`, and each requested agent folder gets a copy, such as `.claude/skills/` for Claude Code. Version, source, and sha256 checksums land in `.companion/skills.lock.json`, which you commit."
  - question: "What happens in CI if someone edits a shared skill locally?"
    answer: "`skillpack sync --frozen` verifies the committed skills against `.companion/skills.lock.json` offline. On local drift it exits with code 9, without modifying files or rewriting the lockfile. Missing copies are restored from another verified copy in the repo, or downloaded with `SKILLPACK_API_KEY`."
```

Done pasting skills into Slack? [Create your Skillpack account](/login) and publish your first skill.
