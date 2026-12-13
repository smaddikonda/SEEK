---
title: "Streaming, hydration, and islands"
description: "Visible content is not necessarily interactive, and mismatched server/client output can break the experience."
sidebar:
  order: 26
---

## Definition

Streaming delivers useful response segments before the whole page is ready. Hydration attaches behavior to compatible server-rendered content; islands restrict client execution to selected interactive regions.

## Why it matters

Visible content is not necessarily interactive, and mismatched server/client output can break the experience.

## What to know

- [ ] Streaming shell, boundaries, fallbacks, and errors
- [ ] Hydration identity and deterministic initial output
- [ ] Selective interactivity, islands, and client-only behavior
- [ ] Cancellation, loading feedback, and recovery

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Worked tutorial:** [React: renderToPipeableStream](https://react.dev/reference/react-dom/server/renderToPipeableStream) — Select streaming shell, boundaries, and errors.
- **Worked tutorial:** [React: hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot) — Read identical output requirements and error handling.
- **Worked tutorial:** [React: Suspense](https://react.dev/reference/react/Suspense) — Read fallbacks, transitions, and supported integrations.
- **Illustrated guide:** [Astro: Islands architecture](https://docs.astro.build/en/concepts/islands/) — Read independently hydrated interactive regions.
- **Short lesson:** [web.dev: Rendering on the web](https://web.dev/articles/rendering-on-the-web) — Compare CSR, SSR, static output, and hydration.
- **Worked tutorial:** [React: Render and commit](https://react.dev/learn/render-and-commit) — Separate rendering calculations from DOM updates.
- **YouTube video:** [Rendering architecture and performance](https://www.youtube.com/watch?v=k-A2VfuUROg) — Compare server/client rendering costs; use current docs for metrics.
- **YouTube video:** [Jake Archibald: In the loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Select tasks, microtasks, and rendering order.

## Practice

- Create a deliberate hydration mismatch and diagnose it.
- Stream a shell while one data dependency is delayed.
- Compare a full-page client bundle with isolated interactive regions.

## Readiness check

Show useful streamed content with correct hydration, explicit error recovery, and a measured JavaScript budget.

## Related topics

[Client, server, and static rendering](/specialization-paths/frontend-engineering-and-ux/rendering-strategies/) · [Component boundaries and composition](/specialization-paths/frontend-engineering-and-ux/component-boundaries-and-composition/) · [Bundle, image, and font optimization](/specialization-paths/frontend-engineering-and-ux/bundle-images-and-fonts/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
