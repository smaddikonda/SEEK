---
title: "Client, server, and static rendering"
description: "The right strategy depends on the page’s workload and users, not only a framework default."
sidebar:
  order: 25
---

## Definition

Rendering strategy selects where and when an application produces HTML and interactive behavior. Client rendering, server rendering, and static generation trade runtime cost, freshness, caching, and user-visible delivery behavior.

## Why it matters

The right strategy depends on the page’s workload and users, not only a framework default.

## What to know

- [ ] CSR, SSR, SSG, and hybrid route strategies
- [ ] Freshness, personalization, caching, and deployment limits
- [ ] HTML availability, JavaScript execution, and interactivity
- [ ] Measurement, SEO, and server/client security boundaries

## Depth and priority

**Depth:** Defend. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Short lesson:** [web.dev: Rendering on the web](https://web.dev/articles/rendering-on-the-web) — Compare CSR, SSR, static output, and hydration.
- **Worked tutorial:** [React: Render and commit](https://react.dev/learn/render-and-commit) — Separate rendering calculations from DOM updates.
- **Illustrated guide:** [Astro: Islands architecture](https://docs.astro.build/en/concepts/islands/) — Read independently hydrated interactive regions.
- **Illustrated guide:** [Vue: Rendering mechanism](https://vuejs.org/guide/extras/rendering-mechanism.html) — Compare virtual DOM, compilation, and runtime behavior.
- **Selected guide:** [Google Search: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) — Read rendering, discoverable links, and metadata.
- **Short lesson:** [web.dev: HTTP caching](https://web.dev/articles/http-cache) — Set freshness and validation policies by resource type.
- **YouTube video:** [Rendering architecture and performance](https://www.youtube.com/watch?v=k-A2VfuUROg) — Compare server/client rendering costs; use current docs for metrics.
- **YouTube video:** [Chrome: Performance optimization pitstop](https://www.youtube.com/watch?v=3haeDqv7Dzc) — Inspect current performance signals and long tasks.

## Practice

- Choose strategies for a content page, dashboard, and editor.
- Measure HTML arrival and time to useful interaction separately.
- Test a personalized response for cache leakage.

## Readiness check

Defend a route-level rendering choice using freshness, user experience, deployment cost, and security constraints.

## Related topics

[Streaming, hydration, and islands](/specialization-paths/frontend-engineering-and-ux/streaming-hydration-and-islands/) · [Routing, code splitting, and metadata](/specialization-paths/frontend-engineering-and-ux/routing-code-splitting-and-seo/) · [Framework evaluation and migration](/specialization-paths/frontend-engineering-and-ux/framework-evaluation-and-migration/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
