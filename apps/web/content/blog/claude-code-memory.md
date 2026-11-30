---
title: "Claude Code Memory: What It Remembers and Where Skills Fit"
description: "Claude Code memory in plain words: the CLAUDE.md you write, the auto memory Claude writes, the /memory command to check and clean it, and where skills fit."
slug: claude-code-memory
date: 2026-11-30
tags: ["Claude Code", "Memory", "Agent Skills"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Claude Code Memory: What It Remembers and Where Skills Fit

Every Claude Code session starts with a fresh context window. Left alone, Claude would be a goldfish.

Two things carry knowledge across sessions. CLAUDE.md files hold instructions you write, and Claude Code loads them into every session. Auto memory holds notes Claude writes itself, based on your corrections and preferences. Type `/memory` to see both. A third drawer sits right next to them: skills, for the procedures Claude only needs sometimes.

Disclosure: Skillpack, the site you're reading, manages `SKILL.md` skill packages. It does not manage CLAUDE.md or auto memory. The facts here come from the [Claude Code memory docs](https://code.claude.com/docs/en/memory) as they stood on November 30, 2026.

## What does Claude Code remember between sessions?

Claude Code carries two things from one session to the next: your CLAUDE.md files and its own auto memory. The context window itself starts fresh.

CLAUDE.md comes in a few flavors:

- `./CLAUDE.md` or `./.claude/CLAUDE.md` is the project file. Your team shares it through source control.
- `~/.claude/CLAUDE.md` holds your personal preferences for all projects.
- `./CLAUDE.local.md` is personal and project-specific. Add it to `.gitignore`.

No file yet? Run `/init` and Claude generates a starting CLAUDE.md. If one already exists, `/init` suggests improvements.

Keep it short. The docs set a target of under 200 lines per file, because a longer file takes more context and Claude follows it less closely.

## Where does auto memory live?

Auto memory lives in a folder on your machine, at `~/.claude/projects/<project>/memory/`. The `<project>` part comes from the git repo, so all worktrees and subdirectories of one repo share one memory directory.

```text
~/.claude/projects/<project>/memory/
├── MEMORY.md           # Index, one line per memory, loaded at session start
├── user_role.md        # One memory
├── feedback_testing.md # One memory
└── ...                 # Any other topic files Claude creates
```

`MEMORY.md` is the index, and Claude Code loads it at session start. The topic files wait their turn. Claude reads them on demand.

Auto memory is machine-local. Notes on your laptop don't travel to another machine or a cloud environment.

## Which notes does Claude choose to save?

Claude saves four kinds of notes, and it's picky about all of them.

- **user**: your role, expertise and preferences.
- **feedback**: corrections, plus approaches you confirm.
- **project**: ongoing work, deadlines and decisions Claude can't derive from the code or git.
- **reference**: where to find information outside the project, like an issue tracker or a dashboard.

Plenty gets skipped. Claude leaves out what it can derive from the codebase, such as file paths or debugging fixes. Anything your CLAUDE.md already says stays out too.

Some sessions end with nothing saved at all. Claude decides based on whether a note would be useful later.

## Check and clean it in three steps

Type `/memory` and Claude Code lists your CLAUDE.md, CLAUDE.local.md and memory locations. The same screen toggles auto memory and opens the auto memory folder.

Memory files are plain markdown. Edit or delete them any time. Transcript cleanup skips them, so a file stays until you or Claude edits or deletes it.

1. Type `/memory` and pick the option that opens the auto memory folder.
2. Open `MEMORY.md`, the index: one line per memory, each with its own topic file such as `user_role.md`.
3. Stale memory? Delete its topic file and its line in `MEMORY.md`. Wrong one? Fix the topic file.

Watch the size. Only the first 200 lines or 25KB of `MEMORY.md` load at session start, whichever comes first. Anything past the limit drops off on the next load. When the index nears the limit, Claude Code reminds Claude to keep it short: one line per entry, stale entries merged or dropped.

Seeing "Saved 2 memories" or "Recalled 2 memories" mid-session? That's Claude writing to the memory folder, or reading from it.

## "Remember this" vs "add this to CLAUDE.md"

Your wording picks the drawer. Say "remember that the API tests require a local Redis instance" and Claude saves it to auto memory. The docs' other example is "always use pnpm, not npm".

Say "add this to CLAUDE.md", or edit the file through `/memory`, and the note lands in CLAUDE.md instead.

When does a note deserve CLAUDE.md? Among the signs the docs list:

- Claude makes the same mistake a second time.
- You type the same correction you typed last session.
- A new teammate would need the same context.

## Turning it off

Auto memory is on by default in local sessions, and the toggle in `/memory` switches it off. That toggle saves `autoMemoryEnabled` to `~/.claude/settings.json`.

For a single project, put this in that project's settings:

```json
{
  "autoMemoryEnabled": false
}
```

Prefer an environment variable? Set `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`.

## Is memory a rule Claude must obey?

No. CLAUDE.md and auto memory are context, not enforced configuration. To block an action regardless, the docs point to a PreToolUse hook. That's a job for [a hook](/blog/claude-code-hooks-vs-skills).

## Do subagents get your memory?

Not your main one. The main conversation's auto memory isn't loaded into [subagents](/blog/claude-code-subagents-vs-skills), except a fork. A subagent can have its own memory through the subagent `memory` field.

## Where do skills fit?

Skills hold what Claude only needs sometimes. The docs say to keep CLAUDE.md to facts Claude should hold every session: build commands, conventions, layout, "always do X" rules. Then comes the eviction notice:

> If an entry is a multi-step procedure or only matters for one part of the codebase, move it to a skill or a path-scoped rule instead.

Skills "only load when you invoke them or when Claude determines they're relevant to your prompt."

That gives you three drawers:

| Drawer | Who writes it | When it loads | What goes in |
|---|---|---|---|
| CLAUDE.md | You | Every session | Build commands, conventions, layout, "always do X" rules |
| Auto memory | Claude | `MEMORY.md` index at session start, topic files on demand | Your role and preferences, your corrections, project decisions |
| A skill |  | When you invoke it or when Claude determines it's relevant to your prompt | A multi-step procedure, or what only matters for one part of the codebase |

New to skills? Start with [what a SKILL.md file is](/blog/what-is-skill-md), then compare [CLAUDE.md vs AGENTS.md vs SKILL.md](/blog/skill-md-vs-agents-md-vs-claude-md).

```faq
items:
  - question: "Is Claude Code memory shared with my teammates?"
    answer: "Auto memory is machine-local, so teammates don't get it. A project CLAUDE.md at ./CLAUDE.md or ./.claude/CLAUDE.md is shared with the team through source control."
  - question: "Does Claude save a memory in every session?"
    answer: "Claude doesn't save something every session. It decides based on whether the information would be useful later."
```

## Next step

Open a session and type `/memory`. Read what Claude wrote about you, clear out one stale memory, then say "remember that" about one thing you're tired of repeating. Found a long procedure hiding in your CLAUDE.md? Move it to a skill, and steal ideas from the [best Claude Code skills](/blog/best-claude-code-skills). Once a skill earns its place, [save it in a Skillpack workspace](/login).
