---
title: "Claude Code Goal: Pair It With a Skill That Shows Proof"
description: "Claude Code goal keeps Claude working until your condition is met. Pair /goal with a skill that prints commands, output and exit codes as proof."
slug: claude-code-goal
date: 2026-12-22
tags: ["Claude Code", "Agent Skills", "Workflow"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Claude Code Goal: Pair It With a Skill That Shows Proof

Claude Code goal, typed as `/goal`, keeps Claude working until a condition you set is met. Pair it with a skill that makes Claude print each command, its output and its exit code. Why a skill? A separate evaluator checks your condition after every turn. It never calls a tool. It only judges what Claude has surfaced in the chat. The skill puts the proof right where the evaluator reads.

Without `/goal`, Claude stops when it judges the work done. You end up typing "keep going" like a backseat driver.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the official [Claude Code docs](https://code.claude.com/docs/en/goal) as they stood on December 22, 2026.

## What does the Claude Code goal command do behind the scenes?

Claude stops grading its own homework. Per the docs, completion is decided "by a fresh model rather than the one doing the work".

After each turn, Claude Code sends your condition and the conversation so far to your configured small fast model. That model returns one of three verdicts, each with a short reason.

- **Not yet met**: Claude keeps working and takes the reason as guidance for the next turn.
- **Met**: Claude Code clears the goal, either because it was achieved or because it hit a limit in your condition.
- **Impossible**: Claude Code clears the goal and records a failed entry with the reason.

The docs call `/goal` "a wrapper around a session-scoped prompt-based Stop hook", and the [hooks vs skills](/blog/claude-code-hooks-vs-skills) guide explains hooks if they're new to you.

One active goal per session.

## Which three /goal commands do you need first?

Set, check, clear. One command does all three, depending on the argument.

To set a goal, type `/goal` and your condition, as in the docs' example:

```
/goal all tests in test/auth pass and the lint step is clean
```

Setting a goal starts a turn immediately. Skip the separate prompt. A `◎ /goal active` indicator shows how long the goal has been running.

To check on it, run `/goal` with no arguments. The status shows the condition, the running time, the turns evaluated, the token spend, and the evaluator's most recent reason.

To pull the plug, run `/goal clear`. Claude Code accepts `stop`, `off`, `reset`, `none` and `cancel` as aliases for `clear`. Running [`/clear`](/blog/claude-code-compact-vs-clear) to start a new conversation removes an active goal too.

For the whole loop in one invocation, the docs use the `-p` flag and add auto mode so Claude can edit files:

```
claude -p "/goal CHANGELOG.md has an entry for every PR merged this week" --permission-mode auto
```

## Two traps that break your first /goal run

**Trap one is a vague condition.** The evaluator "doesn't run commands or read files independently", per the docs. "All tests in `test/auth` pass" works because Claude runs the tests and the result lands in the transcript. So name the proof, such as "`npm test` exits 0".

Add a brake too. A condition can run up to 4,000 characters, and the docs suggest a clause such as `or stop after 20 turns` to bound the run. If you see `Goal ended by its own stop rule`, the work may be unfinished.

**Trap two is permissions.** A goal doesn't change your permission mode. In Manual mode, Claude still asks before a tool call your settings don't already allow. For unattended turns, run `/goal` in auto mode. Auto mode needs a [supported model](https://code.claude.com/docs/en/permission-modes#eliminate-prompts-with-auto-mode), and your organization can turn it off.

If the loop stops early, find the reason below.

| Why it stopped | What to do |
| --- | --- |
| Limit in your condition reached (`Goal ended by its own stop rule`) | Read the reason, set the goal again with a new limit |
| Several replies in a row without a tool | Loop stops, goal stays set. Evaluation resumes after your next prompt |
| An error you have to fix, such as an exhausted credit balance | Goal cleared. Fix the cause, then run `/goal` again |
| Session ended | Goal comes back with `--continue` or `--resume`. Turn count and timer reset |

Sources: [limits](https://code.claude.com/docs/en/goal#when-a-goal-ends-at-a-limit-in-its-condition), [replies without a tool](https://code.claude.com/docs/en/goal#how-evaluation-works), [errors](https://code.claude.com/docs/en/goal#errors-you-have-to-fix-clear-the-goal), [resuming](https://code.claude.com/docs/en/goal#resume-with-an-active-goal).

Two smaller surprises. Evaluation tokens are billed in addition to main-turn spend. And `/goal` is unavailable when `disableAllHooks` is `true`, or when `allowManagedHooksOnly` is set in managed settings, because the evaluator is part of the hooks system.

## Why a verification skill makes /goal work better

The evaluator "does not call tools", so the proof has to show up in the chat.

Write your test and lint commands down once in a skill, a [SKILL.md](/blog/what-is-skill-md) instruction file your coding agent reads, and keep the stated check in the condition. Save this [verification skill](/blog/claude-code-verify-skill) as `.claude/skills/verify-auth/SKILL.md` in your project:

```
---
name: verify-auth
description: Run the auth tests and lint, then show the results. Use before calling auth work done.
---
1. Run `npm test -- test/auth`.
2. Run `npm run lint`.
3. Run `git status --short`.
4. Show each command, its output and its exit code in the chat.
```

And the matching condition:

```
/goal use the verify-auth skill to show that the auth tests and lint both exit 0 and git status lists no changes under test/, or stop after 20 turns
```

Start with no uncommitted changes under `test/`. The commands are an example. Adapt them to your project. The `/goal` docs say nothing about skills, so treat the pairing as a suggestion. For ready-made options, browse these [testing skills for Claude Code](/blog/best-claude-code-skills-testing).

Sign in and [share skills with your team on Skillpack](/login), so every teammate's goal points at the same checks.

Next time you catch yourself typing "keep going", type `/goal` instead, with one measurable end state and a turn limit. Then run a bare `/goal` and read the evaluator's latest reason.
