---
title: "Grill Me Skill: What It Does and the Yes-to-All Trap"
description: "The grill me skill makes Claude interview you about your plan before it writes code. Install it, start it with /grill-me, and dodge the yes-to-all trap."
slug: grill-me-skill
date: 2026-12-03
tags: ["Claude Code", "Grill Me", "Agent Skills"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
---

# Grill Me Skill: What It Does and the Yes-to-All Trap

The trap the docs name is saying yes to everything and walking out with a plan the agent wrote and you nodded at. The grill me skill is one of Matt Pocock's most popular skills, and it doesn't write a single file. It asks you questions until your plan stops being vague.

Grill-me lives in the [mattpocock/skills](https://github.com/mattpocock/skills) repo, under an MIT license. It makes your agent interview you about a plan or a design before anyone builds anything. You start it by typing `/grill-me`, and the agent won't reach for it on its own. The questions arrive in numbered rounds, each with a recommended answer you can accept with a plain "yes". One catch: the body of its [SKILL.md file](/blog/what-is-skill-md) is a single line that calls a second skill, `grilling`. Install both.

Disclosure: Skillpack, the site you're reading, is a tool to share skills with your whole team. The facts here come from Matt Pocock's skills repo and his [grill-me docs](https://www.aihero.dev/skills-grill-me) as they stood on December 3, 2026.

## What does the grill me skill actually do?

It turns a loose idea into a list of decisions, then hands every one of them to you. The `grilling` skill maps your plan as a design tree, where each decision branches into the decisions that hang off it.

Then it works in rounds. A round holds every question that's ready to ask, meaning it doesn't depend on an answer you haven't given yet. You reply, your answers unblock new questions, and the next round shows up.

You and the agent split the work. Facts are the agent's job, so it sends a sub-agent to look things up in your files instead of quizzing you about them. The decisions are yours.

The session is done when no question is left open. Even then, the agent doesn't act until you confirm that you both understand the plan the same way.

Nothing lands on disk. Per the docs, the only result is "a clearer version of the idea, in your own head". Grill-me needs no repo, and the subject doesn't have to be code. People use it for business decisions and for writing too.

## What do you need before you type /grill-me?

You need two installs and one sentence about your idea. Here is the pair with the Skillpack CLI, which works without an account:

```bash
skillpack install github:mattpocock/skills/skills/productivity/grill-me --scope project
skillpack install github:mattpocock/skills/skills/productivity/grilling --scope project
```

For Claude Code, the files go to `.claude/skills/grill-me` and `.claude/skills/grilling`. Skillpack only copies files and never runs package scripts. The pair is also a tidy [example of one skill handing off to another](/blog/claude-skills-examples).

There's an official route too. In Claude Code, `claude plugin install mattpocock-skills@claude-plugins-official` installs Matt Pocock's whole set, and the plugin updates itself. His README says to pick one install method per agent, the plugin or copied files, not both, because installing both gives you every skill twice.

Now set the table:

1. Open a fresh conversation. The docs say not to start on top of a plan you already had an agent write.
2. Leave [plan mode](/blog/claude-code-plan-mode) off. The reason, in the docs' words: "Plan mode makes the agent hurry to produce a plan, when you want it to keep asking questions."
3. Type `/grill-me` plus your idea in one sentence. Say you want dark mode: `/grill-me I want to add dark mode to my app`.

If nothing happens, check that `grilling` is installed, since grill-me only calls it. Still stuck? Run through the checks for when a [skill doesn't show up](/blog/claude-code-skills-not-working).

## Why do some people get useless plans out of it?

Because they say yes to everything. Matt Pocock's docs name the failure mode, passivity: answering "agreed, agreed, agreed" for forty questions and coming out with "a plan the agent wrote and you nodded at".

The skill asks the questions, but you own the scope. Push back on a question, and say so when the scope is drifting. "I don't know" is a real answer too. One line from the docs sums it up: "The quality of the result depends on the quality of your answers, not on the number of questions."

Stan Girard, who writes this blog, finds it very important to ask yourself lots of questions up front, the way Grill Me does. His reason: when the AI builds a better version 2, it can go off in every direction if you don't keep control.

Talking can't settle some questions. The docs call them "ungrillable", like "One long form or three pages?" You need something to react to. Stop grilling and build a throwaway version. Then come back and answer in one line.

Watch the size of the session too. If it runs to two hundred questions, the docs say the scope was usually too large. Ask the agent to break the work into smaller pieces first, then grill each one.

If a whole round feels like too much at once, add this line to your global `CLAUDE.md`: `When grilling, ask one question at a time.`

## When should you skip grill-me?

Skip it when you already know exactly what you want. Matt Pocock's README says to use his grilling skills every time you want to make a change. His docs carve out one exception: "If you can already specify the thing precisely, you don't need to grill it."

Two cousins cover other cases. `grill-with-docs` runs the same interview, but it reads your code and keeps what it learns in `GLOSSARY.md` and ADRs, the records of hard-to-explain decisions. `wayfinder` is for efforts too big for one session. If none of them fits, browse these [other planning skills](/blog/best-claude-code-skills-planning).

One last tip from the docs: use your best model for the grilling. A cheaper one is fine for implementation.

If your next feature is still a fuzzy idea, grill it first. Open a fresh conversation, type `/grill-me`, and disagree at least once. Once grill-me earns a spot among your [skills worth installing](/blog/best-claude-code-skills), remember that Skillpack is a tool to share skills with your whole team. You can [create a free Skillpack workspace](/login) when yours are ready to pass around.

```faq
items:
  - question: "Does grill-me work in Codex or Cursor?"
    answer: "Matt Pocock's README gives install commands for both Codex and Cursor. For Codex, run codex plugin marketplace add mattpocock/skills, then codex plugin add mattpocock-skills@mattpocock. For Cursor and other agents, run npx skills@latest add mattpocock/skills -a cursor. In Codex, grill-me ships with allow_implicit_invocation set to false, so you start it yourself."
  - question: "Can grill-me ask one question at a time?"
    answer: "Yes, grill-me can go back to one question at a time. The grill-me docs say to add this line to your global CLAUDE.md: When grilling, ask one question at a time. Without that line, grill-me asks its questions in rounds."
  - question: "Does grill-me write any files?"
    answer: "No, grill-me writes no files. The docs describe grill-me as stateless: it leaves no workspace behind, and the only result is a clearer version of the idea in your own head. If the idea turns out to be software, the docs say you can hand the same conversation to the to-spec skill."
```
