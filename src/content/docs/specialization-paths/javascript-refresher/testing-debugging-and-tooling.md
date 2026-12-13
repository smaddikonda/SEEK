---
title: "JavaScript testing, debugging, and tooling"
description: "An editor’s green type check or a working dev server does not establish runtime correctness."
sidebar:
  order: 13
---

## Definition

A repeatable JavaScript workflow identifies the runtime, dependency graph, module mode, and build targets. Tests, linting, bundling, and the inspector address different failure classes and should produce actionable evidence.

## Why it matters

An editor’s green type check or a working dev server does not establish runtime correctness.

## What to know

- [ ] Vitest/Jest behavior assertions and asynchronous completion
- [ ] ESLint, dependency pinning, bundling, and module configuration
- [ ] DevTools/Node inspector and secure debugging endpoints
- [ ] Edge cases, deterministic fixtures, and reproducible commands

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked tutorial:** [Vitest: Getting started](https://vitest.dev/guide/) — Run focused tests and inspect failures.
- **Worked tutorial:** [Jest: Testing asynchronous code](https://jestjs.io/docs/asynchronous) — Await completion and assert rejection paths.
- **Practical guide:** [ESLint: Getting started](https://eslint.org/docs/latest/use/getting-started) — Run repeatable static checks without mistaking them for tests.
- **Practical guide:** [Vite: Build](https://vite.dev/guide/build) — Understand bundling and compilation targets.
- **Practical guide:** [Node: Debugging](https://nodejs.org/en/learn/getting-started/debugging) — Use the inspector and protect debugging endpoints.
- **Selected guide/examples:** [MDN: Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) — Read imports, exports, and loading boundaries.
- **YouTube video:** [Vitest: Web Dev Office Hours](https://www.youtube.com/watch?v=MsqhBNZilB8) — Follow test setup and a working test workflow.
- **YouTube video:** [Matt Pocock: Testing TypeScript](https://www.youtube.com/watch?v=HyqHhjKMnyE) — Select type-aware test cases and inference limitations.

## Practice

- Test a comparator and heap with randomized edge cases.
- Assert rejection and cleanup in an asynchronous test.
- Reproduce a module/configuration failure outside the editor.

## Readiness check

Provide repeatable runtime/build/test instructions and use a debugger or failing test to explain a real defect.

## Related topics

[JavaScript implementation milestone](/specialization-paths/javascript-refresher/implementation-milestone/) · [Async errors, concurrency, and cancellation](/specialization-paths/javascript-refresher/async-errors-and-cancellation/) · [TypeScript contracts and runtime limits](/specialization-paths/javascript-refresher/typescript-contracts/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
