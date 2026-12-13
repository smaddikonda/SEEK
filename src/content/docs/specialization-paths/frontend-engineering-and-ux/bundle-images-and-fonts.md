---
title: "Bundle, image, and font optimization"
description: "Bytes saved are valuable when they improve the critical path without breaking content or interactivity."
sidebar:
  order: 45
---

## Definition

Asset optimization reduces transfer, parsing, execution, and rendering cost for the current task. Bundles, images, and fonts each need measurement, appropriate delivery, and cache policy rather than indiscriminate compression or preloading.

## Why it matters

Bytes saved are valuable when they improve the critical path without breaking content or interactivity.

## What to know

- [ ] Bundle analysis, dead code, splitting, and lazy loading
- [ ] Responsive image sizes, formats, dimensions, and priority
- [ ] Font subsets, fallback metrics, and loading behavior
- [ ] HTTP caching, versioned assets, and resource hints

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Hands-on guide:** [Chrome DevTools: Coverage](https://developer.chrome.com/docs/devtools/coverage) — Identify unused shipped code and its limits.
- **Short lesson:** [web.dev: Code splitting](https://web.dev/articles/reduce-javascript-payloads-with-code-splitting) — Ship only the code needed for the current path.
- **Short lesson:** [web.dev: Image performance](https://web.dev/learn/performance/image-performance) — Choose appropriate formats, sizes, and priorities.
- **Short lesson:** [web.dev: Font best practices](https://web.dev/articles/font-best-practices) — Select loading, subsets, and fallback metrics.
- **Short lesson:** [web.dev: HTTP caching](https://web.dev/articles/http-cache) — Set freshness and validation policies by resource type.
- **Selected guide:** [MDN: Preload](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload) — Use resource hints only for measured critical resources.
- **YouTube video:** [Chrome: Performance optimization pitstop](https://www.youtube.com/watch?v=3haeDqv7Dzc) — Inspect current performance signals and long tasks.
- **YouTube video:** [Kevin Powell: Self-hosting fonts](https://www.youtube.com/watch?v=zK-yy6C2Nck) — Follow font delivery and fallback choices.

## Practice

- Measure the critical resources of a slow route.
- Replace an oversized hero image and reserve its dimensions.
- Remove unused code and compare load and interaction behavior.

## Readiness check

Demonstrate a measured critical-path improvement without introducing layout shifts, missing text, or broken chunk recovery.

## Related topics

[Routing, code splitting, and metadata](/specialization-paths/frontend-engineering-and-ux/routing-code-splitting-and-seo/) · [Typography, tokens, and themes](/specialization-paths/frontend-engineering-and-ux/typography-tokens-and-themes/) · [Web Vitals and performance budgets](/specialization-paths/frontend-engineering-and-ux/web-vitals-and-performance-budgets/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
