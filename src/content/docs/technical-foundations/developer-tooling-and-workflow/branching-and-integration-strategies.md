---
title: "Trunk-based development and branching strategies"
description: "Select integration frequency, release isolation, and safeguards that fit the team's delivery model."
sidebar:
  order: 5
---

## What it is

Trunk-based development integrates small changes frequently into a shared mainline. Short-lived branches, continuous integration, and feature flags can separate integration from release. Long-lived release or feature branches create isolation but also accumulate divergence and merge risk.

The right approach depends on release obligations, team size, automated confidence, and supported versions. Protect shared branches with checks and keep recovery procedures explicit.

## Why it matters

Select integration frequency, release isolation, and safeguards that fit the team's delivery model.

## What to know

- [ ] Trunk-based development, short-lived branches, release branches
- [ ] Integration versus release; feature flags and compatible changes
- [ ] Merge queues, review latency, and continuous integration
- [ ] Multiple supported versions and backports
- [ ] Branch policies, rollback, and integration health

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Git branching and collaboration.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [DORA: Trunk-based development](https://dora.dev/capabilities/trunk-based-development/) — Connect small batches and frequent integration to delivery performance.
- **Watch · YouTube:** [A Professional Git Workflow: Trunk-Based Development Walkthrough](https://www.youtube.com/watch?v=rIcHdVcuPzw) — Follow the short-lived branch, integration, and release workflow; compare it with your team's constraints.
- **Watch · YouTube:** [Design Your Version Control Workflow](https://www.youtube.com/watch?v=Xs9AJDqkiUs) — Select the branching strategy, repository layout, and release sections.
- **Read · guide:** [Trunk Based Development: Short-lived feature branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/) — Compare small branches, merge frequency, and feature flags.
- **Read · guide:** [DORA: Continuous integration](https://dora.dev/capabilities/continuous-integration/) — Learn frequent integration and quick feedback.
- **Read · guide:** [GitHub Docs: GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) — Follow branch, commit, review, and merge steps.
- **Read · guide:** [GitHub Docs: About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) — Read status checks, review requirements, and force-push protections.
- **Read · book chapter:** [Pro Git: Distributed Workflows](https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows) — Compare centralized, integration-manager, and hierarchical workflows.

## Practice

- Choose a workflow for a continuously deployed service and a library with two maintained major versions.
- Design a branch policy that limits divergence without forcing unreviewed production changes.

## Readiness check

Explain how your chosen strategy handles concurrent changes, delayed releases, urgent fixes, and rollback.

## Related topics

- [Remotes, pull requests, and collaborative development](/technical-foundations/developer-tooling-and-workflow/collaborative-version-control/)
- [Semantic versioning, tags, and release management](/technical-foundations/developer-tooling-and-workflow/release-versioning/)
- [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
