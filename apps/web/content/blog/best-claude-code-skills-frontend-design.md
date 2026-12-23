---
title: "Best Claude Code Skills for Frontend Design and UI in 2026"
description: "Nine Claude Code skills for frontend design in 2026, ranked by skills.sh installs: frontend-design, Taste Skill, UI/UX Pro Max, Impeccable and more."
slug: best-claude-code-skills-frontend-design
date: 2026-10-15
updated: 2026-12-03
tags: ["Claude Code", "Agent Skills", "Frontend"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
layout: ranking
dataCollected: 2026-12-03
---

# Best Claude Code Skills for Frontend Design and UI in 2026

The best Claude Code skill for frontend design in 2026 is **frontend-design** from Anthropic. It's still the default pick. It's the most-installed design skill on skills.sh, with 1.20M installs on December 3, 2026, and it ships under Apache 2.0. Below are nine skills ranked by installs. Each one comes with its maintainer, license, scope and an install command.

```cta
title: "Install any skill on this page with one command, and share it with your team."
text: "`skillpack install github:anthropics/skills/skills/frontend-design` works without an account. Create a free Skillpack workspace to share skills across your organization."
primary: { label: "Create a free Skillpack workspace", href: /login }
```

```takeaways
title: Key Takeaways
items:
  - lead: "frontend-design (Anthropic) is the default pick."
    text: "It's the most-installed frontend skill on skills.sh. It pushes Claude toward deliberate palette, typography and layout choices instead of templated defaults."
  - lead: "Pair a taste skill with a review skill."
    text: "frontend-design, Taste Skill, Impeccable or emil-design-eng shape how the UI looks and feels. Vercel's web-design-guidelines checks the result against a published rule set."
  - lead: "React teams should add react-best-practices."
    text: "Vercel's MIT-licensed skill packs 70 performance rules for React and Next.js, ordered by impact."
  - lead: "Check the license before shipping."
    text: "Most skills here are Apache 2.0 or MIT, but web-design-guidelines declares no license at all."
  - lead: "Copies drift on a team."
    text: "Pin the exact commit each developer installs, in a lockfile that lives in the repo."
```

## What frontend design skills actually are (and what they are not)

A Claude Code skill is a folder with a `SKILL.md` file. It holds instructions, and sometimes scripts or reference files, that the agent loads when a task matches the skill's description ([what is SKILL.md](/blog/what-is-skill-md)). A frontend design skill teaches the agent how to make interface decisions: which typography and spacing to pick, which visual clichés to avoid, how to audit a page for accessibility, how to keep React components fast.

They aren't component libraries. A skill doesn't add buttons, tokens or a design system to your code. It changes how the agent writes and critiques interface code. Some skills do ship helper scripts. Anthropic's webapp-testing, for example, includes a script that starts your dev server so the agent can drive a browser with Playwright. The skill is still the method. The script is just a tool it tells the agent to use.

They aren't MCP servers either. An MCP server gives the agent access to a system, such as a browser or Figma. A skill gives it the know-how to use that access well ([Agent Skills vs MCP](/blog/agent-skills-vs-mcp)). The two combine. A skill can also reach a system on its own: webapp-testing drives a real browser through Playwright scripts that Claude writes.

They also come with trade-offs. A skill only loads when its description matches your request. Two overlapping design skills can give the agent contradictory instructions, one asking for bold choices and the other for restraint. Third-party skills can also tell the agent to run commands, so read the source before installing. That's why this shortlist says what each skill is best for. Pick two or three that complement each other. Don't install all nine. If you want a single command-driven design pack with a built-in slop check, see the [Impeccable design skill](/blog/impeccable-skill) guide.

## Ranking criteria for these frontend skills

The ranking rests on four public, checkable criteria. All numbers were collected on December 3, 2026.

1. **Adoption**: all-time installs reported on [skills.sh](https://skills.sh), the open leaderboard for Agent Skills.
2. **Maintainer**: whether a vendor (Anthropic, Vercel) or a named individual maintains the skill, and the GitHub stars of its repository. Stars count the whole repository, not the individual skill.
3. **License clarity**: whether the skill or its repository declares an open-source license.
4. **Scope fit**: whether the skill is dedicated to frontend design, or touches it as part of a wider job (testing, artifacts).

Adoption sets the order. The other three criteria are shown for every skill, so you can weigh them yourself. Skillpack isn't ranked. The Vibe Company, the author's company, builds Skillpack, the open-source tool used here to install and share skills, and it only appears in the install commands.

## The Best Claude Code Skills for Frontend Design in 2026

Install counts change every day, so treat this as a snapshot from December 3, 2026. Each entry gives the source, what the skill does, the numbers that could be checked, and a Skillpack install command that points at the skill's real folder on GitHub. Add `--scope project` to install it in the current repo for Claude Code, Codex and OpenCode (the default tools), and `--share-org` to publish a copy to your Skillpack organization.

```skill-card
rank: 1
name: frontend-design
maintainer: "Anthropic"
bestFor: "distinctive new UI"
source: { label: anthropics/skills, url: "https://github.com/anthropics/skills/tree/main/skills/frontend-design" }
repoStars: "203.9K"
installs:
  count: "1.20M"
  url: "https://skills.sh/anthropics/skills/frontend-design"
license:
  name: "Apache 2.0"
  note: "LICENSE.txt in the skill folder"
focus: "Visual direction"
install: "skillpack install github:anthropics/skills/skills/frontend-design --scope project"
description: |
  frontend-design is Anthropic's answer to UI that looks AI-generated. The skill casts Claude as the design lead of a studio whose client "has already rejected proposals that felt cliché or templated". It asks for deliberate, opinionated choices about palette, typography and layout, specific to the brief, and allows aesthetic risk when it's justified.

  Its most useful habit is grounding the design in the subject. If the brief doesn't say what the product is, the skill has Claude name a concrete subject, audience and primary job before drawing anything, and confirm them with you. The skill's own example: a toy for girls aged 8 to 11 shouldn't look anything like a dashboard for financial analysts. It also treats the hero as a decision, not a default: Claude picks the most characteristic thing in the subject's world, whether that's a headline, an image, a live demo or a big number.

  The skill is a single `SKILL.md` plus its license file, with no scripts, so it adds no executables to your repo. It's also the most adopted design skill in the ecosystem. For a team, that means new hires have often seen its output before.
suitedFor: |
  teams starting a new landing page, marketing site or product UI who want Claude to commit to a visual direction. Less useful if you must follow a strict existing design system, since it pushes toward distinctiveness.
```

```skill-card
rank: 2
name: react-best-practices
maintainer: "Vercel"
bestFor: "React and Next.js performance"
source: { label: vercel-labs/agent-skills, url: "https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices" }
repoStars: "35.4K"
installs:
  count: "955.4K"
  url: "https://skills.sh/vercel-labs/agent-skills/vercel-react-best-practices"
  note: "listed under its SKILL.md name"
license:
  name: "MIT"
  note: "declared in SKILL.md"
focus: "React/Next.js performance"
install: "skillpack install github:vercel-labs/agent-skills/skills/react-best-practices --scope project"
description: |
  react-best-practices (named `vercel-react-best-practices` in its SKILL.md, which is also the folder name it installs under) is Vercel Engineering's performance guide for React and Next.js. It's meant for writing, reviewing or refactoring components, pages, data fetching and bundles.

  It contains 70 rules in 8 categories, ordered by impact. Two are marked critical: eliminating waterfalls and bundle size optimization. Next come server-side performance, client-side data fetching, re-render optimization, rendering performance, JavaScript performance and advanced patterns. Each rule has a short prefixed name, such as `async-parallel` (use `Promise.all()` for independent operations) or `async-defer-await` (move an await into the branch that needs it). That makes findings easy to reference in code review. The detailed rules live in a `rules/` folder next to the SKILL.md.

  On scope, it's about how fast your UI is, not how it looks.
suitedFor: |
  teams shipping React or Next.js apps who want Claude to avoid common performance mistakes by default. Pair it with a design skill so speed and appearance both get attention.
```

```skill-card
rank: 3
name: web-design-guidelines
maintainer: "Vercel"
bestFor: "reviewing UI against a rule set"
source: { label: vercel-labs/agent-skills, url: "https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines" }
repoStars: "35.4K"
installs:
  count: "936.7K"
  url: "https://skills.sh/vercel-labs/agent-skills/web-design-guidelines"
license:
  name: "None declared"
  note: "either in the skill or at the repository level"
  declared: false
focus: "UI and accessibility review"
install: "skillpack install github:vercel-labs/agent-skills/skills/web-design-guidelines --scope project"
description: |
  web-design-guidelines is a reviewer, not a designer. It triggers on requests like "review my UI", "check accessibility", "audit design" or "check my site against best practices". It then checks the files you name, or asks which ones to review.

  The skill is short on purpose. The rules now ship inside it as `references/command.md`. That file is a snapshot of Vercel's Web Interface Guidelines, pinned to a specific commit of the [web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) repository and recorded with a SHA-256 hash. The skill tells Claude to read it before each review and not to fetch rules from the network. Findings come back in a terse `file:line` format that's easy to act on, or to paste into a pull request.

  The upside: reviews are reproducible and need no web access. The trade-off: the rules only change when you, or Vercel, update the snapshot. To update it yourself, download a newer `command.md` (the SKILL.md gives the steps, with `gh api` and `curl`), then update the pinned source and hash. The other caveat is legal: neither the skill nor its repository declares a license, so check with your legal team before redistributing it inside a company.
suitedFor: |
  teams that want a consistent UI and accessibility pass before merging frontend changes. It works best as the second half of a pair, after a design skill has produced the interface.
```

```skill-card
rank: 4
name: design-taste-frontend
title: "Taste Skill"
maintainer: "Leonxlnx"
bestFor: "landing pages that must not look AI-made"
source: { label: leonxlnx/taste-skill, url: "https://github.com/leonxlnx/taste-skill/tree/main/skills/taste-skill" }
repoStars: "125.0K"
installs:
  count: "857.0K"
  url: "https://skills.sh/leonxlnx/taste-skill/design-taste-frontend"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "Anti-slop website builds"
install: "skillpack install github:leonxlnx/taste-skill/skills/taste-skill --scope project --max-skill-size 50000000"
description: |
  Taste Skill (named `design-taste-frontend` in its SKILL.md) describes itself as "tasteskill 2.5.1, the anti-slop frontend skill". It builds company websites "at the level of figma.com and x.ai". Its description tells Claude to use it when you say a page looks generic, templated or "AI-made".

  The skill is opinionated. Nine house rules win over everything else in it, such as one section per screen and equal left and right content edges. It asks for real photographs and real product UI. It also checks its own work: a Stop hook runs `scripts/gate.mjs`, the finish gate that checks the page in a real browser.

  The setup is heavy. The skill needs Node 22+ and Chrome, Edge or Chromium. Its folder weighs about 36 MB because it bundles photos and other assets. That's over the Skillpack CLI's default limit of 25 MB, so the command above adds `--max-skill-size`. At install, the CLI also lists the skill's `.mjs` scripts, such as `gate.mjs` and `photos.mjs`, as executables.
suitedFor: |
  marketing sites and landing pages. It's less useful for app UI inside a strict design system, since it's built for company websites. Plan for the heavy setup.
```

```skill-card
rank: 5
name: emil-design-eng
maintainer: "Emil Kowalski"
bestFor: "motion and interaction polish"
source: { label: emilkowalski/skills, url: "https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng" }
repoStars: "62.4K"
installs:
  count: "504.7K"
  url: "https://skills.sh/emilkowalski/skills/emil-design-eng"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "Motion and polish"
install: "skillpack install github:emilkowalski/skills/skills/emil-design-eng --scope project"
description: |
  emil-design-eng encodes Emil Kowalski's design-engineering philosophy: "UI polish, component design, animation decisions, and the invisible details that make software feel great." Kowalski is the author of the Sonner toast library, and his repository holds 21 skills in total, including this one and animate, review-animations, improve-animations and pick-ui-library.

  The skill reads more like a point of view than a checklist. It argues that taste is trained, not innate, that unseen details compound, and that "beauty is leverage" in a world where most software is good enough. In practice, it steers Claude toward the details users never consciously notice but always feel: timing, easing, focus states, interactions that behave exactly as expected.

  One quirk: when you invoke it without a specific question, it answers with a single fixed sentence and waits for you to ask. That's intended, but it surprises people the first time. Since the other skills in the repository cover narrower jobs, you can install emil-design-eng for the philosophy and add a focused one, such as review-animations, for a specific task.
suitedFor: |
  product teams whose UI already works but doesn't feel premium, especially around animation and micro-interactions. Pair it with frontend-design if you're also starting the visual direction from scratch.
```

```skill-card
rank: 6
name: ui-ux-pro-max
title: "UI/UX Pro Max"
maintainer: "nextlevelbuilder"
bestFor: "picking a style, palette and fonts fast"
source: { label: nextlevelbuilder/ui-ux-pro-max-skill, url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/main/.claude/skills/ui-ux-pro-max" }
repoStars: "158.0K"
installs:
  count: "487.2K"
  url: "https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "Design system lookup"
install: "skillpack install github:nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max --scope project"
description: |
  UI/UX Pro Max is searchable design data that lives in the skill folder. Its SKILL.md counts 80 styles (51 active), 194 product palettes and reasoning profiles, 74 font pairings, 141 UX guidelines, 25 chart types and 23 technology stacks.

  Claude queries that data with a script. `python scripts/search.py "<query>" --design-system` returns a whole visual direction for a product type. The script needs Python 3 and no external dependencies. Because the skill ships Python scripts, the Skillpack CLI flags them as executables during install. The [UI UX Pro Max skill guide](/blog/ui-ux-pro-max-skill) shows which install to pick.

  It works as a lookup library. Pair it with frontend-design for a point of view, or with a review skill.
suitedFor: |
  teams starting a new product UI or design system who want concrete options (style, palette, font pair) instead of a blank page.
```

```skill-card
rank: 7
name: impeccable
title: "Impeccable"
maintainer: "Paul Bakaus"
bestFor: "auditing and polishing an existing interface"
source: { label: pbakaus/impeccable, url: "https://github.com/pbakaus/impeccable/tree/main/.claude/skills/impeccable" }
repoStars: "121.3K"
installs:
  count: "455.7K"
  url: "https://skills.sh/pbakaus/impeccable/impeccable"
license:
  name: "Apache 2.0"
  note: "declared in SKILL.md and in the repository; version 4.13.1 on December 3, 2026"
focus: "Audit and polish commands"
install: "skillpack install github:pbakaus/impeccable/.claude/skills/impeccable --scope project"
description: |
  Impeccable is the broadest skill on this list. Its description covers designing, redesigning, critiquing, auditing, polishing or animating a frontend. That spans websites, landing pages, dashboards, app UI, components and native iOS/Android screens, plus a design system kept in `DESIGN.md`.

  It works as a set of commands. You call it with a verb and a target: `shape`, `audit`, `critique`, `animate`, `bolder`, `colorize`, `delight`, `layout`, `overdrive`, `quieter`, `typeset`, `adapt`, `clarify`, `distill`, `harden`, `onboard`, `optimize`, `polish` and more, as listed in its argument hint. That makes it practical on an existing product. "Audit the settings page", then "polish" it, is a more controlled loop than asking for a redesign. Its stated ambition is "out-of-distribution craft": production-grade code and a clear point of view.

  The skill's source lives in the repository's `skill/` folder as a template. A build generates an installable copy for each agent (.claude, .cursor, .agents, .opencode and others) plus a Claude Code plugin in `plugin/`, and the repository commits those copies so it can be installed straight from GitHub. The command above uses the generated Claude Code copy, `.claude/skills/impeccable`. That copy ships a `scripts/` folder with a launcher that downloads the Impeccable engine binary on first run, so the Skillpack CLI lists those files as executables when you install it. The maintainer also ships its own installer, `npx impeccable install`.
suitedFor: |
  teams with a live product that needs a structured design review and targeted fixes, rather than a blank-page redesign. Its breadth overlaps with frontend-design, so install one of the two as your main design skill.
```

```skill-card
rank: 8
name: webapp-testing
maintainer: "Anthropic"
bestFor: "checking the UI in a real browser"
source: { label: anthropics/skills, url: "https://github.com/anthropics/skills/tree/main/skills/webapp-testing" }
repoStars: "203.9K"
installs:
  count: "221.4K"
  url: "https://skills.sh/anthropics/skills/webapp-testing"
license:
  name: "Apache 2.0"
  note: "LICENSE.txt in the skill folder"
focus: "Browser testing (Playwright)"
install: "skillpack install github:anthropics/skills/skills/webapp-testing --scope project"
description: |
  webapp-testing covers what design skills leave out: checking that the interface actually works once rendered. It's a toolkit for testing local web applications with Playwright. Claude writes native Python Playwright scripts to verify behavior, debug the UI, capture screenshots and read browser logs.

  The skill includes a decision tree. For static HTML, Claude reads the file to find selectors. For a dynamic app, it starts the server if needed, waits for the page to settle, takes a screenshot or inspects the DOM, and only then acts on the selectors it found. A helper, `scripts/with_server.py`, manages the server lifecycle, including several servers at once. The skill tells Claude to run helpers with `--help` and treat them as black boxes rather than reading them, which keeps the context window small.

  Because it ships scripts, the Skillpack CLI flags them as executable files during install. Skillpack copies them but never runs them, and it doesn't install Playwright for you. You'll need Python and Playwright set up in the project.
suitedFor: |
  developers who want Claude to check its own frontend work, with screenshots and console logs, before handing it over. It's a testing skill, not a design one, so it complements the design and review skills above.
```

```skill-card
rank: 9
name: web-artifacts-builder
maintainer: "Anthropic"
bestFor: "complex React artifacts in claude.ai"
source: { label: anthropics/skills, url: "https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder" }
repoStars: "203.9K"
installs:
  count: "127.1K"
  url: "https://skills.sh/anthropics/skills/web-artifacts-builder"
license:
  name: "Apache 2.0"
  note: "LICENSE.txt in the skill folder"
focus: "claude.ai artifacts"
install: "skillpack install github:anthropics/skills/skills/web-artifacts-builder --scope project"
description: |
  web-artifacts-builder is for building elaborate, multi-component HTML artifacts for claude.ai with React, Tailwind CSS and shadcn/ui. Its description reserves it for complex artifacts that need state management, routing or shadcn/ui components, not for simple single-file HTML.

  The workflow runs through two scripts. `scripts/init-artifact.sh` creates a React and TypeScript project on Vite, with Tailwind CSS 3.4.1, path aliases and more than 40 shadcn/ui components preinstalled. `scripts/bundle-artifact.sh` then bundles everything into a single HTML file with Parcel. In between, Claude edits the generated code like any React app.

  It also has a short style rule. To avoid "AI slop", it tells Claude to steer clear of excessive centered layouts, purple gradients, uniform rounded corners and the Inter font. That rule is useful even if you never build an artifact.

  It ranks last on installs, and its scope is also narrower than the skills above. It targets self-contained artifacts, not your production app's codebase.
suitedFor: |
  people prototyping interactive tools, demos or internal mini-apps as shareable single-file artifacts. For work inside an existing frontend repository, the skills above fit better.
```

## Side-by-Side Comparison

Ranked by adoption, with maintainer, license and scope shown for each skill. Data from skills.sh and GitHub, collected December 3, 2026. Stars are for each skill's whole GitHub repository.

```skill-comparison
```

```cta
title: "Already using three of these?"
text: "Put them in one Skillpack workspace and pin each one to an exact commit in `.companion/skills.lock.json`, so every developer and every agent runs the same files."
primary: { label: "Start free", href: /login }
secondary: { label: "How to share Claude Code skills with your team", href: /blog/how-to-share-claude-code-skills-with-your-team }
```

## Which frontend skill fits your use case

```use-cases
rows:
  - useCase: "New landing page or product UI"
    start: "frontend-design"
    add: "emil-design-eng"
    why: "Visual direction first, interaction polish second"
  - useCase: "Improving an existing app"
    start: "impeccable"
    add: "web-design-guidelines"
    why: "Targeted audit and fixes, then a rule-based check"
  - useCase: "React or Next.js codebase"
    start: "react-best-practices"
    add: "frontend-design"
    why: "Performance and appearance"
  - useCase: "QA before shipping"
    start: "webapp-testing"
    add: "web-design-guidelines"
    why: "A real browser check plus a guidelines review"
  - useCase: "Interactive prototype or demo"
    start: "web-artifacts-builder"
    add: "frontend-design"
    why: "A single-file artifact that doesn't look templated"
  - useCase: "Marketing site that must not look AI-made"
    start: "design-taste-frontend"
    add: "web-design-guidelines"
    why: "Opinionated build, then a rule-based review"
  - useCase: "New design system from zero"
    start: "ui-ux-pro-max"
    add: "frontend-design"
    why: "Concrete style and palette options, then a point of view"
```

Working on animation or product videos rather than layouts? See [the best Claude Code skills for video and motion design](/blog/best-claude-code-skills-video-motion-design).

## Installing and sharing these skills with your team

Each command above installs a public GitHub folder with the Skillpack CLI, without an account. The CLI resolves the branch or tag to an exact commit, shows you the source and any executable files, and asks before copying anything. It never runs package scripts. With `--scope project`, the skill lands in `.agents/skills/`, which OpenCode reads, with managed copies in `.claude/skills/` for Claude Code and `.codex/skills/` for Codex. The exact commit is recorded in `.companion/skills.lock.json`. Commit that lockfile, and `skillpack sync --frozen` gives every teammate and every CI run the same files ([full install guide](/blog/how-to-install-skills-in-claude-code)).

A skill can also be installed by hand: copy its folder into `.claude/skills/` in your repository, and Claude Code picks it up. Nothing records which commit you copied, though, so keeping teammates on the same version is up to you.

To share a skill with your organization, add `--share-org`. Once the CLI is signed in to your Skillpack workspace, it publishes a copy there and keeps the license and GitHub provenance. It refuses to overwrite an organization skill that already has the same name:

```bash
skillpack install github:anthropics/skills/skills/frontend-design --scope project --share-org
```

Skillpack is open source (MIT) and self-hostable. The Free plan includes up to 20 organization skills, and Pro costs $10 per seat per month.

## FAQ

```faq
items:
  - question: "What is the best Claude Code skill for frontend design?"
    answer: "By installs on skills.sh, it's Anthropic's frontend-design, with 1.20M installs on December 3, 2026. It's Apache 2.0 and maintained in anthropics/skills."
  - question: "How do I install a Claude Code skill from GitHub?"
    answer: "Run `skillpack install github:owner/repo/path`, for example `skillpack install github:anthropics/skills/skills/frontend-design`. Add `--scope project` to install it in the current repository. You can also copy the skill's folder into `.claude/skills/` by hand."
  - question: "How many design skills should I install?"
    answer: "Two or three that don't overlap: one for visual direction, one for review, and optionally one for testing. Overlapping skills can give the agent contradictory instructions."
  - question: "What is the difference between a skill and an MCP server?"
    answer: "A skill teaches the agent a method. An MCP server gives it access to a system. See [Agent Skills vs MCP](/blog/agent-skills-vs-mcp)."
  - question: "How do I keep the same skills across my team?"
    answer: "Pin each skill to an exact commit in a lockfile committed to the repo, and share it through one workspace. See [how to share Claude Code skills with your team](/blog/how-to-share-claude-code-skills-with-your-team)."
  - question: "What licenses do these skills use?"
    answer: "Eight of the nine are Apache 2.0 or MIT. web-design-guidelines declares no license, so check before redistributing it."
  - question: "Taste Skill or UI/UX Pro Max: which one should I install?"
    answer: "Taste Skill builds and checks whole marketing pages with strong house rules, and it needs Node 22+ plus Chrome, Edge or Chromium. UI/UX Pro Max is a searchable library of styles, palettes and font pairs that Claude queries with a Python script. Pick Taste Skill for a landing page, and UI/UX Pro Max to choose a visual system for a product. The [Taste Skill guide](/blog/taste-skill) walks through its rules, install commands and first prompt."
  - question: "Are third-party skills safe to install?"
    answer: "Not automatically. A skill's instructions can make your agent run commands, so read the source first and pin a reviewed commit."
```

## Try Skillpack for free

After you've picked your skills, the next step is making sure everyone on your team runs the same ones. Skillpack installs any public skill from GitHub with one command. It pins the exact commit in a lockfile you can commit. It shares skills with your whole organization, with license and source kept. It's open source and free for up to 20 organization skills. [Create your free Skillpack workspace](/login) and share your first skill in a few minutes.

```cta
title: "Your team's skills, in one place."
primary: { label: "Sign up free for Skillpack", href: /login }
sticky: true
```
