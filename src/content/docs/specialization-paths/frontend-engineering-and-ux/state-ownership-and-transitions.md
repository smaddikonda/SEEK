---
title: "State ownership and transitions"
description: "Duplicated state creates synchronization bugs that become harder to repair as features grow."
sidebar:
  order: 18
---

## What it is

State ownership defines which part of an application is authoritative for each value. Local, shared, URL, server, and derived state have different lifecycles; explicit transitions prevent contradictory interface states.

## Why it matters

Duplicated state creates synchronization bugs that become harder to repair as features grow.

## What to know

- [ ] Local/shared/URL/server/derived state classification
- [ ] Lifting ownership, reducers, and context scope
- [ ] Immutable updates and structural sharing
- [ ] State machines, impossible states, and intentional resets

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Worked tutorial:** [React: Choosing state structure](https://react.dev/learn/choosing-the-state-structure) — Avoid duplication, contradictions, and deep nesting.
- **Worked tutorial:** [React: Sharing state](https://react.dev/learn/sharing-state-between-components) — Lift ownership to the nearest useful boundary.
- **Worked tutorial:** [React: You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect) — Derive values during rendering when possible.
- **Worked tutorial:** [React: Reducers and context](https://react.dev/learn/scaling-up-with-reducer-and-context) — Keep transitions explicit and scopes understandable.
- **Worked tutorial:** [React: Updating objects in state](https://react.dev/learn/updating-objects-in-state) — Practice immutable updates and structural sharing.
- **Worked tutorial:** [XState: State machines](https://stately.ai/docs/xstate/v5/machines) — Model events, transitions, and explicit states.
- **YouTube video:** [Tanner Linsley: Server state versus global state](https://www.youtube.com/watch?v=seU46c6Jz7E) — Focus on asynchronous server state and cache ownership.
- **YouTube video:** [Fireship: React introduction](https://www.youtube.com/watch?v=Tn6-PIqc4UM) — Review components, state, and declarative rendering.

## Practice

- Remove duplicated derived state from a filter panel.
- Model a multi-step form using explicit transitions.
- Move shareable filters into the URL without changing draft ownership.

## Readiness check

Explain the authority and lifecycle of every value and show transitions that cannot produce contradictory states.

## Related topics

- [Mobile app architecture and state ownership](/specialization-paths/mobile-application-engineering/mobile-app-architecture/)
- [Browser storage and navigation](/specialization-paths/frontend-engineering-and-ux/storage-and-navigation/)
- [Fetching, caching, and invalidation](/specialization-paths/frontend-engineering-and-ux/fetching-caching-and-invalidation/)
- [Complex workflows and data-heavy tables](/specialization-paths/frontend-engineering-and-ux/workflows-and-data-heavy-tables/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)
