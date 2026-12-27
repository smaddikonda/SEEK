---
title: "Developer tooling and engineering workflow"
description: "Work effectively with source control, local tools, dependencies, build systems, and shared development workflows."
sidebar:
  order: 0
---

Work with the tools and conventions that turn individual code into repeatable, collaborative engineering work. Learn the state model behind each tool, then practice a complete change from local development to reviewed, versioned artifact. This is language-independent; commands and examples are illustrative rather than requirements to use a particular stack.

## How to use this track

If you are new to professional development, begin with command-line fundamentals, then Git fundamentals, integration, and a reproducible local setup. Experienced engineers can target gaps such as recovering changes, dependency resolution, or build graphs. Use an isolated practice repository and avoid experimenting with destructive history or filesystem operations on shared work.

Each of the 14 topics follows SEEK's [topic format](/start-here/topic-format/). Core means foundational to this track; role-dependent topics matter for particular workloads or organizations.

## Topics

### Version control and collaboration

| Topic | What to focus on | Depth | Priority |
|---|---|---|---|
| [Git fundamentals and the commit graph](/technical-foundations/developer-tooling-and-workflow/git-fundamentals/) | Reason about history, staged changes, and branch pointers before choosing a command. | Implement | Core |
| [Branching, merging, rebasing, and conflicts](/technical-foundations/developer-tooling-and-workflow/branching-merging-rebasing/) | Integrate divergent changes without losing intent or rewriting shared history accidentally. | Implement | Core |
| [Reverting, resetting, cherry-picking, and recovering changes](/technical-foundations/developer-tooling-and-workflow/git-history-recovery/) | Choose the least disruptive recovery operation and preserve work when a mistake happens. | Implement | Core |
| [Remotes, pull requests, and collaborative development](/technical-foundations/developer-tooling-and-workflow/collaborative-version-control/) | Keep local and remote state distinct while integrating reviewed changes. | Implement | Core |
| [Trunk-based development and branching strategies](/technical-foundations/developer-tooling-and-workflow/branching-and-integration-strategies/) | Select integration frequency, release isolation, and safeguards that fit the team's delivery model. | Defend | Core |
| [Semantic versioning, tags, and release management](/technical-foundations/developer-tooling-and-workflow/release-versioning/) | Make releases discoverable, compatible, traceable, and reproducible. | Apply | Core |

### Command line and automation

| Topic | What to focus on | Depth | Priority |
|---|---|---|---|
| [Linux and command-line fundamentals](/technical-foundations/developer-tooling-and-workflow/command-line-fundamentals/) | Navigate files, inspect processes, and execute commands deliberately. | Implement | Core |
| [Pipes, redirection, and text-processing utilities](/technical-foundations/developer-tooling-and-workflow/streams-and-text-processing/) | Compose small commands to inspect and transform data without losing diagnostic information. | Implement | Core |
| [Shell scripting and automation](/technical-foundations/developer-tooling-and-workflow/shell-scripting/) | Turn repeatable, bounded command sequences into reliable scripts. | Implement | Core |
| [Environment variables and application configuration](/technical-foundations/developer-tooling-and-workflow/environment-configuration/) | Separate environment-specific settings and secrets from versioned source code. | Apply | Core |

### Build and development workflow

| Topic | What to focus on | Depth | Priority |
|---|---|---|---|
| [Package managers and dependency resolution](/technical-foundations/developer-tooling-and-workflow/package-managers-and-dependencies/) | Control dependency graphs, compatibility, and repeatability across environments. | Apply | Core |
| [Build systems and task runners](/technical-foundations/developer-tooling-and-workflow/build-systems-and-task-runners/) | Reason about targets, dependencies, incremental work, and reproducible artifacts. | Apply | Core |
| [Local development environments and debugging tools](/technical-foundations/developer-tooling-and-workflow/local-development-environments/) | Make a project runnable by teammates and diagnose failures with evidence. | Implement | Core |
| [Monorepos, polyrepos, and repository organization](/technical-foundations/developer-tooling-and-workflow/repository-organization/) | Choose repository boundaries without confusing them with runtime or team boundaries. | Defend | Role-dependent |

## Suggested routes

- **Every engineer:** Command-line fundamentals → Git fundamentals → Branching, merging, rebasing, and conflicts → Remotes, pull requests, and collaborative development → Local development environments.
- **Automation and delivery:** Pipes and text processing → Shell scripting → Environment configuration → Dependencies → Build systems and release versioning.
- **Senior and platform engineers:** Branching strategies → Repository organization → Build systems and dependency boundaries → Delivery, testing, and platform engineering.

## Track self-assessment

- Explain the Git state model and recover an unpublished commit without destroying shared history.
- Build and run a small project with documented setup, pinned dependencies, an automated check, and a versioned release.
- Diagnose a configuration or build failure from evidence and explain which changes are safe to automate.

## Books for deeper study

| Book | Best use | Access |
|---|---|---|
| [Pro Git — Scott Chacon and Ben Straub](https://git-scm.com/book/en/v2) | The most useful starting reference for Git's data model, branches, history, and collaboration. | Free online; print edition is paid. |
| [The Linux Command Line — William Shotts](https://linuxcommand.org/tlcl.php) | Learn the shell, file handling, pipelines, and scripting through small exercises. | Free author-provided edition; commercial editions paid. |
| [Software Engineering at Google — Winters, Manshreck, and Wright](https://abseil.io/resources/swe-book) | Selected chapters on version control, build systems, code review, and dependencies at scale. | Free online; print edition paid. |

## Overarching courses and practical resources

- [MIT Missing Semester (2026)](https://missing.csail.mit.edu/2026/) — Free practical lectures and exercises; use Version Control, Command-line Environment, Development Environment and Tools, and Packaging and Shipping Code first.
- [MIT Missing Semester (2020)](https://missing.csail.mit.edu/2020/) — Free notes and videos on shell scripting, data wrangling, Git, and metaprogramming.
- [DORA: Version control](https://dora.dev/capabilities/version-control/) — Free capability guide; connect tooling decisions to delivery and collaboration.

## Related tracks

- [Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/): Understand processes, files, and execution beneath your tools.
- [Software construction and low-level design](/technical-foundations/software-construction-and-lld/): Design, review, and test the code you change.
- [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/): Build, test, release, orchestrate, and provide self-service at scale.
