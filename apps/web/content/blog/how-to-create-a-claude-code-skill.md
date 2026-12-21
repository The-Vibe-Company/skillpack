---
title: "How to Create a Claude Code Skill That Actually Triggers"
description: "How to create a Claude Code skill with one SKILL.md file: folder paths, frontmatter traps like SPDX headers, manual /skill-name triggers, and testing."
slug: "how-to-create-a-claude-code-skill"
date: 2026-10-19
updated: 2026-12-21
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
tags: ["Claude Code", "Agent Skills", "SKILL.md", "Skillpack CLI"]
---

# How to Create a Claude Code Skill That Actually Triggers

*Updated December 21, 2026*

You keep retyping the same prompt into Claude Code. Stop doing that.

Here is how to create a Claude Code skill: make a folder, drop a `SKILL.md` inside, put `---` on line 1, add a `description`, and write your instructions below. Then test it by typing `/skill-name`. That's the whole recipe. The rest is fine print.

Quick disclosure: The Vibe Company builds Skillpack.

## What does a Claude Code skill need?

A skill is a folder holding a [SKILL.md file](/blog/what-is-skill-md). That file has two parts:

1. YAML frontmatter between `---` markers. It tells Claude when to use the skill.
2. Markdown content. Those are the instructions Claude follows when the skill runs.

Nice bonus: unlike CLAUDE.md content, a skill's body loads only when it's used.

## Where should your skill live?

Two spots matter, per the [Claude Code docs](https://code.claude.com/docs/en/skills). Row 2 is the one your team sees.

| Scope | Path | Loads in |
|---|---|---|
| Personal | `~/.claude/skills/<skill-name>/SKILL.md` | All your projects on this machine, not Cowork or cloud sessions |
| Project | `.claude/skills/<skill-name>/SKILL.md` | Sessions in that repository; commit it so your team gets it too |

## Which first skill should you build?

This example is copied word for word from the [Claude Code docs](https://code.claude.com/docs/en/skills). Create the folder first:

```bash
mkdir -p ~/.claude/skills/summarize-changes
```

Then save this as `~/.claude/skills/summarize-changes/SKILL.md`:

```markdown
---
description: Summarizes uncommitted changes and flags anything risky. Use when the user asks what changed, wants a commit message, or asks to review their diff.
---

## Current changes

!`git diff HEAD`

## Instructions

Summarize the changes above in two or three bullet points, then list any risks you notice such as missing error handling, hardcoded values, or tests that need updating. If the diff is empty, say there are no uncommitted changes.
```

See that `!` line with the backticked command? That's dynamic context injection. Claude Code runs `git diff HEAD` and replaces the line with its output before Claude sees the skill. Zero copy-paste.

The directory name becomes the command, so you type `/summarize-changes`. Set a `name` in the frontmatter and that becomes the command instead.

## Why does line 1 kill triggering?

Watch line 1. According to the [Claude Code docs](https://code.claude.com/docs/en/skills), Claude Code reads frontmatter only when the opening `---` is the file's first line. Otherwise it treats the whole file, `---` markers included, as skill content.

So an SPDX header above `---` breaks it. A license comment breaks it. Even one blank line breaks it. Your `description` becomes plain body text, and Claude has nothing to match against.

The fix is boring. Put `---` back on line 1.

More frontmatter gotchas from the same docs:

- **All fields are optional.** Only `description` is recommended, so Claude knows when to use the skill.
- **Lead with the key use case.** The combined `description` and `when_to_use` text gets truncated at 1,536 characters in the skill listing.
- **Spell field names exactly, hyphens included.** Claude Code ignores a field it doesn't recognize and reports no error.
- **Malformed YAML is quiet too.** Claude Code loads the body with empty metadata. `/skill-name` still works, but Claude can't match your `description`. Run with `--debug` to see the parse error.

## Who gets to pull the trigger?

By default, both you and Claude can invoke any skill. You type `/skill-name`. Claude loads it automatically when relevant.

Two frontmatter switches from the [Claude Code docs](https://code.claude.com/docs/en/skills) tighten that:

- `disable-model-invocation: true` means Claude can't invoke the skill on its own. Use it for workflows with side effects, like `/commit` or `/deploy`.
- `user-invocable: false` means only Claude can invoke it. That suits background knowledge that isn't actionable as a command.

## Is the skill really loaded?

Two checks.

1. Ask Claude `What skills are available?`.
2. Invoke it directly with `/summarize-changes`.

Missing from the list? Check line 1 again.

`skillpack skills validate` checks a skill folder locally. On December 21, 2026, Skillpack CLI 0.3.5 was run on two test folders: one `SKILL.md` with an SPDX comment above `---`, one with `---` on line 1. The first block below is the broken file's result, the second the valid one:

```text
$ skillpack skills validate broken-skill
SKILL.md needs YAML frontmatter
exit code: 5
```

```text
$ skillpack skills validate good-skill
checksum: "sha256:1bd1027a9614db7bd1d0c4046b03bac95c9d988fbe2823217c09f0ecb67d37dc"
files: 1
name: "good-skill"
serverValidation: "performed during publication"
valid: true
exit code: 0
```

The line-1 trap that Claude Code ignores silently shows up here as a hard failure. Claude Code skills also follow the Agent Skills open standard, which works across multiple AI tools, and `skillpack install <slug> --scope project` installs a skill at project scope.

## What should you read next?

Your first skill works. Now improve it.

- Prefer a helper for the drafting part? Meet the [Claude skill creator](/blog/claude-skill-creator).
- Want tighter descriptions and cleaner folders? Read the [Claude skills best practices](/blog/claude-skills-best-practices).
- Need ideas to steal? Browse these [Claude skills examples](/blog/claude-skills-examples).
- Feeling lazy? Grab something from the [best Claude Code skills](/blog/best-claude-code-skills) list.

```faq
items:
  - question: "Why did my SKILL.md stop triggering after adding an SPDX or license header?"
    answer: "The header pushed the opening `---` off line 1. Claude Code reads frontmatter only when `---` is the file's first line. Otherwise the whole file, markers included, becomes skill content. Move the opening `---` back to the very first line, with nothing above it. If the YAML itself is malformed, run with `--debug` to see the parse error."
  - question: "How do you force Claude Code to run a skill?"
    answer: "Type `/skill-name` to invoke it directly. To make a skill manual only, add `disable-model-invocation: true` so Claude can't invoke it on its own. Not sure it loaded? Ask Claude `What skills are available?`."
  - question: "Do you need Claude Code to build a skill?"
    answer: "No. A skill is a folder with a `SKILL.md` file. Claude Code skills follow the Agent Skills open standard, which works across multiple AI tools. You can also run `skillpack skills validate` to check the folder locally."
```

Got a skill worth keeping? [Log in to Skillpack](/login) and put it to work.
