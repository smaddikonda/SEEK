---
title: "Monorepos, polyrepos, and repository organization"
description: "Choose repository boundaries without confusing them with runtime or team boundaries."
sidebar:
  order: 14
---

## What it is

A monorepo holds multiple projects in one version-controlled repository; a polyrepo approach splits them across repositories. Monorepos can support atomic cross-project changes and shared tooling. Separate repositories can support independent ownership, access controls, and release cadence.

Neither choice eliminates dependency management or architecture boundaries. Build graph accuracy, review scope, ownership, compatibility, and tooling matter more than the number of repositories.

## Why it matters

Choose repository boundaries without confusing them with runtime or team boundaries.

## What to know

- [ ] Atomic changes versus independent releases
- [ ] Ownership and access boundaries; code owners and reviews
- [ ] Shared packages, dependency graphs, and affected builds
- [ ] CI scaling, workspace tooling, and versioning
- [ ] Migration costs and coordination across repositories

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Git; builds; package dependencies.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Monorepo Tools: Monorepo explained](https://monorepo.tools/) — Compare atomic changes, dependency graphs, incremental builds, and access boundaries.
- **Watch · YouTube:** [Fireship: Monorepos — How the Pros Scale Huge Software Projects](https://www.youtube.com/watch?v=9iU_IE6vnJ8) — Compare affected builds, shared code, and repository tooling.
- **Watch · YouTube:** [Monorepo vs Multirepo Explained](https://www.youtube.com/watch?v=nAcFjYXnJVE) — Compare repository boundaries; do not assume one layout fits all teams.
- **Read · case study:** [Google Research: Why Google Stores Billions of Lines of Code in a Single Repository](https://research.google/pubs/why-google-stores-billions-of-lines-of-code-in-a-single-repository/) — Read the motivation and tradeoffs; Google-scale tooling is not a default prescription.
- **Read · guide:** [Bazel: Concepts and terminology](https://bazel.build/concepts/build-ref) — Connect packages, targets, labels, and dependency graphs.
- **Read · guide:** [npm Docs: Workspaces](https://docs.npmjs.com/cli/using-npm/workspaces) — Inspect one practical multi-package repository layout.
- **Read · guide:** [Bazel: Dependencies](https://bazel.build/concepts/dependencies) — Compare declared and actual dependencies and the build graph.
- **Read · guide:** [DORA: Version control](https://dora.dev/capabilities/version-control/) — Read the guidance on versioning production artifacts and environments.

## Practice

- Compare options for three services and a shared library with different release cadences and access requirements.
- Sketch a workspace graph and identify which tests should run for a leaf change versus a shared dependency change.

## Readiness check

Recommend a repository layout for a team, including what would make you revisit it as ownership or build times change.

## Related topics

- [Build systems and task runners](/technical-foundations/developer-tooling-and-workflow/build-systems-and-task-runners/)
- [Trunk-based development and branching strategies](/technical-foundations/developer-tooling-and-workflow/branching-and-integration-strategies/)
- [Semantic versioning, tags, and release management](/technical-foundations/developer-tooling-and-workflow/release-versioning/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
