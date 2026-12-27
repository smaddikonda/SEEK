---
title: "Git fundamentals and the commit graph"
description: "Reason about history, staged changes, and branch pointers before choosing a command."
sidebar:
  order: 1
---

## What it is

Git records snapshots of tracked files in commits. Each commit references a tree and its parent or parents; the resulting directed acyclic graph is history. Branch names are movable references to commits, and HEAD usually identifies the checked-out branch. A working tree, the index (staging area), and a commit are distinct states.

A command can move a reference, copy content between states, or create a new commit. Thinking in these terms is more reliable than memorizing a command for every situation.

## Why it matters

Reason about history, staged changes, and branch pointers before choosing a command.

## What to know

- [ ] Working tree, index, HEAD, and tracked versus untracked files
- [ ] Commit identity, parents, trees, DAGs, and references
- [ ] Status, diff, add, commit, and log
- [ ] Branch pointers, detached HEAD, and ignored files
- [ ] Commit boundaries and messages that reveal intent

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Basic files and command-line familiarity.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [MIT Missing Semester: Version Control (Git)](https://missing.csail.mit.edu/2020/version-control/) — Read the snapshot DAG, staging, and relevant command examples.
- **Watch · YouTube:** [MIT Missing Semester: Version Control (Git)](https://www.youtube.com/watch?v=2sjqTHE0zok) — Start with the data model, then select the command demonstrations that match the exercise.
- **Watch · YouTube:** [Boot.dev: Git and GitHub — full course](https://www.youtube.com/watch?v=rH3zE7VlIMs) — Watch 12:01–39:14 for repositories and objects, then practice staging and commits.
- **Read · book chapter:** [Pro Git: Recording Changes](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository) — Follow working tree, staged changes, commits, and ignored files.
- **Read · book chapter:** [Pro Git: Viewing Commit History](https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History) — Use log and patch views to explain a change.
- **Read · book chapter:** [Pro Git: Git Objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects) — Read blobs, trees, commits, and object identity; skip plumbing details initially.
- **Read · book chapter:** [Pro Git: Git References](https://git-scm.com/book/en/v2/Git-Internals-Git-References) — Trace HEAD, branch refs, and tags to commits.
- **Read · guide:** [Pro Git: Getting Started — What is Git?](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) — Compare snapshots with deltas and learn the three states.

## Practice

- Create a repository with three commits, stage only one of two edited files, and predict each diff before committing.
- Draw the commit graph and label HEAD, branch pointers, and the staged content after switching branches.

## Readiness check

Explain what changes when you stage, commit, switch branches, and edit a file without committing.

## Related topics

- [Branching, merging, rebasing, and conflicts](/technical-foundations/developer-tooling-and-workflow/branching-merging-rebasing/)
- [Reverting, resetting, cherry-picking, and recovering changes](/technical-foundations/developer-tooling-and-workflow/git-history-recovery/)
- [Remotes, pull requests, and collaborative development](/technical-foundations/developer-tooling-and-workflow/collaborative-version-control/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
