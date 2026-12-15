---
title: "Claude Code Ultracode: What It Does and When to Skip It"
description: "Claude Code ultracode in plain words: what the switch turns on, the commands to flip it on and off, why it isn't max effort, and when to leave it off."
slug: claude-code-ultracode
date: 2026-12-15
tags: ["Claude Code", "Agent Skills"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Claude Code Ultracode: What It Does and When to Skip It

Ultracode sounds like a cheat code. Flip the switch and Claude writes a script, then hands your task to a crew of helper agents.

Claude Code ultracode is a setting that turns on automatic workflow orchestration for your session. With it on, Claude plans a workflow for each substantive task instead of waiting for you to ask. A workflow is a script that runs many subagents, those helper agents, at once in the background. `/effort ultracode` turns it on and `/effort ultracode off` turns it off. For a single task, type the word `ultracode` in your prompt. Skip it for routine work, because each request uses more tokens and takes longer than it would without a workflow.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the Claude Code docs pages [workflows](https://code.claude.com/docs/en/workflows), [model config](https://code.claude.com/docs/en/model-config), [skills](https://code.claude.com/docs/en/skills) and [changelog](https://code.claude.com/docs/en/changelog) as they stood on December 15, 2026.

## What does ultracode switch on?

Automatic workflows. Claude decides when a task warrants one, and you no longer have to ask.

The docs' name for it is a dynamic workflow, "a JavaScript script that orchestrates many subagents at once". Claude writes the script, and a runtime executes it in the background while your session stays responsive.

That script is the boss. With [subagents and skills](/blog/claude-code-subagents-vs-skills), Claude decides what runs next, turn by turn or by following the prompt. With [agent teams](/blog/claude-code-agent-teams), the lead agent decides. In a workflow, the docs' comparison gives that job to "The script".

The crew can get big. The same comparison puts workflow scale at "Dozens to hundreds of agents per run". And with ultracode on, a single request can turn into several workflows in a row.

## Which ways turn it on and off?

A keyword covers one task and `/effort ultracode` covers the session. A launch flag starts you with it on, and `/effort ultracode off` is the exit.

```text
ultracode: <your task>      # one task, typed in your prompt
/effort ultracode           # the current session
claude --effort ultracode   # from launch, also sets xhigh
/effort ultracode off       # back to normal
```

The keyword is the light touch. Include `ultracode` in your prompt and that single task runs as a workflow, with the session's effort level unchanged.

Prefer a menu? In the `/effort` slider, press `Tab` to flip the Ultracode toggle, then `Enter` to apply it. `/effort` itself gets a paragraph in the [Claude Code cheat sheet](/blog/claude-code-cheat-sheet).

On Pro, the workflows page adds a step: turn dynamic workflows on from the Dynamic workflows row in `/config`.

## Is Claude Code ultracode just max effort?

No. Ultracode is a Claude Code setting, not an effort level. The docs' effort table gives it a row of its own, labeled "A Claude Code setting rather than a level".

The mix-up has a history. On September 28, 2026, v2.1.284 changed Ultracode into its own toggle in `/effort`. Per the changelog, "it no longer forces xhigh effort and stays on at any effort level". Older guides still describe ultracode as `xhigh` effort plus workflows, which matches the behavior before that release.

The launch flag kept the old habit. Start with `claude --effort ultracode` and you get ultracode on with the effort level set to `xhigh`. Turn it on with `/effort` or the setting, and the effort level stays where it was.

Then there's `ultrathink`. Different keyword, different job. Include `ultrathink` anywhere in your prompt to request deeper reasoning on that turn, without changing your session effort setting. So ultrathink deepens one turn, and ultracode changes who does the work.

## When should you leave it off?

Leave it off for routine work, and for any task you want to steer step by step. The workflows page says to turn it off "when you return to routine work".

Start with the bill. On a subscription plan, the extra tokens draw on your usage limits. A session with ultracode on reaches a session or weekly limit sooner than the same work with it off. A separate guide covers [what Claude Code really costs](/blog/claude-code-cost).

A run also doesn't stop to ask what you think. The workflows page lists "No mid-run user input" among its limits: a run pauses on its own only for agent permission prompts and a usage-limit wait. For sign-off between stages, it says to run each stage as its own workflow. To read a plan before anything starts, see the guide to [plan mode](/blog/claude-code-plan-mode).

The guardrails get quieter too. While ultracode is on, the `Large workflow` warning doesn't appear, and in auto permission mode you aren't asked to approve the first workflow launch. Per the workflows page, turning ultracode on already opts you in to large runs.

## What makes a safe first try?

A small slice and a small crew. To gauge the spend, the docs suggest running a workflow "on a small slice first, such as one directory or a narrow question".

So leave the session switch alone and use the keyword on one folder. The prompt below is the docs' own example, narrowed to one subfolder. `src/routes/billing/` is a stand-in, so swap in one of yours.

```text
/config workflowSizeGuideline=small
ultracode: audit every API endpoint under src/routes/billing/ for missing auth checks
/workflows
```

The first line sets the size guideline to `small`, which tells Claude to aim for fewer than 5 agents. With the keyword, the agents' tool calls get the same permission checks and sandboxing as any other tool call in the session.

`/workflows` lists your runs. Want out? Select the run and press `x` to stop it. You can stop a run in that view at any time.

## Can a skill turn ultracode on?

Not through its `effort` field. The skills page lists that field's options as `low`, `medium`, `high`, `xhigh` and `max`, and ultracode isn't among them.

This is the catch for skill authors. The `effort` field in [SKILL.md frontmatter](/blog/what-is-skill-md) sets the effort level for the rest of the current turn. Ultracode is a setting, so it has no seat there.

The setting does the job. Put `"ultracode": true` in a settings file and every session starts with ultracode on.

Once your skills are worth passing around, [open a Skillpack workspace](/login) and share them with your whole team.

Back to the cheat code. Try the one-folder run above, and keep `/effort ultracode off` within reach for the routine work.

```faq
items:
  - question: "Is ultracode available on the Pro plan?"
    answer: "Yes, once dynamic workflows are on and your model supports `xhigh` effort. The Claude Code docs say dynamic workflows are available on all paid plans, and that on Pro you turn them on from the Dynamic workflows row in `/config`. On a subscription plan, the tokens ultracode spends draw on your usage limits. To keep runs small, choose the `small` size guideline, which aims for fewer than 5 agents."
  - question: "Why is ultracode missing from /effort?"
    answer: "The Ultracode toggle is removed from `/effort` when workflows are disabled. The Claude Code docs say ultracode is unavailable when workflows are turned off or when the model doesn't support `xhigh` effort. You can turn workflows off in `/config`, in your settings, or with an environment variable, so check those places. On Pro, you turn workflows on from the Dynamic workflows row in `/config`."
  - question: "Does ultrathink still work in Claude Code?"
    answer: "Yes, ultrathink still works in Claude Code. Per the Claude Code docs, the word `ultrathink` anywhere in a prompt requests deeper reasoning on that turn and leaves the session effort setting alone. Ultracode is a different keyword: put `ultracode` in your prompt and Claude runs that single task as a workflow, also without changing the session's effort level."
```
