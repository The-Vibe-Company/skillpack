---
title: "Socratic Tutor Skill vs One-Line Prompt: Which Spoils Less?"
description: "Paste the one-line prompt to untangle one idea. Install Jane Street's Socratic Tutor skill for a real study session. Setup and commands inside."
slug: socratic-tutor-skill-vs-one-line-prompt
date: 2026-11-18
updated: 2026-12-22
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
tags: ["Socratic Tutor", "Jane Street", "Agent Skills", "SKILL.md", "Claude Code"]
---

# Socratic Tutor Skill vs One-Line Prompt: Which Spoils Less?

*Updated December 22, 2026*

Jane Street's Socratic Tutor skill makes your AI quiz you instead of handing you the answer. On Hacker News, one fan of the skill said a single line gets most of the effect. The catch: in a small Skillpack test, that line usually let the answer slip. The full skill did so far less often. The pick: paste the line to work through one idea, install the skill for a real study session. Just want a fact? Ask normally.

Quick disclosure: The Vibe Company builds Skillpack.

## The one line that started the argument

The commenter was [`arshxyz`](https://news.ycombinator.com/item?id=50464352), after about a week with the skill. They "definitely prefer" using it. They also said this line, straight from Jane Street's own file, can replicate most of the effect:

> When the user is wrong, do not give the answer. Ask a narrower question that exposes the contradiction in their reasoning.

Paste it at the top of any chat. Then bring the idea you're stuck on.

Another commenter, [`mw888`](https://news.ycombinator.com/item?id=50464553), called the skill "a great idea", then took a swing at skills in general: "Every single skill I see just strikes me as a prompt." Fair jab. A skill does live in a plain text [SKILL.md file](/blog/what-is-skill-md), after all.

So where does the one-liner win? Small stuff. You have one concept to untangle and one sitting to do it. Nothing to install.

## What the full skill adds

The skill turns your assistant into a personal tutor. It teaches by asking questions that make you do the reasoning. Lectures stay short: a few sentences, only for genuinely new material.

It starts with homework for itself. The skill breaks your topic into 4 to 10 concrete subskills. Then it runs a diagnostic of 3 to 5 questions before teaching anything. After that, it prints an ASCII skill map.

The map scores each subskill from 0 to 5. Zero means unaware. Five means you can teach it and handle edge cases.

Then the loop begins. The tutor asks one question at a time. Then it stops and waits. No hints. Get it wrong, and the famous line kicks in: you get a narrower question. The tutor explains directly only after 2 to 3 failed attempts. Then it re-tests the same idea from a different angle. Sneaky.

It also refuses to flatter you. The file says it in three words: "Do not flatter." A level goes up only after 2 or more independent checks, and at least one must be unprompted recall. Old material keeps coming back as spaced review.

When are you done? When every subskill hits the target level. The default target is 4 out of 5, or 5 out of 5 for full mastery. A final mixed assessment follows.

One line can't carry all that. In a [small November test](https://github.com/The-Vibe-Company/skillpack/tree/main/evals/socratic-tutor-2026-11), a blind judge read the same simulated chats twice, with the skill pasted in as a prompt. It narrowly preferred the one-liner early on, then the full skill later. The one-liner gave the answer away in most chats. The skill did so far less often.

The skill has a catch too. By the end, few of its learners had put the right idea into their own words. Most of the one-liner's had, often after being told the answer. The chats were short, so a long study session is still untested.

## Set it up and try it

With the Skillpack CLI, run:

```bash
skillpack install github:janestreet/agent_skills/socratic-tutor --scope project
```

Prefer doing it by hand in Claude Code? Copy the file from [Jane Street's repo](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) into `.claude/skills/socratic-tutor/SKILL.md`. The repo carries the MIT license. Want to build your own later? Learn to [create a Claude Code skill](/blog/how-to-create-a-claude-code-skill).

Now type `teach me` plus a topic. Four other phrases work too: `tutor me`, `quiz me`, `drill me`, `help me master`. No slash needed. The piece on [skills vs slash commands](/blog/claude-code-skills-vs-slash-commands) explains why.

One-off questions stay out of it. The skill says it's not for "explain X" or "what is X" requests. If your intent looks fuzzy, it checks first: "Want a quick answer, or should I actually teach you this properly?" Polite. Slightly judgy.

## The escape hatches

Being quizzed gets old sometimes. The skill knows. You can type these anytime during a session:

- `show progress`
- `harder` or `easier`
- `just tell me`
- `save state`
- `resume from:`

`just tell me` deserves a note. It switches off Socratic mode for the current question only. The next question goes right back to making you work.

Try this right now. Type `teach me` with a topic you half know. Answer the diagnostic, then type `show progress`. Stuck? Type `just tell me` and keep moving.

## The blunt rule

One quick fact? Just ask. Stuck on one idea? Paste the line. Planning a real study session? Install the skill. Here is the trade, side by side:

| What you get | One line | Full skill |
|---|---|---|
| Best for | One idea, one sitting | A real study session |
| Opening | Often a lecture | A diagnostic |
| Gives the answer away | In most test chats | Far less often |
| Progress tracking | None built in | A 0 to 5 map, plus `save state` |

The skill is also a tidy lesson in design. Clear trigger phrases and built-in exits make it pleasant to live with. More of that thinking sits in these [Claude skill best practices](/blog/claude-skills-best-practices).

Studying with colleagues? Sign in and [share the skill with your team on Skillpack](/login).
