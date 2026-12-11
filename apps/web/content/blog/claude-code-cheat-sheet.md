---
title: "Claude Code Cheat Sheet: The Commands a Casual User Needs"
description: "Claude Code cheat sheet for casual users: the short list of commands worth knowing, grouped by the moment you need them, with the fine print included."
slug: claude-code-cheat-sheet
date: 2026-12-11
tags: ["Claude Code", "Commands", "Tips"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Claude Code Cheat Sheet: The Commands a Casual User Needs

This Claude Code cheat sheet fits on one page, which is more than you can say for the menu you get when you type `/`. That menu is long, and you came for a short list.

So here it is. `/clear` starts a fresh conversation and `/compact` shrinks a long one. `/context` shows what is filling Claude's head. `/plan` gets you into plan mode, `/rewind` takes you back, and `/btw` asks a side question without derailing the work. `Esc` stops Claude mid-turn. The selection is this article's pick for casual users, so treat it as an opinion. Keep the page open and match the command to the moment.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the Claude Code docs pages [Commands](https://code.claude.com/docs/en/commands), [Interactive mode](https://code.claude.com/docs/en/interactive-mode), [CLI reference](https://code.claude.com/docs/en/cli-reference) and [Checkpointing](https://code.claude.com/docs/en/checkpointing) as they stood on December 11, 2026.

```text
/              # see the commands available to you, type letters to filter
/help          # show help and available commands
/clear         # start a new conversation with empty context
/compact       # free up context by summarizing the conversation so far
/context       # see current context usage as a colored grid
/usage         # session cost, plan usage limits, activity stats
/model         # switch the AI model
/effort        # set the effort level
/plan          # enter plan mode from the prompt
Shift+Tab      # cycle permission modes
Esc            # stop the current response or tool call
Esc Esc        # on an empty input, open the rewind menu
/rewind        # rewind the conversation and/or code to a previous point
/btw           # ask a side question without adding to the conversation
/init          # initialize the project with a CLAUDE.md guide
/memory        # edit CLAUDE.md files
/resume        # resume a conversation, or open the session picker
claude -c      # continue the most recent conversation in this directory
```

## Which commands keep a long session clean?

`/clear` and `/compact` do the cleaning, and `/context` shows you the mess. Context is everything Claude has in front of it right now, starting with your whole conversation.

Switching tasks? Type `/clear`. You get a new conversation with empty context, and `/resume` brings the previous one back if you miss it.

When the task is the same but the chat has gotten long, `/compact` is the move. It frees up context by summarizing the conversation so far, and you keep going in the same conversation. Add instructions after the command to tell it what the summary should focus on.

Can't tell which one you need? `/context` draws your current context usage as a colored grid and adds optimization suggestions. For the money side, `/usage` shows session cost, plan usage limits and activity stats. A separate guide covers what [trims your Claude Code bill](/blog/claude-code-cost).

## Want Claude to think harder or plan first?

Reach for `/model`, `/effort` or `/plan`, depending on which knob you want to turn.

`/model` switches the AI model and saves it as your default for new sessions. Run it with no argument and it opens a picker. Press `s` on a row to switch for the current session only.

`/effort` sets the effort level, from `low` to `xhigh`, plus `max` and `auto`. Forgot where you left it? `/effort status` prints it. One catch: `max` is session-only.

`/plan` enters plan mode directly from the prompt. Add a description and Claude starts on that task right away. The docs' own example is `/plan fix the auth bug`. Prefer keys? `Shift+Tab` cycles permission modes: `default` (labeled Manual in the mode indicator), `acceptEdits` and `plan`, then `bypassPermissions` and `auto` where available. The longer story lives in the guide to [plan mode in Claude Code](/blog/claude-code-plan-mode).

## What saves you when Claude goes sideways?

`Esc` stops it and `/rewind` takes you back.

`Esc` stops the current response or tool call mid-turn so you can redirect. Claude keeps the work done so far.

Press `Esc` twice on an empty input and the rewind menu opens. With text in the input, the same double tap clears your draft instead. No panic. Claude Code saves the draft to history, and `Up` recalls it.

`/rewind` does the job by name: rewind the conversation and/or code to a previous point, or summarize from a selected message. `/checkpoint` and `/undo` are aliases.

Now the fine print. According to the Checkpointing page, a file that only Bash commands changed isn't tracked and stays as it is. To revert it, the docs point you to version control, such as Git. So `/undo` is a safety net with a hole in it.

Then there's the moment you only have a question. `/btw` asks a side question about the current session without adding to the conversation. You can run it while Claude is working, and the main turn carries on. A side question has no tool access, so the answer comes only from what is already in context. The docs' example:

`/btw what was the name of that config file again?`

## Which ones do you run once per project?

The setup crew: `/init`, `/memory`, `/statusline` and `/output-style`. Run them early, then get back to work.

`/init` initializes your project with a `CLAUDE.md` guide. `/memory` lets you edit `CLAUDE.md` files, enable or disable auto memory, and view auto memory entries. The article on [Claude Code memory](/blog/claude-code-memory) covers what goes in there.

`/statusline` configures the status line. Describe what you want, or run it without arguments to auto-configure from your shell prompt. The [status bar](/blog/claude-code-statusline) guide has ideas for what to put there.

`/output-style` lists output styles or switches to one, for example `/output-style concise`. The guide to [Claude Code output styles](/blog/claude-code-output-styles) walks through the options.

Bonus: `/skills` lists your available skills. Type to filter by name, description or source.

## Any shortcuts outside the slash menu?

Yes. A few keys and flags do their work without a slash.

- `!` at the start of a message is shell mode: run a command directly, add its output to the session, and have Claude respond to it.
- `@` mentions a file path and triggers file path autocomplete.
- `?` on an empty input toggles the shortcut help panel.
- `Ctrl+R` reverse searches your command history.

Some moments start before the session does. From your terminal, `claude -c` continues the most recent conversation in the current directory. `claude -r "<session>" "query"` resumes a session by ID or name. Inside a session, `/resume` does the same, or opens the session picker.

## Where do your own commands fit on a Claude Code cheat sheet?

Behind the same `/`, as skills. Custom slash commands are now skills in Claude Code, and `/` at the start of a message calls a command or a skill.

The article on [custom slash commands](/blog/claude-code-skills-vs-slash-commands) explains what changed. Hesitating between a [skill or a subagent](/blog/claude-code-subagents-vs-skills) for your next idea? There's a guide for that too. Once your team has skills worth passing around, you can [create a free Skillpack workspace](/login) and share them with everyone.

Back to that long menu. Paste the block above into a note, then try `/context` and `/clear` today. The rest can wait for the moment you need it.

```faq
items:
  - question: "Where can I see every Claude Code command?"
    answer: "Type `/` in Claude Code to see the commands available to you, or type `/` followed by letters to filter the list. The `/help` command shows help and available commands. A command is only recognized at the start of your message, so the slash goes first. The Commands page of the Claude Code docs is the reference for built-in commands."
  - question: "What's the difference between /clear and /compact?"
    answer: "`/clear` starts a new conversation with empty context, while `/compact` frees up context by summarizing the conversation so far. The Claude Code docs say to use `/compact` when you want to free up context while continuing the same conversation. After `/clear`, `/resume` brings the previous conversation back. `/compact` also takes optional focus instructions for the summary."
  - question: "Is /cost still a Claude Code command?"
    answer: "Yes, `/cost` still works in Claude Code, as an alias. The Claude Code docs list `/usage` as the command that shows session cost, plan usage limits and activity stats, and they say `/cost` and `/stats` are aliases. Whichever of those names you type, you get the `/usage` command."
```
