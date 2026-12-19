---
title: "Claude Code Skills vs Slash Commands: Just Write a Skill"
description: "Custom slash commands are now skills in Claude Code. See when a plugin is worth it, where to find one and the exact command that installs it."
slug: claude-code-skills-vs-slash-commands
date: 2026-10-29
updated: 2026-12-17
tags: ["Claude Code", "Agent Skills", "Slash commands", "Plugins"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Claude Code Skills vs Slash Commands: Just Write a Skill

Short answer: write a skill. Custom slash commands were merged into skills, so `.claude/commands/deploy.md` and `.claude/skills/deploy/SKILL.md` both give you `/deploy`, and your old command files keep working. You can type a skill yourself, and Claude can load it on its own unless you set `disable-model-invocation: true`. A plugin is packaging, for when a second repo needs the same setup.

```takeaways
title: Key Takeaways
items:
  - lead: "Commands became skills"
    text: "A file in .claude/commands/ and a skill in .claude/skills/ both create /name. Old command files keep working."
  - lead: "Skills win on features"
    text: "A skill folder can carry scripts and reference files, and lets you choose whether Claude or only you can invoke it."
  - lead: "Same name, skill wins"
    text: "If a skill and a command share a name, Claude Code runs the skill."
  - lead: "Plugins are packaging"
    text: "Use one to bundle several components, install them in many repos or publish versioned releases. Plugin skills run as /plugin-name:skill-name."
  - lead: "Codex and Grok Build went the same way"
    text: "Codex deprecated custom prompts in favor of skills. Grok Build (formerly Cursor) ships /migrate-to-skills in 2.4 to convert slash commands."
```

## The four things people call "slash commands"

Type `/` in Claude Code and you see a mix of things that look the same but are built differently. The [commands reference](https://code.claude.com/docs/en/commands) splits them into built-in commands, whose behavior is coded into the CLI, and bundled skills, which are prompts handed to Claude like the skills you write yourself. The [Claude Code cheat sheet](/blog/claude-code-cheat-sheet) covers the built-in ones.

| What you type | What it is | Where it lives | Can you edit it? |
| :- | :- | :- | :- |
| `/help`, `/compact`, `/usage` | Built-in command | Inside the Claude Code CLI | No. A skill with the same name can replace it in a local terminal session |
| `/code-review`, `/batch` | Bundled skill | Shipped with Claude Code | No, but a skill with the same name replaces it |
| `/deploy` from `.claude/commands/deploy.md` | Legacy custom command | One Markdown file | Yes |
| `/deploy` from `.claude/skills/deploy/SKILL.md` | Skill | A folder with `SKILL.md` and optional files | Yes |
| `/my-plugin:review` | Skill inside a plugin | `my-plugin/skills/review/SKILL.md` | Yes, in the plugin source |

The last three rows are the ones you write yourself.

## Skill vs custom slash command

The skills page says existing `.claude/commands/` files keep working. Skills add optional features on top.

| | Custom command (`.claude/commands/`) | Skill (`.claude/skills/`) |
| :- | :- | :- |
| Creates `/name` | Yes | Yes |
| Frontmatter | Same fields, except `name` and `paths` | Full set, including `name` and `paths` |
| Supporting files (scripts, templates, references) | No, one file | Yes, anything in the folder |
| Claude can load it on its own when relevant | Yes, unless disabled | Yes, unless disabled |
| Manual-only mode | `disable-model-invocation: true` | `disable-model-invocation: true` |
| Claude-only mode (hidden from the `/` menu) | `user-invocable: false` | `user-invocable: false` |
| Wins a name clash | No | Yes |
| Portable to other agents | Claude Code only | `SKILL.md` follows the open [Agent Skills](https://agentskills.io) format |
| Subfolders | Namespaced: `commands/frontend/component.md` gives `/frontend:component` | One folder per skill |

Two rows matter most. With supporting files, a deploy skill can ship its script and a checklist next to `SKILL.md`, and Claude reads them only when needed. Portability matters if anyone on your team also uses Codex or Grok Build (formerly Cursor), because both read `SKILL.md` folders and neither reads `.claude/commands/`.

### When a plain command file is still fine

Keep a command file if it's a short personal prompt, you only use Claude Code, and you have no files to bundle. For new work, the skills docs say to prefer a skill.

## Who invokes it: the setting that replaces "command vs skill"

The old mental model was "a command is something I type, a skill is something Claude picks up." With the merge, that choice moved into two frontmatter fields. This table is from the [skills docs](https://code.claude.com/docs/en/skills):

| Frontmatter | You can invoke | Claude can invoke | Context cost |
| :- | :- | :- | :- |
| (default) | Yes | Yes | Description always in context |
| `disable-model-invocation: true` | Yes | Not on its own | Description not in context |
| `user-invocable: false` | No | Yes | Description always in context |

Use `disable-model-invocation: true` for anything with side effects, like committing, deploying or posting a message. You decide when it runs, and it costs nothing in context until you type it. Use `user-invocable: false` for background knowledge, such as how a legacy system works, that Claude should apply but nobody should run as a command.

## Where CLAUDE.md fits

CLAUDE.md holds what Claude should always know. The [features overview](https://code.claude.com/docs/en/features-overview) says it loads every session automatically and suits "always do X" rules, but it can't trigger a workflow. A skill loads on demand and can run as `/name`. The docs' rule of thumb is short. Keep CLAUDE.md under 200 lines and move reference content to skills. More in [SKILL.md vs AGENTS.md vs CLAUDE.md](/blog/skill-md-vs-agents-md-vs-claude-md).

## When a plugin is worth it

A plugin is a directory with a manifest at `.claude-plugin/plugin.json` and components such as `skills/`, `agents/` (see [Claude Code subagents vs skills](/blog/claude-code-subagents-vs-skills)), `hooks/` and `.mcp.json`. The [plugins overview](https://code.claude.com/docs/en/plugins) notes that skills, subagents, [hooks](/blog/claude-code-hooks-vs-skills) and [MCP servers](/blog/agent-skills-vs-mcp) all work on their own without one. The [features overview](https://code.claude.com/docs/en/features-overview) gives the trigger: a second repository needs the same setup.

| Your situation | Use |
| :- | :- |
| You keep typing the same prompt in one repo | A skill in `.claude/skills/` |
| You want it in every project on your machine | A skill in `~/.claude/skills/` |
| One skill, shared with the team through the repo | A project skill, committed |
| Several skills plus a hook, a subagent or an MCP server that belong together | A plugin |
| The same setup in many repos, with versioned updates | A plugin from a marketplace |

Plugins come with costs that a project skill doesn't have. An enabled plugin is part of every session. For each skill, agent and command Claude can invoke on its own, the name and description sit in context on every turn, even in sessions where nothing from the plugin runs. The full text loads only when it's used. Its MCP servers run and its hooks fire. And whatever it runs, it runs as you.

### Find and install a plugin

Claude Code adds Anthropic's official marketplace for you the first time you start an interactive terminal session, so this line [installs](https://code.claude.com/docs/en/plugins/install#install-a-plugin) Anthropic's `commit-commands` plugin (laid out in the next section):

```text
/plugin install commit-commands@claude-plugins-official
```

The docs set a minimum Claude Code version for this command. That installs at user scope: every project on this machine, saved in `~/.claude/settings.json`. Project scope lives in `.claude/settings.json`, which you commit. Committing turns the plugin on for collaborators, but each one still runs the install once per clone. Local scope is you, in this repo only (`.claude/settings.local.json`).

On [claude.com/marketplace](https://claude.com/marketplace), a plugin's Claude Code button copies `claude plugin install <name>@claude-plugins-official`. Other marketplaces have to be added first. For plugins in Anthropic's official marketplace, check the Context cost estimate in the Marketplaces tab of `/plugin` before installing. For a plugin you're building, load its folder with `--plugin-dir`.

### A real example: Anthropic's commit-commands plugin

A clone of Anthropic's [claude-plugins-official](https://github.com/anthropics/claude-plugins-official) marketplace (commit `03ee161`) shows how a published plugin is laid out. `plugins/commit-commands` contains only a `plugin.json` manifest and a `commands/` folder with three files: `commit.md`, `commit-push-pr.md` and `clean_gone.md`. So it's a plugin built entirely from legacy command files. The same repo's `example-plugin` ships one command both ways, as `commands/example-command.md` and as `skills/example-command/SKILL.md`, and states that the two are functionally identical, with only the file layout differing.

## Migrate a command to a skill in four steps

Here is `commit.md` from that plugin moved into a skill in a scratch repo.

1. Create the folder: `.claude/skills/commit/`.
2. Move the file to `.claude/skills/commit/SKILL.md`.
3. Add `name` and a specific `description` to the frontmatter. Keep `allowed-tools` as it was.
4. Add `disable-model-invocation: true` if the command has side effects. A commit does, so the test skill has it.

```yaml
---
name: commit
description: Create a git commit from the current changes
disable-model-invocation: true
allowed-tools: Bash(git add:*), Bash(git status:*), Bash(git commit:*)
---
```

The body, including its `!` lines that inject `git status`, `git diff HEAD`, the branch and recent commits, stayed the same. You still type `/commit`.

The Skillpack CLI then checked both layouts. Every command below ran with Skillpack CLI 0.3.5 on 17 December 2026.

```sh
skillpack skills validate .claude/skills/commit
# valid: true, name "commit", files: 1, exit 0

skillpack skills validate .claude/commands
# "SKILL.md is missing or oversized", exit 5
```

A skill inside a plugin is still a plain `SKILL.md` folder, so you can take it without the plugin. A plugin made only of command files can't be taken that way:

```sh
skillpack install github:anthropics/claude-plugins-official/plugins/frontend-design/skills/frontend-design \
  --scope project --tools claude-code,codex --dry-run
# targets .agents/skills, .claude/skills and .codex/skills, pinned to commit 03ee161, exit 0

skillpack install github:anthropics/claude-plugins-official/plugins/commit-commands \
  --scope project --tools claude-code --dry-run
# "SKILL.md is missing or oversized", exit 5
```

Tools built around the Agent Skills format expect a `SKILL.md` folder, so a bare command file can't be validated, versioned or installed as a skill. Claude Code itself wasn't run in this test, so the invocation behavior above comes from the docs.

To write one from scratch, see [How to create a Claude Code skill](/blog/how-to-create-a-claude-code-skill). For the format, see [What is SKILL.md?](/blog/what-is-skill-md).

```cta
title: "Keep every skill versioned in one place"
text: "Create a free Skillpack workspace to store your team's SKILL.md folders with versions and checksums, then install them into Claude Code and Codex with one command."
primary: { label: "Create a free Skillpack workspace", href: /login }
secondary: { label: "Read the SKILL.md guide", href: /blog/what-is-skill-md }
```

## What about Codex and Cursor?

Codex and Grok Build ([formerly Cursor](https://grok.com/news/cursor-is-now-grok-build)) both moved in the same direction as Claude Code.

| | Old way | Current way | Source |
| :- | :- | :- | :- |
| Claude Code | `.claude/commands/*.md` | Skills in `.claude/skills/`, plugins to package them | [Claude Code skills](https://code.claude.com/docs/en/skills) |
| Codex | Custom prompts in `~/.codex/prompts/`, run as `/prompts:name` | Skills. Custom prompts are marked deprecated | [Codex custom prompts](https://developers.openai.com/codex/custom-prompts) |
| Grok Build (formerly Cursor) | Slash commands | Skills. `/migrate-to-skills` converts commands to skills with `disable-model-invocation: true` | [Grok Build skills](https://cursor.com/docs/skills) |

Codex's docs give the reason: custom prompts need explicit invocation and live in your local Codex home folder, so they aren't shared through the repository. Skills can be invoked explicitly or implicitly and can live in the repo. Grok Build's docs describe `disable-model-invocation: true` as the way to make a skill behave like a traditional slash command. More detail in [How to use skills in Codex](/blog/how-to-use-skills-in-codex).

## Common mistakes

- **Writing new commands in `.claude/commands/`.** They work, but they can't carry files.
- **Leaving side-effect skills auto-invocable.** Without `disable-model-invocation: true`, Claude decides when `/deploy` runs.
- **Editing the old command file after a migration.** The skill wins the name clash, so delete the old file.

```faq
items:
  - question: "Are slash commands the same as skills in Claude Code?"
    answer: "Custom slash commands have been merged into skills. A file at .claude/commands/deploy.md and a skill at .claude/skills/deploy/SKILL.md both create /deploy and work the same way. Skills add supporting files and frontmatter fields such as name and paths."
  - question: "Do my existing .claude/commands files still work?"
    answer: "Yes. The Claude Code docs say existing command files keep working. You only need to move one when you want to add supporting files or share it with other agents."
  - question: "What happens if a skill and a command have the same name?"
    answer: "The skill runs. Plugin skills don't clash with yours because they are namespaced as /plugin-name:skill-name."
  - question: "How do I make a skill run only when I type it?"
    answer: "Add disable-model-invocation: true to its frontmatter. Claude won't load it on its own, and its description stays out of context until you invoke it."
  - question: "When should I use a plugin instead of a skill?"
    answer: "When you want several skills, subagents, hooks or MCP servers installed as one unit, reused across repositories, or published with versioned updates. A single skill works fine on its own."
  - question: "Do plugins cost context?"
    answer: "An enabled plugin adds the name and description of each skill, agent and command Claude can invoke on its own to context on every turn, even in sessions where you don't use it. The full text loads only when used. Its MCP servers and hooks also run."
  - question: "What replaced custom prompts in Codex?"
    answer: "Skills. OpenAI's Codex docs mark custom prompts as deprecated and point to skills for reusable instructions that can be shared through the repository."
```

## Next step

Pick one command you type every week, move it into `.claude/skills/<name>/SKILL.md`, and add `disable-model-invocation: true` if it changes anything. When the team needs the same skills in every repo, [create a free Skillpack workspace](/login) to version them and install them in each agent with one command.
