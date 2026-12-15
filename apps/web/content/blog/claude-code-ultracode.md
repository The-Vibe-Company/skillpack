---
title: "Claude Code Ultracode: Not Max Effort, and When to Skip It"
description: "Claude Code ultracode in plain words: what the switch turns on, the commands to flip it on and off, why it isn't max effort, and when to leave it off."
slug: claude-code-ultracode
date: 2026-12-15
tags: ["Claude Code", "Agent Skills"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Claude Code Ultracode: Not Max Effort, and When to Skip It

Older guides still describe ultracode as `xhigh` effort plus workflows. Since v2.1.284 it isn't an effort level at all: it's a switch that makes Claude hand substantive tasks to a script that runs many subagents.

Claude Code ultracode is a setting that turns on automatic workflow orchestration for your session. With it on, Claude plans a workflow for each substantive task instead of waiting for you to ask. A workflow is a script that runs many subagents, those helper agents, at once in the background. `/effort ultracode` turns it on and `/effort ultracode off` turns it off. For a single task, type the word `ultracode` in your prompt. Skip it for routine work, because each request uses more tokens and takes longer than it would without a workflow.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the Claude Code docs pages [workflows](https://code.claude.com/docs/en/workflows), [model config](https://code.claude.com/docs/en/model-config), skills and [changelog](https://code.claude.com/docs/en/changelog) as they stood on December 15, 2026.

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

No. Ultracode is a Claude Code setting. The docs' effort table gives it a row of its own, labeled "A Claude Code setting rather than a level".

The mix-up has a history. On September 28, 2026, v2.1.284 changed Ultracode into its own toggle in `/effort`. Per the changelog, "it no longer forces xhigh effort and stays on at any effort level". Guides written before that release describe the earlier behavior: ultracode as `xhigh` effort plus workflows.

The launch flag kept the old habit. Start with `claude --effort ultracode` and you get ultracode on with the effort level set to `xhigh`. Turn it on with `/effort` or the setting, and the effort level stays where it was.

Then there's `ultrathink`. Different keyword, different job. Include `ultrathink` anywhere in your prompt to request deeper reasoning on that turn, without changing your session effort setting. So ultrathink deepens one turn, and ultracode changes who does the work. Next to `max`, the deepest effort level, they compare like this:

| | What it is | Scope | Effect on effort level |
| --- | --- | --- | --- |
| Ultracode | A setting that turns on automatic workflows. The keyword runs one task as a workflow | The session with `/effort ultracode`, or one task with the keyword | None with `/effort` or the setting. The `claude --effort ultracode` launch flag also sets `xhigh`. |
| `ultrathink` | A keyword that requests deeper reasoning | That turn | None. The session effort setting stays as it was |
| `max` effort | The deepest reasoning level | The current session only, unless you set it through an environment variable | It is the effort level |

## When should you leave it off?

Leave it off for routine work, and for any task you want to steer step by step. The workflows page says to turn it off "when you return to routine work". The table gives the reasons and what to do instead:

| Reason | What happens | Do instead |
| --- | --- | --- |
| The bill | Each request uses more tokens and takes longer. On a subscription plan, those tokens draw on your usage limits, so you reach a session or weekly limit sooner than with it off | Keep it off for routine work. A separate guide covers [what Claude Code really costs](/blog/claude-code-cost) |
| No stop to ask | A run pauses on its own only for agent permission prompts and a usage-limit wait. The workflows page lists "No mid-run user input" among its limits | Run each stage as its own workflow for sign-off between stages. To read a plan before anything starts, see the guide to [plan mode](/blog/claude-code-plan-mode) |
| Quieter guardrails | The `Large workflow` warning doesn't appear, and in auto permission mode you aren't asked to approve the first workflow launch. Turning ultracode on already opts you in to large runs | Turn ultracode off when you want those checks, or watch the run in `/workflows`, where you can stop it |

## What makes a safe first try?

A small slice and a small crew. To gauge the spend, the docs suggest running a workflow "on a small slice first, such as one directory or a narrow question".

So leave the session switch alone and use the keyword on one folder. The prompt below is the docs' own example, narrowed to one subfolder. `src/routes/billing/` is a stand-in, so swap in one of yours.

```text
/config workflowSizeGuideline=small
ultracode: audit every API endpoint under src/routes/billing/ for missing auth checks
/workflows
```

The first line sets the size guideline to `small`, which tells Claude to aim for fewer than 5 agents. With the keyword, the agents' tool calls get the same permission checks and sandboxing as any other tool call in the session.

Want your own number? Run the prompt without the prefix, then run `/usage` and note the token usage under the **Session** heading. Run `/clear`, which resets those totals, then run the same prompt with the `ultracode:` prefix and check `/usage` again once the run shows as completed in `/workflows`.

`/workflows` lists your runs. Want out? Select the run and press `x` to stop it. You can stop a run in that view at any time.

## Can a skill turn ultracode on?

Not through its `effort` field. The [skills page](https://code.claude.com/docs/en/skills) lists that field's options as `low`, `medium`, `high`, `xhigh` and `max`, and ultracode isn't among them.

This is the catch for skill authors. The `effort` field in [SKILL.md frontmatter](/blog/what-is-skill-md) sets the effort level for the rest of the current turn. Ultracode is a setting, so it has no seat there.

The setting does the job. Put `"ultracode": true` in a settings file and every session starts with ultracode on.

Once your skills are worth passing around, [open a Skillpack workspace](/login) and share them with your whole team.

Try the one-folder run above, and keep `/effort ultracode off` within reach for the routine work.

```faq
items:
  - question: "Is ultracode available on the Pro plan?"
    answer: "Yes. The Claude Code docs list only two cases where ultracode is unavailable: workflows turned off, or a model without `xhigh` effort. Dynamic workflows are available on all paid plans, and on Pro you turn them on from the Dynamic workflows row in `/config`. So on Pro, ultracode works once that row is on."
  - question: "Why is ultracode missing from /effort?"
    answer: "The Ultracode toggle is removed from `/effort` when workflows are disabled. The Claude Code docs say ultracode is unavailable when workflows are turned off or when the model doesn't support `xhigh` effort. You can turn workflows off in `/config`, in your settings, or with an environment variable, so check those places."
  - question: "Does ultrathink still work in Claude Code?"
    answer: "Yes, ultrathink still works in Claude Code. Per the Claude Code docs, the word `ultrathink` anywhere in a prompt requests deeper reasoning on that turn and leaves the session effort setting alone. Ultracode is a different keyword: put `ultracode` in your prompt and Claude runs that single task as a workflow, also without changing the session's effort level."
```
