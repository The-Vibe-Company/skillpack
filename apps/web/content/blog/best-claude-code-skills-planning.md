---
title: "Best Claude Code Skills for Planning in 2026: 8 Ranked"
description: "The 8 most-installed Claude Code planning skills on December 16, 2026, from grill-me to planning-with-files, each with a one-line install command."
slug: best-claude-code-skills-planning
date: 2026-10-28
updated: 2026-12-16
tags: ["Claude Code", "Agent Skills", "Planning", "Specs", "PRD"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
layout: ranking
dataCollected: 2026-12-16
---

# Best Claude Code Skills for Planning in 2026: 8 Ranked

The most-installed Claude Code skill for planning is Matt Pocock's [**grill-me**](/blog/grill-me-skill), with 1.72M installs on skills.sh on December 16, 2026. It interviews you about a plan until every decision is settled. Jesse Vincent's **brainstorming** comes second, with 469.5K installs, and it ends with a design doc you approve before any code.

Six more follow, each with a one-line install command.

```cta
title: "Install any skill on this page with one command, and share it with your team."
text: "`skillpack install github:mattpocock/skills/skills/productivity/grilling` works without an account. Create a free Skillpack workspace to share skills across your organization."
primary: { label: "Create a free Skillpack workspace", href: /login }
```

```takeaways
title: Key Takeaways
items:
  - lead: "Planning skills do three different jobs."
    text: "Some question you (grill-me, brainstorming, product-brainstorming). Some write the document (spec-driven-development, prd, create-prd). Two handle the plan itself (planning-with-files, ce-plan)."
  - lead: "planning-with-files puts the plan on disk."
    text: "It keeps task_plan.md, findings.md and progress.md, so the plan survives a context reset, a new session or a handoff."
  - lead: "Plans only help if the whole team plans the same way."
    text: "Pin the exact commit in a lockfile in the repo, so every developer's agent asks the same questions."
```

## What planning skills actually do

A planning skill gives the agent a method to follow before it writes code. It's a folder with a `SKILL.md` file that the agent loads when a task matches its description ([what is SKILL.md](/blog/what-is-skill-md)). [Claude Code already has a plan mode](/blog/claude-code-plan-mode), and these skills work alongside it. They do three jobs:

- **Interview skills** make the agent ask before it builds.
- **Spec and PRD skills** give the agent a document to produce.
- **Plan skills** turn an agreed scope into a plan, or keep that plan on disk.

None of them is an MCP server. A skill gives the agent know-how, and an MCP server gives it access to a system ([Agent Skills vs MCP](/blog/agent-skills-vs-mcp)). For separate agents, see [Claude Code subagents vs skills](/blog/claude-code-subagents-vs-skills).

## The best Claude Code skills for planning in 2026

The order is all-time installs on [skills.sh](https://skills.sh) on December 16, 2026, with one skill per repository, skills tied to one product or framework left out, and stars counted for the whole repository; Skillpack itself isn't ranked (The Vibe Company, the author's company, builds Skillpack, and it only appears in the install commands).

All eight commands ran through Skillpack CLI 0.3.5 with `--dry-run` on that date. `--scope project` installs the skill in the current repo.

```skill-card
rank: 1
name: grill-me
maintainer: "Matt Pocock"
bestFor: "stress-testing a plan before anyone writes code"
source: { label: mattpocock/skills, url: "https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling" }
repoStars: "349.1K"
installs:
  count: "1.72M"
  url: "https://skills.sh/mattpocock/skills/grill-me"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "Relentless interview"
install: "skillpack install github:mattpocock/skills/skills/productivity/grilling --scope project"
description: |
  grill-me tops the installs, but its `SKILL.md` holds a single instruction: call grilling, another skill in the same repository (1.29M installs). Its `disable-model-invocation: true` line means you type it when you want it. The command above installs grilling.

  grilling is where the method lives. The agent maps your plan as a tree of decisions and works it in rounds of numbered questions, each with a recommended answer. A sub-agent looks up the facts. The agent doesn't act until you confirm a shared understanding.
suitedFor: |
  developers who want the agent to find the questions they haven't answered yet.
```

```skill-card
rank: 2
name: brainstorming
maintainer: "Jesse Vincent (obra)"
bestFor: "turning a vague request into an approved design doc"
source: { label: obra/superpowers, url: "https://github.com/obra/superpowers/tree/main/skills/brainstorming" }
repoStars: "339.0K"
installs:
  count: "469.5K"
  url: "https://skills.sh/obra/superpowers/brainstorming"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "Design doc before code"
install: "skillpack install github:obra/superpowers/skills/brainstorming --scope project"
description: |
  brainstorming comes from Superpowers, Jesse Vincent's collection of workflow skills. If everything that matters is in your request, the agent just does the task. Otherwise it starts a conversation.

  Before implementing, the agent must lay out the approaches, let you pick one, write a design doc and get your approval. In a software repo, the doc lands in `docs/superpowers/specs/`. The Skillpack dry run lists 5 executable files in `scripts/`.

  After approval, it hands off to [writing-plans](https://skills.sh/obra/superpowers/writing-plans), which turns the design into bite-sized tasks. writing-plans has 340.4K installs on skills.sh but sits in the same repository, so it isn't ranked separately.
suitedFor: |
  teams who want an approved design before every non-trivial change.
```

```skill-card
rank: 3
name: spec-driven-development
maintainer: "Addy Osmani"
bestFor: "a spec, a plan and a task list, each reviewed by a human"
source: { label: addyosmani/agent-skills, url: "https://github.com/addyosmani/agent-skills/tree/main/skills/spec-driven-development" }
repoStars: "125.2K"
installs:
  count: "95.4K"
  url: "https://skills.sh/addyosmani/agent-skills/spec-driven-development"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "Gated spec workflow"
install: "skillpack install github:addyosmani/agent-skills/skills/spec-driven-development --scope project"
description: |
  Addy Osmani's skill runs four gated phases: specify, plan, tasks, implement. A human reviews each one before the next starts. Skip it for single-line fixes and typos, the skill says.

  The plan goes to `tasks/plan.md` and the task list to `tasks/todo.md` by default. Each task gets acceptance criteria and a verification step, and none should change more than about five files. Task breakdown follows [planning-and-task-breakdown](https://skills.sh/addyosmani/agent-skills/planning-and-task-breakdown) (93.7K installs).
suitedFor: |
  teams who want spec, plan and tasks as files in the repo, with a review between each.
```

```skill-card
rank: 4
name: planning-with-files
maintainer: "OthmanAdi"
bestFor: "long tasks where the plan has to outlive the session"
source: { label: othmanadi/planning-with-files, url: "https://github.com/othmanadi/planning-with-files/tree/master/skills/planning-with-files" }
repoStars: "28.6K"
installs:
  count: "51.8K"
  url: "https://skills.sh/othmanadi/planning-with-files/planning-with-files"
license:
  name: "MIT"
  note: "repository license"
focus: "Plan that survives resets"
install: "skillpack install github:othmanadi/planning-with-files/skills/planning-with-files --scope project"
description: |
  planning-with-files puts the plan on disk. It keeps `task_plan.md`, `findings.md` and `progress.md`, so the goal, the last result and the next action stay recoverable after a context reset, a new session or a handoff. Its description aims it at work needing 5+ tool calls. For a quick lookup or a small edit, it says to work directly.

  It ships lifecycle hooks (UserPromptSubmit, PreToolUse, PostToolUse, Stop, PreCompact) that run its `scripts/skill-hook.sh`. The Skillpack dry run lists 22 executable files in `scripts/`. Skillpack only copies files and never runs them. The skill says it has no network upload path. Installed as the Claude plugin, it offers `/planning-with-files:plan` (aliases `/pwf` and `/start`) and `/planning-with-files:status`.
suitedFor: |
  long, multi-step work that has to survive a context reset or a handoff.
```

```skill-card
rank: 5
name: prd
maintainer: "GitHub"
bestFor: "a complete PRD with user stories, technical specs and risks"
source: { label: github/awesome-copilot, url: "https://github.com/github/awesome-copilot/tree/main/skills/prd" }
repoStars: "42.2K"
installs:
  count: "25.3K"
  url: "https://skills.sh/github/awesome-copilot/prd"
license:
  name: "MIT"
  note: "declared in SKILL.md and the repository"
focus: "Full PRD schema"
install: "skillpack install github:github/awesome-copilot/skills/prd --scope project"
description: |
  This PRD skill comes from awesome-copilot, GitHub's community collection for Copilot. It's a plain `SKILL.md`, so it works in Claude Code too. The agent must interview you about the core problem, success metrics and constraints before it writes.

  The document follows a fixed five-part schema that ends with risks and a roadmap. For an AI-powered feature, it adds tool requirements and an evaluation strategy.
suitedFor: |
  teams who want one long-form PRD, including for AI features.
```

```skill-card
rank: 6
name: create-prd
maintainer: "Paweł Huryn"
bestFor: "a lean, one-to-two-page PRD the team can read in minutes"
source: { label: phuryn/pm-skills, url: "https://github.com/phuryn/pm-skills/tree/main/pm-execution/skills/create-prd" }
repoStars: "28.8K"
installs:
  count: "12.0K"
  url: "https://skills.sh/phuryn/pm-skills/create-prd"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "Lean PRD"
install: "skillpack install github:phuryn/pm-skills/pm-execution/skills/create-prd --scope project"
description: |
  create-prd is part of Paweł Huryn's pm-skills. It's lean by default: about one to two pages, with a longer version only if you ask.

  If the problem, the target users or the success metric is missing, the agent stops and asks up to three short questions first. The template has eight sections, and the skill can also review an existing PRD.
suitedFor: |
  product managers who want a short PRD that gets a team to start.
```

```skill-card
rank: 7
name: product-brainstorming
maintainer: "Anthropic"
bestFor: "exploring a product problem before deciding what to build"
source: { label: anthropics/knowledge-work-plugins, url: "https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/product-brainstorming" }
repoStars: "38.3K"
installs:
  count: "6.6K"
  url: "https://skills.sh/anthropics/knowledge-work-plugins/product-brainstorming"
license:
  name: "Apache 2.0"
  note: "repository LICENSE"
focus: "Product thinking partner"
install: "skillpack install github:anthropics/knowledge-work-plugins/product-management/skills/product-brainstorming --scope project"
description: |
  This skill is part of Anthropic's product management plugin. It casts the agent as a sharp product thinking partner that pushes back and brings unexpected angles. It has four modes: problem exploration, solution ideation, assumption testing and strategy exploration.

  Use it to decide what's worth building, then write that down with a spec or PRD skill.
suitedFor: |
  product managers who want a sparring partner before any spec exists.
```

```skill-card
rank: 8
name: ce-plan
maintainer: "Every"
bestFor: "a plan for multi-step work, in software or outside it"
source: { label: everyinc/compound-engineering-plugin, url: "https://github.com/everyinc/compound-engineering-plugin/tree/main/skills/ce-plan" }
repoStars: "26.5K"
installs:
  count: "4.2K"
  url: "https://skills.sh/everyinc/compound-engineering-plugin/ce-plan"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "How, not what"
install: "skillpack install github:everyinc/compound-engineering-plugin/skills/ce-plan --scope project"
description: |
  ce-plan comes from Every's Compound Engineering plugin. It writes structured plans for multi-step work, software and non-software. The split is in the skill itself: `ce-brainstorm` defines WHAT, `ce-plan` plans HOW, and `ce-work` executes. ce-plan researches, decides and writes the plan. It never implements.

  The smallest valid plan is a few sentences in chat, while authentication, payments, migrations and external contracts get a durable plan whatever their size. The Skillpack dry run lists 3 executable files in `scripts/`.
suitedFor: |
  teams already using Compound Engineering, or anyone who wants plans sized to the work.
```

Two skills just missed the list. Warp's [write-product-spec](https://skills.sh/warpdotdev/common-skills/write-product-spec) (29.9K installs) describes specs for Warp itself. BMad's [bmad-brainstorming](https://skills.sh/bmad-code-org/bmad-method/bmad-brainstorming) (33.8K) expects the BMad method to be set up in the project.

## Side-by-side comparison

Data from skills.sh and GitHub, collected December 16, 2026. Stars count each skill's whole repository.

```skill-comparison
```

```cta
title: "Agreed on how your team plans?"
text: "Put your planning skills in one Skillpack workspace and pin them to an exact commit in `.companion/skills.lock.json`, so every developer's agent asks the same questions and writes the same docs."
primary: { label: "Start free", href: /login }
secondary: { label: "How to share Claude Code skills with your team", href: /blog/how-to-share-claude-code-skills-with-your-team }
```

## Which planning skill fits your use case

Start from the job. Pick grill-me or brainstorming while the idea is still open, and planning-with-files when the work outlives one session.

```use-cases
rows:
  - useCase: "A plan you want challenged before coding"
    start: "grill-me (with grilling)"
    add: "writing-plans"
    why: "Every decision settled, then turned into tasks"
  - useCase: "Every feature starts with an approved design"
    start: "brainstorming"
    add: "writing-plans"
    why: "Approaches, a design doc you approve, then a task plan"
  - useCase: "Spec, plan and tasks as files in the repo"
    start: "spec-driven-development"
    add: "planning-and-task-breakdown"
    why: "Gated phases with a review between each"
  - useCase: "Long tasks that outlive one session"
    start: "planning-with-files"
    add: "grill-me (with grilling) or brainstorming"
    why: "Plan, findings and progress kept on disk"
  - useCase: "A full PRD for an AI feature"
    start: "prd"
    add: "grill-me (with grilling)"
    why: "AI requirements and evals, with gaps found up front"
  - useCase: "A short PRD to get the team moving"
    start: "create-prd"
    add: "product-brainstorming"
    why: "One to two pages, after the idea has been pressure-tested"
  - useCase: "Plans sized to how risky the change is"
    start: "ce-plan"
    add: "brainstorming"
    why: "A few lines for small work, a full plan for risky work"
```

## Install and share these skills with your team

Each command above installs a public GitHub folder with the Skillpack CLI. The CLI shows you the source and any executable files, and asks before copying anything. With `--scope project`, it records the exact commit in `.companion/skills.lock.json`. Commit the lockfile, and `skillpack sync --frozen` gives every teammate and every CI run the same files ([full install guide](/blog/how-to-install-skills-in-claude-code)). You can also copy a skill's folder into `.claude/skills/` by hand, but then nothing records which commit you copied.

To share a skill with your organization, add `--share-org`. Once the CLI is signed in to your Skillpack workspace, it publishes a copy there:

```bash
skillpack install github:obra/superpowers/skills/brainstorming --scope project --share-org
```

For other use cases, see the rankings for [testing](/blog/best-claude-code-skills-testing), [code review](/blog/best-claude-code-skills-code-review) and [frontend design](/blog/best-claude-code-skills-frontend-design), the [overall top Claude Code skills](/blog/best-claude-code-skills), or [write your own skill](/blog/how-to-create-a-claude-code-skill).

## FAQ

```faq
items:
  - question: "What is the best Claude Code skill for planning?"
    answer: "By installs on skills.sh, it's Matt Pocock's grill-me, with 1.72M installs on December 16, 2026. grill-me keeps questioning you until every decision in the plan is settled. Install it with grilling, the skill it calls."
  - question: "What's the difference between grill-me and brainstorming?"
    answer: "grill-me asks rounds of numbered questions with recommended answers until you confirm a shared understanding. brainstorming has the agent propose approaches, write a design doc and get your approval, then hands off to writing-plans."
  - question: "Is there a PRD skill for Claude Code?"
    answer: "Yes. GitHub's prd skill from awesome-copilot writes a full five-part PRD. Paweł Huryn's create-prd writes a lean one-to-two-page version. prd interviews you first, and create-prd asks when key facts are missing."
  - question: "Doesn't Claude Code already have a plan mode?"
    answer: "It does, and these skills work alongside it. Plan mode stops the agent from editing files. A planning skill gives it a method: which questions to ask, which document to write, and when it may start coding."
  - question: "How do I install a planning skill in Claude Code?"
    answer: "Run `skillpack install github:owner/repo/path`, for example `skillpack install github:obra/superpowers/skills/brainstorming`. Add `--scope project` to install it in the current repository. You can also copy the skill's folder into `.claude/skills/` by hand."
  - question: "Do these planning skills work with Codex and Cursor?"
    answer: "They're plain `SKILL.md` folders, so they work in any agent that reads Agent Skills. See [how to use skills in Codex](/blog/how-to-use-skills-in-codex) and [how to use skills in Cursor](/blog/how-to-use-skills-in-cursor)."
  - question: "What licenses do these skills use?"
    answer: "Seven declare MIT and one, Anthropic's product-brainstorming, uses Apache 2.0 through its repository."
```

## Try Skillpack for free

Picking a planning skill is half the job. The other half is getting every developer's agent to use the same one. Skillpack installs any public skill from GitHub with one command and pins the exact commit in a lockfile you can commit. It shares skills with your whole organization, with license and source kept. It's open source. [Create your free Skillpack workspace](/login) and share your first skill in a few minutes.

```cta
title: "Your team's skills, in one place."
primary: { label: "Sign up free for Skillpack", href: /login }
sticky: true
```
