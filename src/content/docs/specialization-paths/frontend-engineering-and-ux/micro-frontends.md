---
title: "Micro-frontends and integration tradeoffs"
description: "Independent deployment helps only when teams can also manage shared experience and integration costs."
sidebar:
  order: 39
---

## Definition

Micro-frontends divide a frontend along independently owned product boundaries with explicit integration and delivery contracts. They trade coordination inside a codebase for runtime, dependency, and organizational complexity.

## Why it matters

Independent deployment helps only when teams can also manage shared experience and integration costs.

## What to know

- [ ] Route/build/runtime composition and ownership boundaries
- [ ] Shared dependencies, styling isolation, and routing contracts
- [ ] Authentication, tenant context, telemetry, and accessibility
- [ ] Version skew, partial outages, and independent rollback

## Depth and priority

**Depth:** Defend. **Priority:** Advanced. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Engineering article:** [Cam Jackson: Micro frontends](https://martinfowler.com/articles/micro-frontends.html) — Select integration, deployment, and tradeoff sections.
- **Short article:** [Martin Fowler: Strangler Fig Application](https://martinfowler.com/bliki/StranglerFigApplication.html) — Plan incremental replacement through stable boundaries.
- **Architecture examples:** [Feature-Sliced Design: Layers](https://feature-sliced.design/docs/reference/layers) — Compare dependency direction and feature boundaries.
- **Worked tutorial:** [React Router: Routing](https://reactrouter.com/start/data/routing) — Compare nested routes, loaders, and navigation states.
- **Short article:** [Michael Nygard: Architecture decision records](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Record context, decision, and consequences.
- **Short lesson:** [web.dev: HTTP caching](https://web.dev/articles/http-cache) — Set freshness and validation policies by resource type.
- **YouTube video:** [Cam Jackson: Evolving with micro frontends](https://www.youtube.com/watch?v=C9QAQGy3V5Q) — Compare integration boundaries and organizational costs.
- **YouTube video:** [Luca Mezzalira: Micro-frontends at scale](https://www.youtube.com/watch?v=-mb6b9mRT2g) — Select independent deployment and team-boundary tradeoffs.

## Practice

- Compare a modular monolith with route-level composition.
- Fail one remote frontend and preserve useful navigation.
- Plan shared-library upgrades across independently deployed teams.

## Readiness check

Defend the boundary using team and workload evidence and demonstrate compatibility, failure isolation, and rollback.

## Related topics

[Feature and dependency boundaries](/specialization-paths/frontend-engineering-and-ux/feature-and-dependency-boundaries/) · [Framework evaluation and migration](/specialization-paths/frontend-engineering-and-ux/framework-evaluation-and-migration/) · [Frontend technical leadership](/specialization-paths/frontend-engineering-and-ux/frontend-technical-leadership/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
