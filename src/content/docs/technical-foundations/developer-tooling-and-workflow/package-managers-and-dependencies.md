---
title: "Package managers and dependency resolution"
description: "Control dependency graphs, compatibility, and repeatability across environments."
sidebar:
  order: 11
---

## What it is

A package manager resolves declared constraints against available versions, downloads artifacts, and installs a dependency graph. Direct dependencies and transitive dependencies can differ substantially. A manifest declares intent, while a lockfile often records a resolved graph; behavior varies by ecosystem.

Installations depend on platforms, registries, integrity metadata, and install scripts. Pinning alone does not guarantee trust or bit-identical output. Update deliberately and test the resulting artifact.

## Why it matters

Control dependency graphs, compatibility, and repeatability across environments.

## What to know

- [ ] Manifests, registries, direct and transitive dependencies
- [ ] Version ranges, conflicts, resolution and lockfiles
- [ ] Frozen installation, checksums, and platform-specific artifacts
- [ ] Private registries, dependency provenance, and install scripts
- [ ] Updates, vulnerabilities, and reproducible environments

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Release versioning; basic build tools.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [MIT Missing Semester: Metaprogramming](https://missing.csail.mit.edu/2020/metaprogramming/) — Study build graphs, dependency management, and automation.
- **Watch · YouTube:** [MIT Missing Semester: Metaprogramming](https://www.youtube.com/watch?v=_Ms1Z4xfqv4) — Select build dependencies, incremental execution, versioning, or CI sections.
- **Watch · YouTube:** [What is a Package Manager? Everything You Need to Know!](https://www.youtube.com/watch?v=XKQSJpffy1o) — Identify installation, dependency resolution, versioning, and package sources.
- **Read · specification:** [Semantic Versioning 2.0.0](https://semver.org/) — Read public API requirements, major/minor/patch, and prerelease rules.
- **Read · guide:** [npm Docs: package-lock.json](https://docs.npmjs.com/files/package-lock.json) — Read resolved dependency graph and lockfile purpose.
- **Read · guide:** [npm Docs: npm ci](https://docs.npmjs.com/cli/npm-ci/) — Compare frozen installation with ordinary dependency resolution.
- **Read · guide:** [Python Packaging User Guide: Dependency specifiers](https://packaging.python.org/en/latest/specifications/dependency-specifiers/) — Read version constraints and environment markers as one ecosystem example.
- **Read · guide:** [The Twelve-Factor App: Dependencies](https://12factor.net/dependencies) — Declare dependencies and isolate the environment.
- **Read · guide:** [Python Packaging User Guide: Installing packages](https://packaging.python.org/en/latest/tutorials/installing-packages/) — Work through virtual environments and dependency installation.

## Practice

- Compare your language's manifest and lockfile; identify a transitive package and why its version was selected.
- Attempt a frozen installation after intentionally changing the manifest; document how to update safely.

## Readiness check

Explain why two installs from the same manifest may differ and how you would produce a reviewable dependency update.

## Related topics

- [Semantic versioning, tags, and release management](/technical-foundations/developer-tooling-and-workflow/release-versioning/)
- [Build systems and task runners](/technical-foundations/developer-tooling-and-workflow/build-systems-and-task-runners/)
- [Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
