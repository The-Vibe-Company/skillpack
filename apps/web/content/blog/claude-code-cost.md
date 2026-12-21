---
title: "Claude Code Cost: The Hidden Spend and 3 Reflexes to Trim It"
description: "The hidden spend behind Claude Code cost: long sessions, idle tasks and extra agents. Plus three reflexes that trim your bill or your usage limits."
slug: claude-code-cost
date: 2026-12-09
tags: ["Claude Code", "Costs", "Tips"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Claude Code Cost: The Hidden Spend and 3 Reflexes to Trim It

Your Claude Code cost isn't only the code you ship. It also pays for everything Claude rereads to get there.

Claude Code charges by tokens, the small chunks of text the model reads and writes. On a Pro, Max or Ultra plan, your terminal work and your chats draw from one pool of limits. Claude Code resends your whole conversation with every request, so long sessions get pricey. The docs even list what spends while you're away from the keyboard. Extra agents each send their own requests. Three reflexes trim it: `/clear` between tasks, `/usage` to see what eats your limits, and a model sized to the job.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the Claude Code docs page [Manage costs effectively](https://code.claude.com/docs/en/costs) and [claude.com/pricing](https://claude.com/pricing) as they stood on December 9, 2026.

## Where does the money actually go?

Into rereading. Token costs scale with context, which is everything Claude has in front of it for a request, starting with your whole conversation.

Claude Code sends your full conversation with every request. Each time Claude uses tools, it sends another request carrying that batch of results. So a one-line question in a session that has been open all day still draws usage for the whole conversation. Prompt caching rereads that history at a cheaper rate. Cheaper, though. The meter still moves.

Paying per token through the API? Then tokens are your bill. On a subscription, usage is included in your plan, and the docs say the session cost figure in `/usage` isn't relevant for billing. There, the thing you burn is your plan's limits.

## What fills the bill while you're not even typing?

Background work does. The docs list things that send your full context while your hands are off the keyboard:

- **Scheduled tasks.** A scheduled task fires on its interval even while the session is idle.
- **Background command check-ins.** On some accounts, Claude checks on a background command that stops producing output while you're away. Every check-in is a turn. Stop the command from `/tasks` to end them.

One more waits for your return. The first message you send after a break longer than the cache lifetime misses the cache, so Claude reprocesses your full context.

Then there are teammates. In [Claude Code agent teams](/blog/claude-code-agent-teams), each active teammate keeps consuming tokens until it exits or the session ends. A lunch break doesn't count as an exit.

## Do extra agents multiply the bill?

Roughly, yes. Every subagent (a helper Claude that takes a side job) sends its own requests on top of the main conversation's, and those requests draw on your usage too. One skill can plan hundreds of them: the [Cloudflare security audit skill](/blog/cloudflare-security-audit-skill) planned about 332 agents for a full scan of one repository.

Agent teams go further. Each teammate runs its own context window, so the docs call token usage roughly proportional to team size. Stan Girard, who writes this blog, runs between 5 and 25 agents at the same time per project, in his own setup rather than this feature.

The docs give two fixes. Pick a smaller model for simple subagent tasks, with `model: haiku` in the subagent's configuration. And shut teammates down when their work is done. Not sure whether a job needs a [skill or subagent](/blog/claude-code-subagents-vs-skills)? Settle that first.

## Which three reflexes trim it today?

`/clear` between tasks, a look at `/usage`, and a model sized to the job. Each one comes with fine print.

1. **Type `/clear` between unrelated tasks.** Stale context wastes tokens on every later message. Use `/rename` first so you can find the session, then `/resume` to come back. `/clear` costs nothing. `/compact` has to read the conversation it summarizes, so compacting a large context is itself a large request. Save it for when you need continuity. Here is when to pick each in [Claude Code /compact vs /clear](/blog/claude-code-compact-vs-clear).
2. **Run `/usage` and read it.** On a plan, it shows what counts against your limits, with recent usage attributed to skills, subagents, plugins and individual MCP servers (connectors to outside tools). It also lists recommendations. When the footer shows a hint such as `f to fix`, press `f` and Claude Code acts on the ones it can. Claude gets a prompt that asks it to show you each change before making it.
3. **Right-size the model and the ask.** Sonnet handles most coding tasks well and costs less than Opus, so keep Opus for complex architecture calls and switch with `/model`. Lower `/effort` on simpler tasks, because thinking tokens are billed as output. Be specific too. "Add input validation to the login function in auth.ts" lets Claude work with minimal file reads, while "improve this codebase" triggers broad scanning. For bigger jobs, start with [plan mode in Claude Code](/blog/claude-code-plan-mode), so a wrong direction gets caught before the expensive part.

The whole kit fits on a sticky note:

```text
/clear     # fresh start between tasks
/usage     # see what eats limits
/model     # switch models mid-session
/effort    # lower thinking on easy jobs
/context   # see what fills context
```

## Can skills lower your Claude Code cost?

Yes, a little. Your CLAUDE.md file loads into context at session start, while skills load on demand, when invoked.

A skill is just a folder with a [SKILL.md file](/blog/what-is-skill-md). So if your CLAUDE.md carries detailed instructions for specific workflows, like PR reviews or database migrations, move them into skills. Your base context gets smaller, and those instructions stop riding along on unrelated work.

Same idea for MCP servers. Run `/mcp` to see the ones you've configured and disable any you're not using.

The cheapest token is the one Claude doesn't reread. Open `/usage` today and see what's eating your limits. Once your skills are doing the heavy lifting, you can [create a free Skillpack workspace](/login) and share them with your team.

```faq
items:
  - question: "Is Claude Code free?"
    answer: "No, Claude Code is not free. As of December 9, 2026, claude.com/pricing says Claude Code is included in all paid plans and shares the same usage limits as the rest of your plan, so your work in the terminal and your chats draw from one pool. The Free plan card doesn't list Claude Code. Pro is listed at $20 a month billed monthly."
  - question: "Is the /usage dollar figure my real bill?"
    answer: "Not on a subscription. The Claude Code docs say the session cost figure in /usage is intended for API users. Claude Code computes it locally from token counts at list price, and the docs call it an estimate. The same estimate shows in the cost field of your [Claude Code statusline](/blog/claude-code-statusline), and it resets on /clear. Pro, Max and Ultra subscribers have usage included in their subscription, so the figure isn't relevant for billing. Subscribers see plan usage bars and a usage breakdown on the same screen."
  - question: "What happens when you hit a Claude Code usage limit?"
    answer: "When you hit a Claude Code usage limit, claude.com/pricing gives three options: wait for the limit to reset, move to a higher plan, or, on paid plans, turn on usage credits to keep working at standard API rates. Most accounts have a limit that resets on a rolling five-hour session window, and paid plans add weekly limits on top. In Claude Code, the /usage-credits command manages usage credits."
```
