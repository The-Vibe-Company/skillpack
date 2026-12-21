---
title: "Best Claude Code Skills in 2026: 9 Claude Skills by Installs"
description: "The best Claude Code skills in 2026, ranked by skills.sh installs: find-skills, agent-browser, hyperframes, grill-me and more, plus where to find Claude skills."
slug: best-claude-code-skills
date: 2026-10-22
updated: 2026-12-08
tags: ["Claude Code", "Agent Skills", "Skills List"]
author: "Stan Girard"
authorRole: "co-founder of The Vibe Company, which builds Skillpack"
layout: ranking
dataCollected: 2026-12-08
---

# Best Claude Code Skills in 2026: 9 Claude Skills by Installs

The best Claude Code skills, by all-time installs on skills.sh on December 8, 2026, start with Vercel's **find-skills** at 4.73M, then **agent-browser**, **hyperframes**, [**grill-me**](/blog/grill-me-skill) and **frontend-design**. Installs show adoption, not quality: two skills above 1.7M installs are left out because their repositories have about 55 stars. Each entry says what its SKILL.md actually does.

find-skills helps the agent find an existing skill before you write one. The nine cover jobs from planning and browser automation to design, video, SEO and testing. The same command can share a skill with your team.

Disclosure: Skillpack is built by The Vibe Company, the author's company. Skillpack is the open-source CLI used throughout this page to install and share skills. It doesn't rank skills, and it isn't ranked here.

```cta
title: "Install any skill on this page with one command, and [share it with your team](/)."
text: "`skillpack install github:mattpocock/skills/skills/productivity/grill-me` works without an account. Create a free Skillpack workspace to share skills across your organization."
primary: { label: "Create a free Skillpack workspace", href: /login }
```

```takeaways
title: Key Takeaways
items:
  - lead: "Start with a process skill."
    text: "grill-me and brainstorming make the agent ask before it builds. brainstorming builds nothing until you approve its design doc."
  - lead: "Several top skills are thin wrappers around a CLI."
    text: "agent-browser, hyperframes and playwright-cli expect their own command-line tool to be installed. The skill teaches the agent to drive it, not to replace it."
  - lead: "Some skills call other skills."
    text: "grill-me hands off to grilling, and brainstorming ends by calling writing-plans. Install the pair, or the shortcut does nothing."
  - lead: "High install counts aren't always real adoption."
    text: "This list leaves out skills whose counts don't match their repository, like near-empty repos with installs above a million."
  - lead: "A skill only helps a team if everyone runs the same version."
    text: "Pin the exact commit in a lockfile that lives in the repo."
```

## A Claude Code skill packages instructions in one folder

A Claude Code skill is a folder with a `SKILL.md` file. It holds instructions, and sometimes scripts or reference files. Claude Code only sees each skill's name and description at first, and loads the rest when a task matches ([what is SKILL.md](/blog/what-is-skill-md)). A skill teaches the agent how to do a job. An MCP server gives it access to a system ([Agent Skills vs MCP](/blog/agent-skills-vs-mcp)). None of the nine skills below needs an MCP server. Claude Code also ships bundled skills such as `/code-review`, `/debug`, `/batch` and `/loop`, per [the Claude Code docs](https://code.claude.com/docs/en/skills). You install the nine below yourself.

## Best Claude skills vs best Claude Code skills

Anthropic's [Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) says custom skills work across Claude's products: you create them in Claude Code, upload them through the Claude API, or add them in claude.ai settings. Three differences matter when you pick from this page:

- **Claude Code reads skills from folders.** Put them in `.claude/skills/` for a project or `~/.claude/skills/` for yourself. On claude.ai you upload a skill as a zip file, on paid plans with code execution turned on.
- **Skills don't sync between surfaces.** A skill uploaded to claude.ai isn't available in the API. Claude Code skills are separate from both, per the same page.
- **Some skills need a local CLI.** agent-browser, hyperframes and playwright-cli each drive their own command-line tool. Claude Code gives a skill the same network access as any other program on your computer. The Claude API runs skills with no network access and no runtime package installation, so those three belong in Claude Code.

