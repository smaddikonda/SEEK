---
title: "Branching, merging, rebasing, and conflicts"
description: "Integrate divergent changes without losing intent or rewriting shared history accidentally."
sidebar:
  order: 2
---

## What it is

Branches allow independent changes to share a common ancestor. A merge integrates histories, sometimes by moving a pointer and sometimes by creating a commit with multiple parents. Rebase reapplies changes onto a different base and normally creates new commit identities.

A conflict signals that Git cannot resolve competing changes automatically. Resolve the desired behavior, not just the markers; run tests after integration. Avoid rewriting history that others already depend on unless the team has explicitly coordinated it.

## Why it matters

Integrate divergent changes without losing intent or rewriting shared history accidentally.

## What to know

- [ ] Common ancestor and fast-forward versus three-way merge
- [ ] Rebase, commit identities, and shared history
- [ ] Text versus semantic conflicts
- [ ] Inspecting conflict stages; aborting or continuing integration
- [ ] Merge, squash, or rebase tradeoffs and verification

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Git fundamentals.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · book chapter:** [Pro Git: Basic Branching and Merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) — Work through fast-forward and three-way merge examples.
- **Watch · YouTube:** [Boot.dev: Git and GitHub — full course](https://www.youtube.com/watch?v=rH3zE7VlIMs) — Watch 49:19–1:36:16 for branching, merging, and rebasing; see 2:41:25 for conflicts.
- **Watch · YouTube:** [MIT Missing Semester: Version Control (Git)](https://www.youtube.com/watch?v=2sjqTHE0zok) — Start with the data model, then select the command demonstrations that match the exercise.
- **Read · book chapter:** [Pro Git: Branches in a Nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell) — Trace branch creation and HEAD movement.
- **Read · book chapter:** [Pro Git: Rebasing](https://git-scm.com/book/en/v2/Git-Branching-Rebasing) — Follow the rewrite example and the warning about shared commits.
- **Read · focused reference:** [Git reference: git-merge](https://git-scm.com/docs/git-merge) — Read conflict resolution and abort behavior.
- **Read · guide:** [GitHub Docs: Pull request merges](https://docs.github.com/en/pull-requests/reference/pull-request-merges) — Compare merge commit, squash, and rebase strategies.
- **Read · guide:** [MIT Missing Semester: Version Control (Git)](https://missing.csail.mit.edu/2020/version-control/) — Read the snapshot DAG, staging, and relevant command examples.

## Practice

- Create divergent branches with both a conflict and a nonconflicting change; merge them and test the merged behavior.
- Repeat with rebase in a disposable clone; compare the graphs and abort a deliberately bad resolution.

## Readiness check

Choose an integration strategy for a shared release branch and demonstrate a conflict resolution without losing either intended change.

## Related topics

- [Git fundamentals and the commit graph](/technical-foundations/developer-tooling-and-workflow/git-fundamentals/)
- [Reverting, resetting, cherry-picking, and recovering changes](/technical-foundations/developer-tooling-and-workflow/git-history-recovery/)
- [Trunk-based development and branching strategies](/technical-foundations/developer-tooling-and-workflow/branching-and-integration-strategies/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
