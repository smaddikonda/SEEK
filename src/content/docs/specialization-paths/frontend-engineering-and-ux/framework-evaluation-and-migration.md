---
title: "Framework evaluation and migration"
description: "A framework change is valuable only when it improves the actual system and remains reversible."
sidebar:
  order: 20
---

## Definition

Framework evaluation compares application requirements with rendering, state, delivery, accessibility, tooling, and operational constraints. Incremental migration preserves useful behavior behind compatibility boundaries while replacing implementation in measured steps.

## Why it matters

A framework change is valuable only when it improves the actual system and remains reversible.

## What to know

- [ ] Workload-based evaluation and total ownership cost
- [ ] CSR/SSR/static delivery and framework runtime choices
- [ ] Compatibility seams, shared-library adoption, and rollout
- [ ] Regression evidence, observability, and rollback

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Short lesson:** [web.dev: Rendering on the web](https://web.dev/articles/rendering-on-the-web) — Compare CSR, SSR, static output, and hydration.
- **Illustrated guide:** [Vue: Rendering mechanism](https://vuejs.org/guide/extras/rendering-mechanism.html) — Compare virtual DOM, compilation, and runtime behavior.
- **Illustrated guide:** [Astro: Islands architecture](https://docs.astro.build/en/concepts/islands/) — Read independently hydrated interactive regions.
- **Short article:** [Martin Fowler: Strangler Fig Application](https://martinfowler.com/bliki/StranglerFigApplication.html) — Plan incremental replacement through stable boundaries.
- **Short article:** [Michael Nygard: Architecture decision records](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Record context, decision, and consequences.
- **Engineering article:** [Cam Jackson: Micro frontends](https://martinfowler.com/articles/micro-frontends.html) — Select integration, deployment, and tradeoff sections.
- **YouTube video:** [Rendering architecture and performance](https://www.youtube.com/watch?v=k-A2VfuUROg) — Compare server/client rendering costs; use current docs for metrics.
- **YouTube video:** [Luca Mezzalira: Micro-frontends at scale](https://www.youtube.com/watch?v=-mb6b9mRT2g) — Select independent deployment and team-boundary tradeoffs.

## Practice

- Compare two frameworks on the same small user journey.
- Plan an incremental replacement of one route or component.
- Define performance/accessibility gates and rehearse rollback.

## Readiness check

Recommend a migration based on measured constraints and show a staged plan that preserves contracts and permits rollback.

## Related topics

[Client, server, and static rendering](/specialization-paths/frontend-engineering-and-ux/rendering-strategies/) · [Feature and dependency boundaries](/specialization-paths/frontend-engineering-and-ux/feature-and-dependency-boundaries/) · [Frontend technical leadership](/specialization-paths/frontend-engineering-and-ux/frontend-technical-leadership/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
