---
title: "Claude Code Compact vs Clear: What Survives Each One"
description: "Claude Code compact vs clear in plain words: what /compact keeps, what /clear resets, what reloads after auto compact, and one rule to pick between them."
slug: claude-code-compact-vs-clear
date: 2026-12-17
tags: ["Claude Code", "Commands", "Tips"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Claude Code Compact vs Clear: What Survives Each One

You're deep in a task, Claude Code summarizes the conversation on its own, and the rule you typed an hour ago is gone. That was auto compact, and it's a good reason to sort out Claude Code compact vs clear before the next summary lands.

`/compact` keeps you in the same conversation and replaces the history with a summary, which you can point at what matters. `/clear` starts a new conversation with empty context. Context is everything Claude has in front of it right now. `/clear` keeps project memory and costs nothing. The rule: same task and a long chat, type `/compact` with a focus. New task, type `/clear`.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the Claude Code docs, mainly the pages on [commands](https://code.claude.com/docs/en/commands), [the context window](https://code.claude.com/docs/en/context-window), [model configuration](https://code.claude.com/docs/en/model-config), [costs](https://code.claude.com/docs/en/costs), [memory](https://code.claude.com/docs/en/memory), [best practices](https://code.claude.com/docs/en/best-practices), [environment variables](https://code.claude.com/docs/en/env-vars) and [how Claude Code works](https://code.claude.com/docs/en/how-claude-code-works), as they stood on December 17, 2026.

## Compact or clear: which one fits right now?

Can't tell how full things are? `/context` shows what's filling the window.

```text
/context                              # see what's filling the window
/compact focus on the auth bug fix    # same task, long chat
/clear oauth-migration                # new task, name the session you're leaving
/resume                               # return to an earlier conversation
```

First case: you're still on the auth bug and the chat has gotten long. Type `/compact` plus what to keep. In the docs' words, "The summary keeps what you choose instead of what the automatic pass guesses is important."

Second case: you're switching to unrelated work. Type `/clear`. Old conversation crowds out the files you need next and costs tokens on every message, according to the docs. Add a name, as in `/clear oauth-migration`, and you label the session you're leaving, so you can come back to it later with `/resume`. Another guide covers [what a long Claude Code session costs](/blog/claude-code-cost).

There's a sneaky third case. You've corrected the same thing twice and it's still wrong. The [docs' advice](https://code.claude.com/docs/en/best-practices): `/clear` plus one new prompt that folds in what you learned "works better almost every time."

The command is picked. Next question: what survives it.

## What survives /compact, and what survives /clear?

After `/compact`, your project-root `CLAUDE.md`, auto memory and the plan reload from disk. After `/clear`, project memory stays and the old conversation waits in `/resume`.

| | `/compact` | `/clear` |
|---|---|---|
| Earlier messages | Replaced by a summary | Gone from the new conversation, back with `/resume` |
| Instructions typed only in chat | May be lost | Gone, back with `/resume` |
| Project-root `CLAUDE.md` and auto memory | Reloaded from disk | Kept (project memory) |
| Cost | A request over the whole conversation | Nothing |

After a compaction, per the docs, Claude gets back:

- Project-root `CLAUDE.md` and unscoped rules, reloaded from disk. So is auto memory. The guide to [Claude Code memory](/blog/claude-code-memory) explains both.
- The plan Claude wrote in [plan mode](/blog/claude-code-plan-mode), reloaded from disk.
- Skill descriptions, rebuilt from your current skills. The docs set a minimum Claude Code version for this one.
- Up to five of the most recently modified files Claude read or edited. Claude gets either the file's text or only its path. A `Referenced file` label means path only.
- The bodies of skills you invoked, up to a per-skill and a total token limit. Oldest dropped first.

Nested `CLAUDE.md` files in subdirectories and rules scoped to a path come back on demand.

Now the losses. The summary keeps your requests and key code snippets, but the [docs warn](https://code.claude.com/docs/en/how-claude-code-works) that "detailed instructions from early in the conversation may be lost." Did an instruction vanish after compaction? The [memory page of the docs](https://code.claude.com/docs/en/memory) lists the suspects. It was given only in conversation. Or it lives in a nested `CLAUDE.md` that hasn't reloaded yet. Or it's a path-scoped rule that hasn't matched a file since. The fix sits on the same page: "Add conversation-only instructions to CLAUDE.md to make them persist."

That covers a compact you ask for. The automatic pass works the same way, and it now runs earlier.

## Where does auto compact kick in as of December 2026?

Near 400K tokens on current models with a native 1M context window, or later in some cases. By default a session uses `auto`, an auto-compact window Anthropic tunes per model, and on those models `auto` is 400K.

You may have met the change already. A one-time prompt titled "Autocompact now defaults to 400k tokens" asks which of your native 1M models use it. Close the prompt and no setting changes, so models on `auto` compact near 400K. There's also a notice: "This session is on auto, which now autocompacts near 400k tokens instead of 1m to lower the cost of long sessions. To opt out, run /autocompact 1m."

Want a different line? `/autocompact` moves it (the docs set a minimum Claude Code version for it).

```text
/autocompact 500k    # pick your own size
/autocompact auto    # back to the window tuned for your model
/autocompact 1m      # opt out of the 400K default
```

Claude Code saves the value to your user settings and applies it to the current session. To switch the automatic pass off, set [`DISABLE_AUTO_COMPACT=1`](https://code.claude.com/docs/en/env-vars) in your environment. Manual `/compact` stays available.

## Can you tell compact what to keep?

Yes, in the command or in `CLAUDE.md`. A focus after `/compact` steers that one summary. A "Compact Instructions" section in `CLAUDE.md` is the written-down version.

The costs page of the docs shows one, in the `CLAUDE.md` at the root of your project:

```markdown
# Compact instructions

When you are using compact, please focus on test output and code changes
```

One more move from the docs: send research to a subagent, so the file contents stay in its context window. Unsure whether that job wants [a subagent or a skill](/blog/claude-code-subagents-vs-skills)? There's a guide for that.

## Why should skill authors care?

Because a skill Claude invoked comes back after compaction, and a large one comes back shorter. Large skills are truncated to fit the per-skill cap, and the oldest invoked skills are dropped once the total budget is exceeded.

Truncation keeps the start of the file. So put the most important instructions near the top of your [SKILL.md file](/blog/what-is-skill-md), as the [docs advise](https://code.claude.com/docs/en/context-window). A key rule parked at the bottom of a large skill sits where the cut happens. Persistent rules belong in `CLAUDE.md`.

Skills written that way are worth passing around. You can [share them with your whole team on Skillpack](/login).

Back to the rule that vanished. Today, open the `CLAUDE.md` at your project root and write that rule down. It reloads from disk after every compaction. Then run `/context` and pick your command. The other commands are in the [Claude Code cheat sheet](/blog/claude-code-cheat-sheet).

```faq
items:
  - question: "Should you let Claude Code auto compact?"
    answer: "Yes, as long as your important rules live in CLAUDE.md. By default a Claude Code session uses `auto`, an auto-compact window the docs say Anthropic tunes per model for the best cost and performance. The docs also warn that detailed instructions from early in the conversation may be lost. `/autocompact` with a size moves the trigger, and `DISABLE_AUTO_COMPACT=1` disables automatic compaction while manual `/compact` remains available."
  - question: "Does /clear delete the old conversation?"
    answer: "No, `/clear` does not delete the old conversation. `/clear` starts a new conversation with empty context, and the Claude Code docs say you can resume the previous conversation with `/resume`. Pass a name, as in `/clear oauth-migration`, to label the previous conversation in the `/resume` picker. The docs describe `/clear` as starting fresh on a new task while keeping project memory."
  - question: "Does /compact cost tokens?"
    answer: "Yes, `/compact` costs tokens. The Claude Code docs explain that `/compact` reads the conversation it summarizes, so compacting a large context is itself a large request, and even more so once the cache has expired. When you want a fresh start instead of continuity, the docs say `/clear` costs nothing."
```