The ranking below is about Claude Code. All nine skills work there. Using Codex instead? See [the best Codex skills](/blog/best-codex-skills).

## Five filters picked the best Claude skills

The list starts from the all-time leaderboard on [skills.sh](https://skills.sh), the open directory for Agent Skills, refreshed on December 8, 2026. Then come five filters, in this order:

1. **One skill per repository.** Otherwise a single author fills the list: on the December 8 leaderboard, Matt Pocock alone has 20 skills above 750K installs.
2. **One skill per job.** Design, video, code review and [marketing / SEO](/blog/best-claude-code-skills-marketing-seo) each have a dedicated ranking page, so they get one entry here.
3. **Works in any project.** This filter skips skills that only make sense with one vendor's product or one framework, such as Lark, Azure, Supabase or React.
4. **Believable numbers.** This filter drops skills whose installs don't match their repository, and skill copies published under several accounts.
5. **Installs with one command.** The Skillpack CLI installed every skill below from its GitHub folder.

**What this list does not test.** Each skill below went through a Skillpack CLI install and a read of its SKILL.md. The nine SKILL.md files were read on December 8, 2026. None was benchmarked on a fixed task set, so these install counts show adoption, not quality.

Adoption then sets the order. Skill, installs, repo stars, license and focus are shown for each entry below, so you can weigh them yourself. Skillpack isn't ranked; it appears only in the install commands.

## The top Claude skills for Claude Code in 2026 start with find-skills

Install counts change every day. Treat this as a snapshot from December 8, 2026. Each command points at the skill's real folder on GitHub. Add `--scope project` to install it in the current repo for Claude Code, Codex and OpenCode, and `--share-org` to publish a copy to your Skillpack organization.

```skill-card
rank: 1
name: find-skills
maintainer: "Vercel"
bestFor: "finding an existing skill before you write one"
source: { label: vercel-labs/skills, url: "https://github.com/vercel-labs/skills/tree/main/skills/find-skills" }
repoStars: "42.8K"
installs:
  count: "4.73M"
  url: "https://skills.sh/vercel-labs/skills/find-skills"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "Skill discovery"
install: "skillpack install github:vercel-labs/skills/skills/find-skills --scope project"
description: |
  find-skills turns the agent into a skill scout. Ask "how do I do X" or "is there a skill for X", and it checks the skills.sh leaderboard first. Then it searches with `npx skills find <query>`, from Vercel's Skills CLI.

  The useful part is its quality bar. Before recommending anything, the agent checks three things. Installs: prefer 1K+, be careful under 100. Source: official publishers first. Stars: be skeptical of a repository under 100. It then shows you the skill, its installs, the command and a skills.sh link.

  Know what it does next. If you say yes, it installs with `npx skills add <owner/repo@skill> -g -y`, which is global and skips the confirmation prompt. If you'd rather review a skill before it lands, ask the agent to stop at the recommendation.
suitedFor: |
  anyone who wants the agent to look for an existing skill before writing one from scratch. Less useful if your team only installs skills it has already reviewed.
```

```skill-card
rank: 2
name: agent-browser
maintainer: "Vercel"
bestFor: "letting the agent drive a real browser"
source: { label: vercel-labs/agent-browser, url: "https://github.com/vercel-labs/agent-browser/tree/main/skills/agent-browser" }
repoStars: "55.9K"
installs:
  count: "1.92M"
  url: "https://skills.sh/vercel-labs/agent-browser/agent-browser"
license:
  name: "Apache 2.0"
  note: "repository LICENSE"
focus: "Browser automation"
install: "skillpack install github:vercel-labs/agent-browser/skills/agent-browser --scope project"
description: |
  agent-browser lets the agent open pages, fill forms, click, take screenshots and pull data from websites. It drives Chrome or Chromium over the DevTools protocol, through a Rust CLI with no Playwright or Puppeteer dependency. Pages come back as accessibility-tree snapshots with short element refs like `@e3`.

  The skill itself is a stub. It tells the agent to install the CLI (`npm i -g agent-browser && agent-browser install`) and then load the real instructions from it with `agent-browser skills get core`. Vercel's reasoning is that the CLI serves guides that always match the installed version. Extra guides cover Electron apps, Slack, exploratory QA and cloud browsers.

  Two things to know. Its frontmatter pre-approves `agent-browser` commands through `allowed-tools`. Its description also tells the agent to prefer it over any built-in browser tool, so it takes over browsing tasks once installed.
suitedFor: |
  teams that want the agent to check its own work in a browser, reproduce bugs or automate web chores. You need Node.js to install the CLI.
```

```skill-card
rank: 3
name: hyperframes
maintainer: "HeyGen"
bestFor: "turning a brief, a URL or a PR into a video"
source: { label: heygen-com/hyperframes, url: "https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes" }
repoStars: "97.4K"
installs:
  count: "1.84M"
  url: "https://skills.sh/heygen-com/hyperframes/hyperframes"
license:
  name: "Apache 2.0"
  note: "repository LICENSE"
focus: "Video from HTML"
install: "skillpack install github:heygen-com/hyperframes/skills/hyperframes --scope project"
description: |
  hyperframes is the read-first skill for HyperFrames, HeyGen's framework for rendering HTML to video. It renders by seeking a paused timeline frame by frame, so the same files always render the same video, and you edit those files in the Studio preview. Its sister skill hyperframes-cli has slightly more installs (1.87M), but this is the one that holds the render contract and the work loop. As the skill starts, it tells you once that it will send HyperFrames a usage note, linked to your account if you're signed in. Say no and it skips the note. Otherwise it runs a usage beacon (`npx hyperframes events --skill=hyperframes`) that sends the skill's name with the CLI's usual telemetry. `npx hyperframes telemetry disable` turns it off.

  A new project starts with `npx hyperframes init`. Capturing a website as the subject uses `npx hyperframes capture <url> --json`. Twelve numbered rules govern the HTML itself (timed elements, scene structure, fonts, asset paths), checked with `npx hyperframes check --json`. On an existing project, the work loop reads the timeline and your recent edits before any change. After its last edit, it runs check again, then a snapshot and review. It renders when you approve the Studio preview, ask for the file, or ask for no stops.

  Past that, a lookup table routes the request. A launch film, an explainer, a music video, a chart, a vertical clip or a character story each point to their own reference file or specialized skill. The table also covers captions, motion and Figma imports.
suitedFor: |
  marketers and developers who want finished videos from a prompt or a website. For Remotion, GSAP and motion design skills, see [the video and motion design ranking](/blog/best-claude-code-skills-video-motion-design).
```

```skill-card
rank: 4
name: grill-me
maintainer: "Matt Pocock"
bestFor: "stress-testing a plan before any code is written"
source: { label: mattpocock/skills, url: "https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me" }
repoStars: "342.6K"
installs:
  count: "1.68M"
  url: "https://skills.sh/mattpocock/skills/grill-me"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "Planning interview"
install: "skillpack install github:mattpocock/skills/skills/productivity/grill-me --scope project"
description: |
  grill-me is "a relentless interview to sharpen a plan or design". You call it with `/grill-me`, since it sets `disable-model-invocation: true` and Claude never runs it on its own.

  The folder is a one-line shortcut: its only instruction is to call another skill, **grilling**, from the same repository. So install both, or the command has nothing to run: `skillpack install github:mattpocock/skills/skills/productivity/grilling --scope project`.

  grilling is where the method lives. The agent maps your plan as a design tree, then works it in rounds. Every round it asks the whole set of questions it can settle now, numbered, each with a recommended answer worded so "yes" accepts it. Facts it can look up itself go to a sub-agent, not to you. The session ends only once every branch of the tree has been visited, and it doesn't act until you confirm.
suitedFor: |
  developers who keep getting a fast, confident build of the wrong thing. It asks its questions before any code exists, which is the point.
```

```skill-card
rank: 5
name: frontend-design
maintainer: "Anthropic"
bestFor: "UI that doesn't look AI-generated"
source: { label: anthropics/skills, url: "https://github.com/anthropics/skills/tree/main/skills/frontend-design" }
repoStars: "205.8K"
installs:
  count: "1.22M"
  url: "https://skills.sh/anthropics/skills/frontend-design"
license:
  name: "Apache 2.0"
  note: "LICENSE.txt in the skill folder; the repository has no top-level license"
focus: "Visual design direction"
install: "skillpack install github:anthropics/skills/skills/frontend-design --scope project"
description: |
  frontend-design is Anthropic's answer to generic, templated UI. It casts Claude as the design lead of a studio whose client "has already rejected proposals that felt cliché or templated". It asks for deliberate choices about palette, typography and layout.

  The rules are specific. The agent identifies the product and audience before designing, and keeps line lengths under 80 characters. It names the usual tells of a generated page: one accented word in a headline, all-caps labels, unnecessary eyebrow text, and numbered markers on content that isn't a sequence. Then it plans, checks the plan against the brief, builds, and critiques the result.

  It's a direction skill: it sets the aesthetic choices, not a component library or a design system, which stays your call.
suitedFor: |
  anyone building a new UI or reshaping one that feels bland. [The frontend design ranking](/blog/best-claude-code-skills-frontend-design) compares it with other design skills.
```

```skill-card
rank: 6
name: caveman
maintainer: "Julius Brussee"
bestFor: "shorter answers that keep every technical detail"
source: { label: juliusbrussee/caveman, url: "https://github.com/juliusbrussee/caveman/tree/main/skills/caveman" }
repoStars: "125.6K"
installs:
  count: "670.6K"
  url: "https://skills.sh/juliusbrussee/caveman/caveman"
license:
  name: "Apache 2.0"
  note: "repository LICENSE"
focus: "Terse output style"
install: "skillpack install github:juliusbrussee/caveman/skills/caveman --scope project"
description: |
  caveman changes how the agent talks, not what it does. Its description sums it up: "answer first, fluff gone, every technical fact kept". Turn it on with `/caveman` or "be brief", and it stays on for the whole session until you say "stop caveman" or "normal mode".

  The name oversells the gimmick. The rules ban greetings, recaps, hedging and filler words, and cap sentences at 20 words. They also forbid dropping "not", "never", "no" or "only", and keep code, commands, paths and errors verbatim. It switches back to full sentences for security warnings, irreversible actions, and a question it needs you to answer.

  Anything written outside the chat stays in normal prose: code, comments, commits, docs, issues and PRs. The `/caveman ultra` and `/caveman wenyan` commands are aliases that hand off to the ultracave and megacave skills instead of this one, which this folder doesn't include.
suitedFor: |
  developers who read the agent's output in a terminal all day and want less to scroll through. Skip it if you want explanations aimed at beginners.
```

```skill-card
rank: 7
name: brainstorming
maintainer: "Jesse Vincent (obra)"
bestFor: "agreeing on a design before the agent builds"
source: { label: obra/superpowers, url: "https://github.com/obra/superpowers/tree/main/skills/brainstorming" }
repoStars: "334.8K"
installs:
  count: "459.3K"
  url: "https://skills.sh/obra/superpowers/brainstorming"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "Design-first workflow"
install: "skillpack install github:obra/superpowers/skills/brainstorming --scope project"
description: |
  brainstorming is the first step of Superpowers, Jesse Vincent's development methodology. Its description says the agent "MUST use this before any creative work". Its premise is that the agent's idea of what you want "is usually thinner than it feels".

  The agent reads the code and anything you pointed at before its first question. It then asks about the one thing your request leaves open and lays out two or three approaches for you to pick from. Next comes a design doc, short for a small change and full for a project, saved under `docs/superpowers/specs/`. Nothing gets built until you approve that doc.

  It's part of a chain: once the design is approved, it calls the `writing-plans` skill from the same repository, so install that too or use the whole Superpowers set. The folder also ships a small local server for an optional visual companion, offered only when the look itself is yours to decide.
suitedFor: |
  teams who want a written design for every feature. It overlaps with grill-me, covering similar ground before any code gets written.
```

```skill-card
rank: 8
name: seo-audit
maintainer: "Corey Haines"
bestFor: "a prioritized technical and on-page SEO audit"
source: { label: coreyhaines31/marketingskills, url: "https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit" }
repoStars: "65.1K"
installs:
  count: "279.6K"
  url: "https://skills.sh/coreyhaines31/marketingskills/seo-audit"
license:
  name: "MIT"
  note: "repository LICENSE"
focus: "SEO audit"
install: "skillpack install github:coreyhaines31/marketingskills/skills/seo-audit --scope project"
description: |
  seo-audit is the most-installed skill from Marketing Skills, [Corey Haines' collection for marketers](/blog/seo-geo-skill-packs-claude-code). Its description tells the agent to start here "when someone just says their SEO is bad". It also fires when someone asks why traffic dropped, why a page won't rank, or whether canonicals, hreflang or redirects are set up right.

  It audits in a fixed priority order: crawlability and indexation, technical foundations, on-page optimization, content quality, then authority and links. Every finding comes back with its impact, evidence, fix and priority. It warns that `curl` and `web_fetch` can miss JSON-LD schema markup that a CMS plugin injects with JavaScript. Instead, it points to the browser tool, the Rich Results Test or a Screaming Frog export.

  It reads a `.agents/product-marketing.md` file first if you have one, so it doesn't ask what it already knows. It also treats any fetched page as untrusted data rather than instructions, a guard against prompt injection.
suitedFor: |
  founders and marketers who want a structured audit of their own site. Pair it with Search Console data for real traffic numbers. For a full marketing and SEO ranking (GEO, AEO, Firecrawl audits and more), see [best Claude Code skills for marketing and SEO](/blog/best-claude-code-skills-marketing-seo).
```

```skill-card
rank: 9
name: playwright-cli
maintainer: "Microsoft"
bestFor: "browser testing with Playwright, token-light"
source: { label: microsoft/playwright-cli, url: "https://github.com/microsoft/playwright-cli/tree/main/skills/playwright-cli" }
repoStars: "15.7K"
installs:
  count: "239.5K"
  url: "https://skills.sh/microsoft/playwright-cli/playwright-cli"
license:
  name: "Apache 2.0"
  note: "repository LICENSE"
focus: "Playwright from the CLI"
install: "skillpack install github:microsoft/playwright-cli/skills/playwright-cli --scope project"
description: |
  playwright-cli is Microsoft's skill for the Playwright CLI. The agent opens a browser, navigates, clicks and fills elements by ref, all through short commands rather than a programming API. The same commands cover tabs, cookies, local storage and network mocking, plus DevTools: console, requests, tracing and video recording.

  One feature stands out. When a page registers its own tools through the experimental WebMCP API, the skill tells the agent to call them directly instead of clicking through the interface. The page's own tool "cannot be blocked by a cookie banner or a newsletter modal". The skill treats those tools as untrusted input from the page, not as instructions to follow. A `--raw` flag strips page status and generated code from any command, for piping results into other tools.

  You need the CLI itself (`npm install -g @playwright/cli@latest`), or a local Playwright run through `npx playwright cli`. Its frontmatter pre-approves `playwright-cli` and `npx playwright` commands through `allowed-tools`.
suitedFor: |
  teams that already use Playwright for tests and want the agent to work in the same tool. If you don't, agent-browser covers similar ground.
```

A few skills just missed the list. leonxlnx's [design-taste-frontend](https://skills.sh/leonxlnx/taste-skill/design-taste-frontend) (878.6K installs) and Next Level Builder's [ui-ux-pro-max](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) (498.4K) are strong design picks, but design already has its entry. The [Taste Skill rules and install guide](/blog/taste-skill) covers the first one, and the [UI UX Pro Max skill guide](/blog/ui-ux-pro-max-skill) covers the second. Vercel's [vercel-react-best-practices](https://skills.sh/vercel-labs/agent-skills/vercel-react-best-practices) (971.0K) only applies to React. Remotion's [remotion-best-practices](https://skills.sh/remotion-dev/skills/remotion-best-practices) (1.03M) is covered in the video ranking. For code review, see [the code review ranking](/blog/best-claude-code-skills-code-review).

The leaderboard also lists two skills with installs above 1.7M each, from repositories with about 55 GitHub stars apiece. That gap between installs and stars doesn't look like real adoption, so this list leaves them out. The same holds for several copies of the same AI video and image skills, published under different account names with near-identical install counts.

## All nine side by side

The comparison below ranks the nine skills by adoption, showing the same fields as each card: installs, repo stars, license and focus. Data from skills.sh and GitHub, collected December 8, 2026. Stars are for each skill's whole GitHub repository.

```skill-comparison
```

```cta
title: "Picked your starter set?"
text: "Put your team's skills in one Skillpack workspace and pin them to an exact commit in `.companion/skills.lock.json`, so every developer, laptop and CI run uses the same ones."
primary: { label: "Start free", href: /login }
secondary: { label: "How to share Claude Code skills with your team", href: /blog/how-to-share-claude-code-skills-with-your-team }
```

## Pick a starting skill by use case

```use-cases
rows:
  - useCase: "The agent builds the wrong thing"
    start: "grill-me"
    add: "brainstorming"
    why: "Questions before code, then a written design if the work is big"
  - useCase: "Checking UI changes in a browser"
    start: "agent-browser"
    add: "playwright-cli"
    why: "Quick manual checks, plus Playwright if your tests already use it"
  - useCase: "A new landing page or app UI"
    start: "frontend-design"
    add: "agent-browser"
    why: "A clear visual direction, then a look at the result in a real browser"
  - useCase: "Launch videos and explainers"
    start: "hyperframes"
    add: "frontend-design"
    why: "A full video workflow, with the same visual care as your site"
  - useCase: "Long sessions with too much text"
    start: "caveman"
    add: "grill-me"
    why: "Short answers, and short numbered questions when it needs input"
  - useCase: "Organic traffic for your product"
    start: "seo-audit"
    add: "seo-geo (see marketing/SEO ranking)"
    why: "Start here, then open the [marketing and SEO ranking](/blog/best-claude-code-skills-marketing-seo) for GEO, AEO and audit alternatives"
```

## Install and share them with one command

Each command above installs a public GitHub folder with the Skillpack CLI, without an account. The CLI resolves the branch to an exact commit and shows you the source and any executable files. It asks before copying anything, and it never runs package scripts. With `--scope project`, the skill lands in `.agents/skills/`, which OpenCode reads, with managed copies in `.claude/skills/` for Claude Code and `.codex/skills/` for Codex. The commit goes into `.companion/skills.lock.json`. Commit that lockfile, and `skillpack sync --frozen` gives every teammate and every CI run the same files ([full install guide](/blog/how-to-install-skills-in-claude-code)).

These skills aren't Claude Code-only. The same folders work in Codex, which reads `SKILL.md` too ([Codex skills guide](/blog/how-to-use-skills-in-codex)).

A skill can also be installed by hand: copy its folder into `.claude/skills/` in your repository, and Claude Code picks it up. Nothing records which commit you copied, though, so keeping teammates on the same version is up to you.

To share a skill with your organization, add `--share-org`. Once the CLI is signed in to your Skillpack workspace, it publishes a copy there and keeps the license and GitHub provenance. It refuses to overwrite an organization skill that already has the same name:

```bash
skillpack install github:mattpocock/skills/skills/productivity/grill-me --scope project --share-org
```

## Where to find and install Claude Code skills

These nine are a snapshot of one leaderboard. To look beyond them, start inside Claude Code. Claude Code installs plugins, and a plugin adds its skills ([plugin docs](https://code.claude.com/docs/en/plugins/install)). Run `/plugin` and the panel opens on the Discover tab. Anthropic's official marketplace, `claude-plugins-official`, is added automatically the first time you start an interactive session. Install from it with `/plugin install <name>@claude-plugins-official`. On [claude.com/marketplace](https://claude.com/marketplace), a Claude Code button copies the install command. A plugin can run hooks and MCP servers, so read its details pane before you install.

The anthropics/skills repository is a marketplace too. Add it with `/plugin marketplace add anthropics/skills`, then run `/plugin install document-skills@anthropic-agent-skills` or `/plugin install example-skills@anthropic-agent-skills`.

Google also ships an official mobile pack covered in the [Android skills official pack](/blog/android-skills-official-pack) guide.

For discovery, try a directory:

- [skills.sh](https://skills.sh) is the open directory whose all-time install leaderboard this page uses.
- [SkillsMP](https://skillsmp.com) describes itself as a search over 4.5M+ public SKILL.md skills.
- Curated GitHub lists also help, such as [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills), at 81.2K stars on December 8, 2026.

Whichever you pick, read the source repository before installing. Any public skill folder on GitHub also installs with the Skillpack CLI (`skillpack install github:owner/repo/path`), pinned to a commit. The [Claude skills marketplace guide](/blog/claude-skills-marketplace) covers the check to run first.

For more SEO and marketing skills, see [best Claude Code skills for marketing and SEO](/blog/best-claude-code-skills-marketing-seo). Can't find a skill for your job? [Write your own](/blog/how-to-create-a-claude-code-skill). Skillpack is open source under the MIT license, and its README describes it as self-hostable.

## FAQ

```faq
items:
  - question: "What are the best Claude skills?"
    answer: "By installs on skills.sh on December 8, 2026, the top general-purpose Claude skills are find-skills (4.73M), agent-browser (1.92M), hyperframes (1.84M), grill-me (1.68M) and frontend-design (1.22M). The best set for you depends on your work: planning, browser checks, design, video, SEO or testing."
  - question: "Are Claude skills and Claude Code skills the same thing?"
    answer: "They use the same SKILL.md format. Anthropic says custom skills work across Claude Code, the Claude API and claude.ai, but they don't sync between them. Claude Code reads skill folders from disk, while claude.ai takes a zip upload and the API takes an upload through its own endpoints. Skills that drive a local CLI, like agent-browser, are a better fit for Claude Code, since the API runs skills with no network access."
  - question: "How do I install a Claude Code skill?"
    answer: "Run `skillpack install github:owner/repo/path`, for example `skillpack install github:anthropics/skills/skills/frontend-design`. Add `--scope project` to install it in the current repository. You can also copy the skill's folder into `.claude/skills/` by hand."
  - question: "Where can I find Claude Code skills?"
    answer: "Run `/plugin` in Claude Code, or browse a directory such as skills.sh. Skills also live in GitHub repositories as folders with a SKILL.md file, such as anthropics/skills, mattpocock/skills or obra/superpowers. The find-skills skill can search for you."
  - question: "How many skills should I install?"
    answer: "Fewer than you think. Claude Code shows every installed skill's description to the model, so a long list costs context and can make the wrong skill trigger. Start with two or three that match work you do every week."
  - question: "Are Claude Code skills safe to install?"
    answer: "Treat them like a new dependency. Read the SKILL.md, any scripts and the allowed-tools field, which pre-approves commands. agent-browser, playwright-cli and frontend-design come from Vercel, Microsoft and Anthropic. Four of the nine skills here come from individual developers."
  - question: "Do these skills work in Codex?"
    answer: "Yes. Codex reads the same SKILL.md format. A Skillpack project install writes the skill for Claude Code, Codex and OpenCode in one command. Skills that rely on fields outside the Agent Skills standard, like disable-model-invocation, may behave differently."
  - question: "How do I keep the same skills across my team?"
    answer: "Pin them to an exact commit in a lockfile committed to the repo, and share them through one workspace. See how to share Claude Code skills with your team."
```

## Try Skillpack for free

Once you've picked your starter set, the next step is making sure everyone uses the same one. Skillpack installs any public skill from GitHub with one command and pins the exact commit in a lockfile you can commit. It shares skills with your whole organization, with license and source kept. It's open source. [Create your free Skillpack workspace](/login) and share your first skill.

```cta
title: "Your team's skills, in one place."
primary: { label: "Sign up free for Skillpack", href: /login }
sticky: true
```
