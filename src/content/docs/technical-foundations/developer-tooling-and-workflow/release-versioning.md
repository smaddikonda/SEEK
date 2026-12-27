---
title: "Semantic versioning, tags, and release management"
description: "Make releases discoverable, compatible, traceable, and reproducible."
sidebar:
  order: 6
---

## What it is

Version numbers communicate compatibility commitments, not merely chronology. Under Semantic Versioning, a breaking change to a declared public API increments the major version; backwards-compatible additions increment minor; backwards-compatible fixes increment patch. Pre-release identifiers convey instability.

A release associates an immutable source revision, built artifact, version, release notes, and verification evidence. Deployments may promote the same artifact through several environments, and rolling back code may not reverse data changes.

## Why it matters

Make releases discoverable, compatible, traceable, and reproducible.

## What to know

- [ ] Public API, major/minor/patch, and prereleases
- [ ] Git annotated tags, immutable artifacts, and release notes
- [ ] Compatibility tests and deprecation policy
- [ ] Build-once/promote and artifact provenance
- [ ] Rollback versus roll-forward; schema compatibility

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Git fundamentals and basic API contracts.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · specification:** [Semantic Versioning 2.0.0](https://semver.org/) — Read public API requirements, major/minor/patch, and prerelease rules.
- **Watch · YouTube:** [Managing releases using Git tags and semantic versioning (DrupalCon)](https://www.youtube.com/watch?v=G5D-WZqzRw4) — Focus on versioned releases and tag-to-artifact traceability.
- **Watch · YouTube:** [How to Manage Releases with Semantic Versioning and Git Tags](https://www.youtube.com/watch?v=4wPjo5C-v8Y) — Follow the release version and tag examples.
- **Read · book chapter:** [Pro Git: Tagging](https://git-scm.com/book/en/v2/Git-Basics-Tagging) — Compare annotated and lightweight tags, and tag publication.
- **Read · guide:** [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) — Use human-facing change categories and unreleased changes.
- **Read · guide:** [GitHub Docs: About releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) — Distinguish Git tags, release notes, and binary assets.
- **Read · guide:** [The Twelve-Factor App: Build, release, run](https://12factor.net/build-release-run) — Trace source to immutable release and running process.
- **Read · guide:** [DORA: Version control](https://dora.dev/capabilities/version-control/) — Read the guidance on versioning production artifacts and environments.

## Practice

- Classify a breaking field removal, a new optional field, and a bug fix; justify versions.
- Plan a release linking a tag to a digest, tests, changelog, and recovery instructions.

## Readiness check

Describe how a consumer can identify a compatible release, verify its origin, and recover from a failed deployment.

## Related topics

- [Reverting, resetting, cherry-picking, and recovering changes](/technical-foundations/developer-tooling-and-workflow/git-history-recovery/)
- [Build systems and task runners](/technical-foundations/developer-tooling-and-workflow/build-systems-and-task-runners/)
- [Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
