---
title: "Remotes, pull requests, and collaborative development"
description: "Keep local and remote state distinct while integrating reviewed changes."
sidebar:
  order: 4
---

## What it is

Remotes give Git repositories names and locations; fetching updates remote-tracking references without merging local work. Pull combines fetching with a selected integration policy, while push attempts to update remote refs. Pull requests add a hosting-platform review workflow around a proposed diff.

Small, reviewable changes, explicit tests, and protected integration branches reduce coordination risk. A pull request is not a substitute for discussing significant design decisions.

## Why it matters

Keep local and remote state distinct while integrating reviewed changes.

## What to know

- [ ] Clone, remote, fetch, pull, push, and tracking branches
- [ ] Pull requests, review comments, checks, and required approvals
- [ ] Fork-based versus shared-repository collaboration
- [ ] Merge strategies and protected branches
- [ ] Reviewable commits, description, evidence, and follow-up fixes

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Git fundamentals and branching.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [GitHub Docs: GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) — Follow branch, commit, review, and merge steps.
- **Watch · YouTube:** [GitHub: How to create a pull request in 4 min](https://www.youtube.com/watch?v=nCKdihvneS0) — Follow the branch-to-review-to-merge workflow.
- **Watch · YouTube:** [Boot.dev: Git and GitHub — full course](https://www.youtube.com/watch?v=rH3zE7VlIMs) — Select 1:46:23–2:24:42 for remotes, GitHub, and forks.
- **Read · book chapter:** [Pro Git: Working with Remotes](https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes) — Distinguish fetch, pull, push, and remote-tracking refs.
- **Read · book chapter:** [Pro Git: Distributed Workflows](https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows) — Compare centralized, integration-manager, and hierarchical workflows.
- **Read · guide:** [GitHub Docs: About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests) — Understand review, discussion, and integration boundaries.
- **Read · guide:** [GitHub Docs: Pull request merges](https://docs.github.com/en/pull-requests/reference/pull-request-merges) — Compare merge commit, squash, and rebase strategies.
- **Read · guide:** [GitHub Docs: About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) — Read status checks, review requirements, and force-push protections.

## Practice

- Use two local clones of a practice repository to demonstrate why fetch is not integration.
- Draft a pull request with change summary, risks, testing evidence, and a rollback plan; simulate a review and update it.

## Readiness check

Trace what each clone and the remote contain before and after fetch, review, merge, and synchronization.

## Related topics

- [Git fundamentals and the commit graph](/technical-foundations/developer-tooling-and-workflow/git-fundamentals/)
- [Branching, merging, rebasing, and conflicts](/technical-foundations/developer-tooling-and-workflow/branching-merging-rebasing/)
- [Trunk-based development and branching strategies](/technical-foundations/developer-tooling-and-workflow/branching-and-integration-strategies/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
