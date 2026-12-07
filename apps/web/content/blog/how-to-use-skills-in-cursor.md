---
title: "Cursor Skills (Now Grok Build): Find, Install and Create"
description: "Cursor skills, now under the Grok Build name: which folders hold SKILL.md, calling a skill with /, where to find good ones, and fixes when one won't load."
slug: how-to-use-skills-in-cursor
date: 2026-10-23
updated: 2026-12-07
tags: ["Cursor", "Agent Skills", "SKILL.md", "Skillpack CLI"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Cursor Skills (Now Grok Build): Find, Install and Create

A Cursor skill is a folder with a `SKILL.md` file that teaches Cursor's agent one workflow, like deploying to staging. It lives in `.agents/skills` or `.cursor/skills`, in your repo or your home folder. Type `/` and its name to call it, or let the agent pick. Cursor is now called Grok Build, and skills work the same.

Skills landed in Cursor [version 2.4](https://cursor.com/changelog/2-4), released on 22 January 2026, for both the editor and the CLI. The docs now live on [docs.grok.com](https://docs.grok.com/build/agents-window/skills), and the old cursor.com address redirects there. The Skillpack commands ran on Skillpack CLI 0.3.5 on 23 October 2026, with a fresh dry run of the install command on 7 December 2026.

```takeaways
title: Key Takeaways
items:
  - lead: "Cursor is now Grok Build, and your skill folders stayed put."
    text: "Project skills live in .agents/skills or .cursor/skills. Personal ones go in ~/.agents/skills or ~/.cursor/skills."
  - lead: "Cursor also reads Claude Code and Codex folders."
    text: ".claude/skills and .codex/skills are loaded for compatibility, so existing skills usually work as they are."
  - lead: "Call a skill with / or let the agent choose."
    text: "Set disable-model-invocation: true when a skill should only run on demand."
  - lead: "Use a rule for a short instruction."
    text: "Use a skill for a step-by-step procedure the agent loads when needed."
  - lead: "Only ~/.cursor/skills syncs to Cloud Agents."
    text: "Agents started from Slack or GitHub no longer load personal skills, so commit team skills to the repo."
```

## What is a Cursor skill?

A Cursor skill packages instructions, plus optional scripts and reference files, so the agent runs a workflow the same way every time. Cursor follows the open [Agent Skills standard](https://agentskills.io), the same `SKILL.md` format Claude Code and Codex use. New to the format? [What is SKILL.md?](/blog/what-is-skill-md) walks through it field by field.

```text
.cursor/skills/deploy-app/
  SKILL.md          # required: name, description, instructions
  scripts/          # optional: code the agent can run
  references/       # optional: longer docs read on demand
  assets/           # optional: templates, config files
```

Skills are cheap to keep around. At startup the agent sees the list of available skills and their descriptions, and it reads the full instructions only when a skill looks relevant.

## Is Cursor now Grok Build?

Yes. Since 30 November 2026, Cursor is the Grok Build desktop app. SpaceX completed its acquisition of Cursor in August, and the new name followed. The [news post](https://grok.com/news/cursor-is-now-grok-build) says the core app experience is unchanged: the IDE, your agent sessions and third-party models all work as they did before. Your skill folders stayed put too.

The new part is the terminal. The Grok Build TUI, the companion terminal product, reads different folders: `./.grok/skills/`, `~/.grok/skills/` and `~/.agents/skills/`. The docs say `~/.agents/skills/` is the only directory both read. Want a skill in the app and in the terminal? Put it there.

## Where does Cursor look for skills?

Cursor looks in four main folders, two in your project and two in your home directory:

| Location | Scope |
|---|---|
| `.agents/skills/` | Project |
| `.cursor/skills/` | Project |
| `~/.agents/skills/` | You, on this machine |
| `~/.cursor/skills/` | You, on this machine |

For compatibility, Cursor also loads `.claude/skills/`, `.codex/skills/`, `~/.claude/skills/` and `~/.codex/skills/`. A repo already set up for Claude Code or Codex hands Cursor its skills for free. Sharing a repo with Codex? Keep skills in `.agents/skills`, which the [Codex skills guide](/blog/how-to-use-skills-in-codex) covers from the other side.

Three details save time:

- **Category folders are fine.** Cursor walks the skills folder recursively. `.cursor/skills/shipping/land-it/SKILL.md` works, and the skill takes its name from the `land-it` folder.
- **Monorepos get scoping for free.** Skills in a `.cursor/skills/` or `.agents/skills/` folder inside `apps/web/` only surface when the agent works on files under `apps/web/`.
- **The name must match the folder.** The `name` field takes lowercase letters, numbers and hyphens, and has to equal the parent folder name.

## Three ways to use a skill in Cursor

A skill runs in one of three ways:

1. **The agent picks it.** If your request matches a skill's description, the agent loads it on its own.
2. **You call it with `/`.** Type `/` in Agent chat and search for the skill name, for example `/deploy-app`. The skill applies to that one message.
3. **You keep it on.** Use the skill as a Custom Mode (Option+Enter on Mac, Alt+Enter on Windows) and it stays active for the whole session.

You can also type `@` and select a skill to attach it as context.

Got a skill with side effects, like a deploy or a database migration? Add `disable-model-invocation: true` to its frontmatter. It then behaves like an old-style slash command and waits for your call.

### Built-in skills

Cursor ships a small set of its own skills, right next to yours. Two are worth knowing on day one:

- `/create-skill` writes a new skill for you, folder and `SKILL.md` included.
- `/migrate-to-skills` converts eligible dynamic rules and slash commands into skills.

A few more, as the docs describe them:

- `/review` selects and runs the appropriate code-review agent.
- `/review-security` reviews code for security vulnerabilities.
- `/loop` runs a prompt or skill repeatedly at a specified interval.

## What's the quickest way to create a Cursor skill?

The quickest way is `/create-skill`: type it and describe what you want. The built-in skill walks you through naming, structuring and saving it.

Prefer doing it by hand? That takes two minutes. Create `.cursor/skills/release-notes/SKILL.md`:

```md
---
name: release-notes
description: Write user-facing release notes from merged pull requests. Use when asked for release notes, a changelog entry or "what shipped". Do not use for commit messages.
paths: "CHANGELOG.md, docs/releases/**"
---

1. List PRs merged since the last tag with `git log --merges <last-tag>..HEAD`.
2. Group them under New, Improved and Fixed. Skip refactors and dependency bumps.
3. Write one plain sentence per change, from the user's point of view.
```

Only `name` and `description` are required. The agent reads the description to decide whether the skill fits, so say what the skill does, when to use it and when to skip it. `paths` is an optional Cursor field: the skill only surfaces when the agent reads or edits matching files.

Test it twice. Ask something that should match, like "what shipped this week?". Then call `/release-notes` directly. If only the explicit call works, rewrite the description. The [step-by-step guide to creating a skill](/blog/how-to-create-a-claude-code-skill) goes further on testing, scripts and reference files.

## Cursor skills vs rules vs commands

Cursor has several ways to give the agent instructions, and they overlap. This table is built from the skills and [rules](https://docs.grok.com/build/agents-window/rules) docs:

| | What it is | Loaded when | Best for |
|---|---|---|---|
| Project rule | `.mdc` file in `.cursor/rules` | Always, on matching files, when relevant, or when @-mentioned | Short guidelines and constraints |
| `AGENTS.md` | Plain Markdown file in the repo | Always, for its folder | Simple project instructions |
| Skill | Folder with `SKILL.md` | When relevant, or when you call it | Multi-step, repeatable procedures |
| Slash command | Older prompt shortcut | Only when you call it | Now covered by skills with `disable-model-invocation: true` |

Mind the extension. Project rules must use `.mdc`, and a plain `.md` file in `.cursor/rules` [is ignored](https://docs.grok.com/build/agents-window/rules#rule-file-structure).

The rule of thumb from [the skills help page](https://docs.grok.com/build/agents-window/help/customization/skills#when-should-i-use-skills-instead-of-rules): use a rule when a short instruction is enough, and a skill when the agent needs a detailed, repeatable process. "Use TypeScript for all new files" is a rule. "Deploy to staging: run tests, build, deploy, verify" is a skill. [Cursor rules vs skills](/blog/cursor-rules-vs-skills) has the full comparison.

Need live data from an issue tracker or a database? Pair the skill with an MCP server. [Agent skills vs MCP](/blog/agent-skills-vs-mcp) explains that split.

## Where do you find good Cursor skills?

Start with what's already installed, then browse plugins and skills written for Claude Code.

- **Built-in skills.** Type `/` and look. They're already there.
- **The Marketplace.** The [Cursor Marketplace](https://cursor.com/marketplace) lists official plugins, and skills arrive with the plugin you install. The official [Obsidian skills](/blog/obsidian-skills) pack, for example, ships as the Obsidian plugin there.
- **Claude Code skills.** They usually work as they are, because Cursor reads `.claude/skills`. The [list of the best Claude Code skills](/blog/best-claude-code-skills) is a good place to look.

## Can you install Cursor skills from GitHub?

Yes, with a detour. The docs say skills aren't imported on their own, which leaves three options.

### 1. Copy the folder

Copy the skill folder into `.cursor/skills/` or `.agents/skills/` in your repo, or into `~/.cursor/skills/` for yourself. Simple, and it works offline. The catch: nothing tells you when the original changes.

### 2. Install a plugin

This is Cursor's official route for GitHub skills. The author packages the skills in a [plugin](https://docs.grok.com/build/agents-window/plugins) and publishes it through a marketplace, so the repository needs a `.cursor-plugin/marketplace.json`. Check for that file first. Then import the repository in Customize with From GitHub Repository, or add it as a team marketplace, and install the plugin. The skills arrive with it.

### 3. Install with the Skillpack CLI

Skillpack is made by the team behind this blog, so weigh this section accordingly. It installs a skill from any public GitHub folder and records the exact commit in a lockfile.

Skillpack has no Cursor target by name. Pass `--tools cursor` and it returns "unknown coding tool". No drama. Cursor reads `.agents/skills`, which Skillpack writes for OpenCode, so a Cursor-only project uses `--tools opencode`:

```sh
skillpack install github:anthropics/skills/skills/frontend-design \
  --scope project --tools opencode
```

Before writing anything, the CLI shows the commit, lists executable files and asks you to confirm. Skillpack only copies files and never runs a skill's scripts. In a test repo, that command produced:

```text
.agents/skills/frontend-design/   # what Cursor reads
.companion/skills.lock.json       # source, commit and checksums
```

Commit both. A teammate or CI job then runs `skillpack sync --frozen`, which checks the copies against the lock.

```cta
title: "One skill, every agent your team uses"
text: "Create a free Skillpack workspace to publish your team's skills and install the same pinned version in Cursor, Claude Code and Codex, on every laptop and in CI."
primary: { label: "Create a free Skillpack workspace", href: /login }
secondary: { label: "How to share skills with your team", href: /blog/how-to-share-claude-code-skills-with-your-team }
```

## Skills in Cloud Agents and across your team

Local and cloud play by different rules, and it catches people out.

- **Project skills** go wherever the repo goes, including Cloud Agents and automations. That's the safest home for team skills.
- **Personal skills** in `~/.cursor/skills/` stay on your machine until you turn on Sync Skills for Cloud Agents (Settings, then Agents). Synced skills stay private to you.
- **`~/.agents/skills/`** never syncs.

On Teams and Enterprise plans, admins can switch sync off for everyone. Those plans also let you publish a personal skill to your team marketplace. Open it in Customize, then Skills, and choose Publish. Teammates install it from there, and Cursor stores a copy in a repository hosted for your team.

One change landed on 7 December 2026. Per the [changelog](https://cursor.com/changelog), agents started from shared surfaces like Slack, Microsoft Teams, Linear, GitHub and Jira no longer load personal skills, personal secrets or personal files. Its advice: move any workflow that depends on them to team-level or environment-level configuration. So a skill your team calls from Slack belongs in the repo or in team config.

## Troubleshooting: my Cursor skill doesn't show up

Check these in order:

1. **Wrong folder.** The skill needs its own subfolder in one of the folders above, with a file named exactly `SKILL.md`.
2. **Name mismatch.** The `name` field must match the folder name.
3. **Missing frontmatter.** `name` and `description` go between `---` lines at the top of the file.
4. **Scoped away.** A `paths` field, or a skill in a nested folder, only surfaces for matching files.
5. **Manual only.** With `disable-model-invocation: true` the agent never picks it on its own. Call it with `/`.
6. **Missing in Cloud Agents.** Skills in `~/.agents/skills` or unsynced `~/.cursor/skills` don't reach the cloud. Commit the skill to the repo.
7. **Missing in Slack or shared agents.** Agents started from shared surfaces like Slack or GitHub no longer load personal skills. Put the skill in the repo or in team config.
8. **Never triggers.** Rewrite the description with the words you actually type, then test again.

Still stuck? Open Customize in the sidebar and go to Skills. It shows what Cursor found.

```faq
items:
  - question: "Where are Cursor skills stored?"
    answer: "Project skills go in `.agents/skills/` or `.cursor/skills/` in your repo. Personal skills go in `~/.agents/skills/` or `~/.cursor/skills/`. Cursor also loads `.claude/skills/`, `.codex/skills/` and their home-directory versions for compatibility."
  - question: "How do I use a skill in Cursor?"
    answer: "Type `/` in Agent chat and pick the skill, or type `@` to attach it as context. The agent can also load a skill on its own when your request matches its description. To keep a skill on for a whole session, use it as a Custom Mode."
  - question: "How do I create a skill in Cursor?"
    answer: "Type `/create-skill` and describe what you want, or create a folder in `.cursor/skills/` with a `SKILL.md` file. The file needs `name` and `description` frontmatter, followed by the instructions."
  - question: "What is the difference between Cursor rules and skills?"
    answer: "Rules are short guidelines added to the agent's context always, for matching files, or when relevant. Skills are detailed procedures loaded only when needed or when you call them. Use a rule for a constraint, a skill for a repeatable workflow."
  - question: "Where can I find good Cursor skills?"
    answer: "Start with the skills Cursor ships, like `/create-skill` and `/review`. Then check the Cursor Marketplace, where skills arrive with plugins such as the official Obsidian plugin. Skills written for Claude Code usually work in Cursor too."
  - question: "Do Claude Code skills work in Cursor?"
    answer: "Usually yes. Cursor reads `.claude/skills/` and `~/.claude/skills/` for compatibility, so skills written to the shared SKILL.md format work without changes."
  - question: "How do I install a skill from GitHub in Cursor?"
    answer: "Cursor doesn't import skills from a repo on their own. Copy the folder into `.cursor/skills/` or `.agents/skills/`, install it as a plugin if the repo has a `.cursor-plugin/marketplace.json`, or use a CLI such as Skillpack: `skillpack install github:owner/repo/path --scope project --tools opencode` writes it to `.agents/skills`."
  - question: "Do my local skills work in Cursor Cloud Agents?"
    answer: "Only if they are in the repo or synced. Turn on Sync Skills for Cloud Agents to sync `~/.cursor/skills/`. Skills in `~/.agents/skills/` are not copied to Cloud Agents."
  - question: "Is Cursor the same as Grok Build now?"
    answer: "Yes. Since 30 November 2026, Cursor is the Grok Build desktop app, and the news post says the core app experience is unchanged. Cursor skills still live in `.agents/skills/` and `.cursor/skills/`. The Grok Build TUI, the terminal product, reads `./.grok/skills/` and `~/.grok/skills/`. The docs say `~/.agents/skills/` is the only directory both read."
  - question: "Why doesn't my personal skill load when I mention the agent in Slack?"
    answer: "Agents started from shared surfaces like Slack, Microsoft Teams, Linear, GitHub and Jira no longer load personal skills, per the 7 December 2026 changelog. The changelog says to move any workflow that depends on them to team-level or environment-level configuration, so commit the skill to the repo."
```

## Next step

Pick the instruction you paste into Cursor most often and turn it into a skill in `.agents/skills` today. Want it in the Grok Build terminal too? Put it in `~/.agents/skills`, the folder both read.

Sources: the Grok Build docs on docs.grok.com and the Grok news post, read on 7 December 2026, plus Skillpack CLI 0.3.5 runs from 23 October and 7 December 2026.
