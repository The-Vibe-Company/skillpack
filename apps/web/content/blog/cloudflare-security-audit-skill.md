---
title: "Cloudflare Security Audit Skill: 332 Agents or Just One?"
description: "Cloudflare's security audit skill turns your coding agent into a security auditor. What it checks, what a full audit costs and the cheap way to try it first."
slug: cloudflare-security-audit-skill
date: 2026-12-16
tags: ["Claude Code", "Codex", "Agent Skills"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Cloudflare Security Audit Skill: 332 Agents or Just One?

Pointed at the Skillpack repo, the planner of Cloudflare's new skill, the step that estimates the job before any agent starts, refused to go further over 11 symbolic links. One flag later, it asked to start about 332 agent processes for about 6 hours.

The Cloudflare security audit skill turns your coding agent into a security auditor. It splits your code into small units with one read-only reviewer each, then a separate checker goes back to the source for every finding. A full audit of a medium repository takes "about 1-2.5 hours and $17-51 at effort `medium`", per the README. Cloudflare's blog post of December 9, 2026 says "about $15 to $100 in model spend" for a typical service. So start with one folder or one change.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from the skill's [README](https://github.com/cloudflare/security-audit-skill) and Cloudflare's [blog post](https://blog.cloudflare.com/new-security-audit-skill/) as they stood on December 16, 2026.

## What does the Cloudflare security audit skill actually check?

Defects inside a few files, answers to the questions the reviewers leave open, and known defects of locked dependency versions that your code reaches. The README says the default audit runs no code.

You type something like `security audit this codebase` and code takes over. Per Cloudflare's post, each reviewer only sees the bug classes that match its code and makes two passes: one following the code that's there, one looking for the checks that should be there and aren't. A checker that can't settle a finding says "unclear" instead of guessing.

Next to ordinary [SKILL.md examples](/blog/what-is-skill-md), Cloudflare's verdict makes sense: "kind of a harness pretending to be a skill". It needs a coding agent with sub-agents (here's [how subagents differ from skills](/blog/claude-code-subagents-vs-skills)), Node.js 18 or later and git.

## What did it say before spending a cent?

It said stop. Before any agent starts, the skill runs a planner, `advise.cjs`. Per its SKILL.md, the planner "reads the repository (no code runs, nothing is fetched)" and estimates agents and hours.

On December 16, 2026, Skillpack pointed that planner, and only the planner, at its own public repo. It called no model and started no agent.

Its first answer: "STOP: the repository has 11 tracked symbolic links. A link can make the audit read a file outside the repository and send it to the model provider."

Fair enough. After a rerun with `--skip-symlinks`, the planner counted 203 units and drafted its question: "May I start about 332 agent processes", it began, "for about 6 hours at effort medium". It prints agents and hours, no dollars.

```text
advise: STOP: the repository has 11 tracked symbolic links. ...
advise: 203 units, 1738 files. Threat model: no. Code can run offline: no.
  ...
  - May I start about 332 agent processes, 4 at a time, for about 6 hours at effort medium (high takes longer)? (DELEGATION.md)
```

That's the planner's estimate, not a bill.

Then, scoped. One package of 7 files: about 24 agents, about 0.6 hours. One change: 1 agent, about 0.2 hours.

Same repo. You pick the size.

## What will a full audit cost you?

The README's full line: "A full audit of a medium repository takes about 1-2.5 hours and $17-51 at effort `medium`; a small one 20-40 minutes." It gives no dollar figure for the small one. Its biggest measured run, a framework of 183 units, took 225 agents, about $51 and 2.5 h at effort `medium`.

Cloudflare's post says "model spend", so the money goes to your model provider. A separate guide covers [what Claude Code costs](/blog/claude-code-cost).

Effort moves the bill. The README says: "Reasoning effort `high` gives the most depth; `medium` cuts the cost and the time." High is the default, so `security audit this codebase at medium effort` is the budget version.

For the day to day, Cloudflare's post suggests a diff review on every pull request, the job [code review skills](/blog/best-claude-code-skills-code-review) do too. It adds an incremental audit, perhaps daily, which only re-reads what changed.

## Is it safe to point at your repo?

Reasonably, if you follow the README's house rules.

Start the agent outside the repository you want to check, because "an agent that starts inside it loads the repository's own agent instructions and settings."

The next rule is "Run it in a container." The skill reads code you may not trust, with an agent that can run commands as you. On the test machine, the planner warned that it found no sign of a container or VM.

Per the README, the agent asks before it starts agents, and again before it sends public package names to an advisory database or fetches dependency source. Its promise: "Your code goes only to the model provider of your harness."

As for the report, the README calls findings "strong leads from reading the code" and says "Confirm them before you act."

## Which install route should you pick?

The README's own route is the lazy one: give your agent the README and ask it to install the skill. To see every step, copy the folder by hand, the classic way to [install skills in Claude Code](/blog/how-to-install-skills-in-claude-code), or use the Skillpack CLI.

By hand, this is the README's block with the Claude Code directory filled in (Codex uses `~/.codex/skills/`):

```bash
git clone https://github.com/cloudflare/security-audit-skill.git ~/src/security-audit-skill
SKILLS=~/.claude/skills
mkdir -p "$SKILLS"
rm -rf "${SKILLS:?}/security-audit" && cp -rL ~/src/security-audit-skill/skills/security-audit "$SKILLS/security-audit"
```

`cp -rL` matters, because the README wants a copy "with links resolved, rather than linking to the clone".

With the Skillpack CLI, a dry run on December 16, 2026 looked like this:

```bash
skillpack install github:cloudflare/security-audit-skill/skills/security-audit --scope user --dry-run
# The dry run printed:
# WARNING: This third-party skill has not been verified by Skillpack.
```

It planned copies into `~/.claude/skills/security-audit`, `~/.codex/skills/security-audit` and `~/.agents/skills/security-audit`, and printed: "Skillpack will only copy files; it will never run package scripts." Remove `--dry-run` to install.

Why `--scope user`? The README says to start the agent outside the repo you audit, and a project-scope dry run targeted `.claude/skills/security-audit` inside the project. Wrong place for this skill.

Then start a new session and ask your agent which skills it has. `security-audit` must be in the list.

## What should your first try look like?

Small. One folder or one change.

```text
security audit this codebase
security review of this branch against main
write a threat model file for this repository
security audit of ./services/auth only
```

The top line is the big one. Save it. The last line is the README's scoped example, so swap `./services/auth` for a folder of yours. The second reviews one change.

One caveat. The README says "Start with a full audit", because it writes the baseline the diff review uses. Treat the small try as a taste test.

The skills you install deserve a check too. Try [checking the skills themselves in CI](/blog/how-to-check-agent-skills-in-ci). And once a scoped audit earns its spot, [create a free Skillpack workspace](/login) to share your skills with the team.

Now you know what it checks, what it will cost you and the cheap way to try it first. The planner wanted about 332 agent processes for the whole Skillpack repo, and 1 agent for one change. Start with the 1.

```faq
items:
  - question: "Is the Cloudflare security audit skill free?"
    answer: "The Cloudflare security audit skill is free to get: its README lists the MIT license. The audit itself costs model spend, paid to your model provider. The README says a full audit of a medium repository takes about 1-2.5 hours and $17-51 at effort medium. Cloudflare's blog post of December 9, 2026 says about $15 to $100 for a typical service."
  - question: "Does the Cloudflare security audit skill work in Codex?"
    answer: "Yes, the Cloudflare security audit skill works in Codex, per Cloudflare's blog post, which also names OpenCode, Claude Code and oh-my-pi. The README lists Codex among the coding agents with sub-agents and asks for Node.js 18 or later and git. For Codex, the README's install table gives ~/.codex/skills/ as the skills directory."
  - question: "Does the Cloudflare security audit skill fix the bugs it reports?"
    answer: "The Cloudflare security audit skill proposes fixes in a report, and its reviewers are read-only. Per the README, each defect comes with the attack path through the code, the impact, a fix and the verdict of a second, independent check. The README calls findings strong leads from reading the code and tells you to confirm them before you act."
```
