---
title: "Feature and dependency boundaries"
description: "Shared code and global state can turn small product changes into broad regressions."
sidebar:
  order: 19
---

## Definition

Application architecture groups responsibilities and controls dependency direction across routes, features, shared components, and infrastructure adapters. Clear boundaries allow independently understandable changes without creating a distributed monolith inside one bundle.

## Why it matters

Shared code and global state can turn small product changes into broad regressions.

## What to know

- [ ] Feature organization versus file-type folders
- [ ] Dependency direction and stable public contracts
- [ ] Routing, adapters, multi-tenant context, and shared libraries
- [ ] Coupling, ownership, and incremental extraction

## Depth and priority

**Depth:** Defend. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Architecture examples:** [Feature-Sliced Design: Layers](https://feature-sliced.design/docs/reference/layers) — Compare dependency direction and feature boundaries.
- **Worked tutorial:** [React: Thinking in React](https://react.dev/learn/thinking-in-react) — Derive component boundaries and minimal state.
- **Worked tutorial:** [React: Passing JSX as children](https://react.dev/learn/passing-props-to-a-component) — Select composition and read-only props.
- **Worked tutorial:** [React Router: Routing](https://reactrouter.com/start/data/routing) — Compare nested routes, loaders, and navigation states.
- **Engineering article:** [Cam Jackson: Micro frontends](https://martinfowler.com/articles/micro-frontends.html) — Select integration, deployment, and tradeoff sections.
- **Short article:** [Michael Nygard: Architecture decision records](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Record context, decision, and consequences.
- **YouTube video:** [Cam Jackson: Evolving with micro frontends](https://www.youtube.com/watch?v=C9QAQGy3V5Q) — Compare integration boundaries and organizational costs.
- **YouTube architect interview:** [Luca Mezzalira: Micro-frontends at scale](https://www.youtube.com/watch?v=-mb6b9mRT2g) — Select team boundaries, shared contracts, and integration costs.

## Practice

- Draw dependencies for a large application feature.
- Extract a shared module without importing product-specific state.
- Prevent tenant context from leaking through a global singleton.

## Readiness check

Demonstrate a feature boundary with a small contract, controlled dependencies, and isolated tenant-specific state.

## Related topics

[Component boundaries and composition](/specialization-paths/frontend-engineering-and-ux/component-boundaries-and-composition/) · [Micro-frontends and integration tradeoffs](/specialization-paths/frontend-engineering-and-ux/micro-frontends/) · [Frontend technical leadership](/specialization-paths/frontend-engineering-and-ux/frontend-technical-leadership/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
