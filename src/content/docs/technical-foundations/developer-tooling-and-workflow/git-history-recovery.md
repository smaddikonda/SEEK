---
title: "Reverting, resetting, cherry-picking, and recovering changes"
description: "Choose the least disruptive recovery operation and preserve work when a mistake happens."
sidebar:
  order: 3
---

## What it is

Git offers distinct operations for undoing work. Revert creates a compensating commit; reset changes a ref and may also modify the index or working tree; restore copies selected file content; cherry-pick applies a selected commit as a new change. Local reflogs record ref movement for a limited period and can help recover previously reachable commits.

Inspect state first and preserve a branch or copy of work you want to keep. Prefer history-preserving fixes on shared branches.

## Why it matters

Choose the least disruptive recovery operation and preserve work when a mistake happens.

## What to know

- [ ] Revert versus reset versus restore
- [ ] Soft, mixed, and hard reset effects
- [ ] Reflog entries, reachability, and retention limits
- [ ] Cherry-pick purpose, conflicts, and duplicate changes
- [ ] Recovery branch and bisect for regressions

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Commit graph; branches.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · book chapter:** [Pro Git: Reset Demystified](https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified) — Trace the three trees and compare reset modes.
- **Watch · YouTube:** [Boot.dev: Git and GitHub — full course](https://www.youtube.com/watch?v=rH3zE7VlIMs) — Select 1:36:16 (reset), 2:32:14 (reflog), and 3:44:22 (revert and cherry-pick).
- **Watch · YouTube:** [MIT Missing Semester: Version Control (Git)](https://www.youtube.com/watch?v=2sjqTHE0zok) — Start with the data model, then select the command demonstrations that match the exercise.
- **Read · book chapter:** [Pro Git: Undoing Things](https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things) — Choose unstaging or restoration without deleting wanted changes.
- **Read · focused reference:** [Git reference: git-restore](https://git-scm.com/docs/git-restore) — Compare working tree and index restore targets.
- **Read · focused reference:** [Git reference: git-revert](https://git-scm.com/docs/git-revert) — Read the ordinary revert and merge-revert cautions.
- **Read · focused reference:** [Git reference: git-cherry-pick](https://git-scm.com/docs/git-cherry-pick) — Read commit selection, conflicts, and abort behavior.
- **Read · focused reference:** [Git reference: git-reflog](https://git-scm.com/docs/git-reflog) — Read the local reflog safety net and expiration limits.
- **Read · book chapter:** [Pro Git: Revision Selection](https://git-scm.com/book/en/v2/Git-Tools-Revision-Selection) — Read reflog and ancestry notation; recover a local commit.
- **Read · book chapter:** [Pro Git: Debugging with Git](https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git) — Use blame and bisect to narrow down a regression.

## Practice

- In a disposable repository, revert a bad published commit and compare with resetting an unpublished branch.
- Recover a detached or reset commit using the reflog; apply one narrow fix to a release branch with cherry-pick.

## Readiness check

Given staged, unstaged, local committed, and shared committed mistakes, select and demonstrate a safe operation for each.

## Related topics

- [Git fundamentals and the commit graph](/technical-foundations/developer-tooling-and-workflow/git-fundamentals/)
- [Branching, merging, rebasing, and conflicts](/technical-foundations/developer-tooling-and-workflow/branching-merging-rebasing/)
- [Semantic versioning, tags, and release management](/technical-foundations/developer-tooling-and-workflow/release-versioning/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
