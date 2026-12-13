---
title: "Browser rendering pipeline"
description: "A small script or style change can trigger expensive work across a large page."
sidebar:
  order: 14
---

## Definition

The browser turns markup, styles, and script changes into pixels through parsing, style calculation, layout, painting, and compositing. Main-thread scheduling determines when interactions and rendering can make progress.

## Why it matters

A small script or style change can trigger expensive work across a large page.

## What to know

- [ ] DOM/CSSOM, style, layout, paint, and compositing
- [ ] Render-blocking resources and script loading
- [ ] Forced layout and read/write batching
- [ ] Tasks, microtasks, animation frames, and long work

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Short lesson:** [web.dev: Rendering performance](https://web.dev/articles/rendering-performance) — Trace style, layout, paint, and compositing.
- **Short lesson:** [web.dev: Avoid layout thrashing](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing) — Batch reads and writes and inspect layout work.
- **Short lesson:** [web.dev: Optimize long tasks](https://web.dev/articles/optimize-long-tasks) — Break work into useful scheduling boundaries.
- **Short lesson:** [web.dev: Efficient script loading](https://web.dev/articles/efficiently-load-third-party-javascript) — Read defer, async, and main-thread costs.
- **Hands-on guide:** [Chrome DevTools: Performance panel](https://developer.chrome.com/docs/devtools/performance) — Record and interpret a trace for one interaction.
- **Short lesson:** [web.dev: High-performance animations](https://web.dev/articles/animations-guide) — Avoid layout-triggering animation and inspect compositing.
- **YouTube video:** [Jake Archibald: In the loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Select tasks, microtasks, and rendering order.
- **YouTube video:** [Chrome: Performance optimization pitstop](https://www.youtube.com/watch?v=3haeDqv7Dzc) — Inspect current performance signals and long tasks.

## Practice

- Trace a layout-changing interaction in DevTools.
- Batch measurements and writes to remove repeated layout.
- Explain when a transform avoids layout without claiming it is free.

## Readiness check

Use a trace to identify the rendering stage dominating an interaction and verify the effect of a targeted change.

## Related topics

[Profiling and memory leaks](/specialization-paths/frontend-engineering-and-ux/profiling-and-memory-leaks/) · [Workers and off-main-thread work](/specialization-paths/frontend-engineering-and-ux/workers-and-off-main-thread-work/) · [Web Vitals and performance budgets](/specialization-paths/frontend-engineering-and-ux/web-vitals-and-performance-budgets/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
