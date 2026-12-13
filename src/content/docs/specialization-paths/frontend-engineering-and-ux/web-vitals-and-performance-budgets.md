---
title: "Web Vitals and performance budgets"
description: "An excellent local benchmark can conceal poor experiences on real devices or particular routes."
sidebar:
  order: 44
---

## Definition

User-centric performance metrics describe loading, responsiveness, and visual stability. Performance budgets translate user goals into measurable constraints; field distributions and controlled lab traces provide complementary evidence.

## Why it matters

An excellent local benchmark can conceal poor experiences on real devices or particular routes.

## What to know

- [ ] LCP, INP, CLS, and route/user segments
- [ ] Field versus lab data and percentile interpretation
- [ ] Bundle/resource budgets and regression gates
- [ ] Representative devices, causal diagnosis, and business context

## Depth and priority

**Depth:** Defend. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Short lesson:** [web.dev: Web Vitals](https://web.dev/articles/vitals) — Use LCP, INP, and CLS with field distributions.
- **Short lesson:** [web.dev: INP](https://web.dev/articles/inp) — Read interaction latency and representative field measurement.
- **Short lesson:** [web.dev: LCP](https://web.dev/articles/lcp) — Identify the critical content element and load phases.
- **Short lesson:** [web.dev: CLS](https://web.dev/articles/cls) — Investigate unexpected layout movement.
- **Short lesson:** [web.dev: Performance budgets](https://web.dev/articles/performance-budgets-101) — Set measurable limits that match user journeys.
- **Short lesson:** [web.dev: Field measurement](https://web.dev/articles/vitals-measurement-getting-started) — Collect real-user signals and interpret lab differences.
- **YouTube video:** [Chrome: Performance optimization pitstop](https://www.youtube.com/watch?v=3haeDqv7Dzc) — Inspect current performance signals and long tasks.
- **YouTube video:** [Jake Archibald: In the loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Select tasks, microtasks, and rendering order.

## Practice

- Set a budget for one important user journey.
- Compare lab results with field percentiles and explain disagreement.
- Investigate a slow interaction rather than optimizing an aggregate score.

## Readiness check

Present a defensible performance budget and a measured improvement supported by both trace evidence and relevant user segments.

## Related topics

[Browser rendering pipeline](/specialization-paths/frontend-engineering-and-ux/browser-rendering-pipeline/) · [Bundle, image, and font optimization](/specialization-paths/frontend-engineering-and-ux/bundle-images-and-fonts/) · [Frontend observability and safe releases](/specialization-paths/frontend-engineering-and-ux/frontend-observability-and-releases/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
