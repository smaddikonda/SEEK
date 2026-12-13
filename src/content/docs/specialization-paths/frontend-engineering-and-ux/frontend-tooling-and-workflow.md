---
title: "Frontend tooling and engineering workflow"
description: "A working development server can hide missing assets, exposed secrets, or unsupported production syntax."
sidebar:
  order: 47
---

## Definition

Frontend tooling turns source modules, assets, and configuration into tested deployable output. Development conveniences, production bundling, support targets, and environment values have different contracts and must be verified separately.

## Why it matters

A working development server can hide missing assets, exposed secrets, or unsupported production syntax.

## What to know

- [ ] Packages, lockfiles, dependency review, and reproducibility
- [ ] Bundling, transpilation, linting, and formatting
- [ ] Public build-time configuration versus runtime secrets
- [ ] CI builds, previews, deployment paths, and browser targets

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Practical guide:** [Vite: Getting started](https://vite.dev/guide/) — Compare dev-server behavior and production builds.
- **Practical guide:** [Vite: Production build](https://vite.dev/guide/build) — Read targets, chunks, and deployment assumptions.
- **Worked guide:** [Vite: Environment variables](https://vite.dev/guide/env-and-mode) — Distinguish build-time public configuration from secrets.
- **Selected guide:** [npm: package-lock.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) — Read reproducibility and dependency graph changes.
- **Worked examples:** [Browserslist: Query examples](https://github.com/browserslist/browserslist#queries) — Express explicit browser support targets.
- **Practical guide:** [ESLint: Getting started](https://eslint.org/docs/latest/use/getting-started) — Apply repeatable linting in development and CI.
- **YouTube video:** [Fireship: Vite introduction](https://www.youtube.com/watch?v=KCrXgy8qtjM) — Compare a development server with production bundling.
- **YouTube video:** [Fireship: TypeScript introduction](https://www.youtube.com/watch?v=zQnBQ4tB3ZA) — Contrast compile-time types with runtime JavaScript.

## Practice

- Build from a clean dependency install and inspect the output.
- Demonstrate why a frontend environment variable cannot store a secret.
- Test a preview using the actual deployment base path.

## Readiness check

Produce a reproducible preview/build pipeline with explicit support targets and no private configuration in shipped assets.

## Related topics

[Browser security and safe rendering](/specialization-paths/frontend-engineering-and-ux/browser-security-and-safe-rendering/) · [Visual and cross-browser testing](/specialization-paths/frontend-engineering-and-ux/visual-and-cross-browser-testing/) · [Frontend observability and safe releases](/specialization-paths/frontend-engineering-and-ux/frontend-observability-and-releases/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
