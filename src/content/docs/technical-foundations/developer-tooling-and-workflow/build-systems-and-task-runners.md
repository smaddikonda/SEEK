---
title: "Build systems and task runners"
description: "Reason about targets, dependencies, incremental work, and reproducible artifacts."
sidebar:
  order: 12
---

## What it is

A build system transforms declared inputs into outputs through tasks and dependency edges. Task runners also automate checks, generation, or local commands. Correct incremental builds require accurate dependencies and invalidation, and caching is safe only when the cache key captures relevant inputs.

Hermeticity constrains undeclared inputs, while reproducibility compares outputs produced from equivalent declared inputs. A fast build is not useful if it silently reuses stale results.

## Why it matters

Reason about targets, dependencies, incremental work, and reproducible artifacts.

## What to know

- [ ] Targets, artifacts, dependency graphs, and topological execution
- [ ] Incremental builds, dependency discovery, and cache keys
- [ ] Task runners, generated files, and parallelism
- [ ] Hermetic inputs, toolchain versions, and reproducibility
- [ ] Build/test/package separation and CI integration

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Dependencies and shell scripting.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [MIT Missing Semester: Metaprogramming](https://missing.csail.mit.edu/2020/metaprogramming/) — Study build graphs, dependency management, and automation.
- **Watch · YouTube:** [MIT Missing Semester: Metaprogramming](https://www.youtube.com/watch?v=_Ms1Z4xfqv4) — Select build dependencies, incremental execution, versioning, or CI sections.
- **Watch · YouTube:** [Holger Levsen: Reproducible Builds, the first eleven years](https://www.youtube.com/watch?v=afJEjSf1m2Q) — Focus on reproducibility, verification, and sources of nondeterminism.
- **Read · guide:** [GNU Make: Introduction](https://www.gnu.org/software/make/manual/html_node/Introduction.html) — Read rules, prerequisites and incremental execution; run a small dependency graph.
- **Read · guide:** [Bazel: Dependencies](https://bazel.build/concepts/dependencies) — Compare declared and actual dependencies and the build graph.
- **Read · guide:** [Bazel: Hermeticity](https://bazel.build/basics/hermeticity) — Identify undeclared inputs and environment contamination.
- **Read · guide:** [Reproducible Builds: Definitions](https://reproducible-builds.org/docs/definition/) — Distinguish reproducibility from repeatable execution.
- **Read · guide:** [Docker: Build cache](https://docs.docker.com/get-started/docker-concepts/building-images/using-the-build-cache/) — See why declared inputs and layer ordering affect incremental builds.

## Practice

- Create a tiny build DAG with a generated file; change an input and observe which targets rerun.
- Introduce an undeclared input or timestamp and explain why a cache or rebuild can become incorrect.

## Readiness check

Draw a build graph and justify which work can run concurrently or be reused after each input changes.

## Related topics

- [Package managers and dependency resolution](/technical-foundations/developer-tooling-and-workflow/package-managers-and-dependencies/)
- [Local development environments and debugging tools](/technical-foundations/developer-tooling-and-workflow/local-development-environments/)
- [Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/)

[Back to Developer tooling and engineering workflow](/technical-foundations/developer-tooling-and-workflow/)
