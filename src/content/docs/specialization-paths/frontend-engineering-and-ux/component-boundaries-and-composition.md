---
title: "Component boundaries and composition"
description: "Reusable components need understandable ownership and behavior rather than only shared markup."
sidebar:
  order: 17
---

## Definition

Components package rendering and behavior behind explicit contracts. Composition combines smaller responsibilities, while rendering and lifecycle rules determine when computation, effects, and cleanup should occur.

## Why it matters

Reusable components need understandable ownership and behavior rather than only shared markup.

## What to know

- [ ] Public props, composition, and responsibility boundaries
- [ ] Pure rendering, identity, keys, and commit phases
- [ ] Lifecycle effects, subscriptions, and cleanup
- [ ] Controlled/uncontrolled APIs and stateful versus presentational roles

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Worked tutorial:** [React: Thinking in React](https://react.dev/learn/thinking-in-react) — Derive component boundaries and minimal state.
- **Worked tutorial:** [React: Passing JSX as children](https://react.dev/learn/passing-props-to-a-component) — Select composition and read-only props.
- **Worked tutorial:** [React: Render and commit](https://react.dev/learn/render-and-commit) — Separate rendering calculations from DOM updates.
- **Worked tutorial:** [React: Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects) — Read subscriptions, cleanup, and dependencies.
- **Worked tutorial:** [React: Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state) — Trace identity, keys, and intentional resets.
- **Worked tutorial:** [React: Choosing state structure](https://react.dev/learn/choosing-the-state-structure) — Avoid duplication, contradictions, and deep nesting.
- **YouTube talk:** [Pete Hunt: Rethinking best practices](https://www.youtube.com/watch?v=x7cQ3mrcKaY) — Select component cohesion and declarative UI reasoning; API examples are historical.
- **YouTube video:** [Tanner Linsley: Server state versus global state](https://www.youtube.com/watch?v=seU46c6Jz7E) — Focus on asynchronous server state and cache ownership.

## Practice

- Split a complex panel by responsibilities rather than line count.
- Replace an option-heavy component with composable slots.
- Test mount/unmount cleanup and stable identity during reordering.

## Readiness check

Defend component boundaries and demonstrate predictable rendering, state identity, and cleanup under realistic updates.

## Related topics

[State ownership and transitions](/specialization-paths/frontend-engineering-and-ux/state-ownership-and-transitions/) · [Feature and dependency boundaries](/specialization-paths/frontend-engineering-and-ux/feature-and-dependency-boundaries/) · [Design systems and component contracts](/specialization-paths/frontend-engineering-and-ux/design-systems-and-governance/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
