---
title: "Profiling and memory leaks"
description: "Unmeasured optimizations can miss the bottleneck or move it elsewhere."
sidebar:
  order: 15
---

## What it is

Profiling collects evidence about CPU, rendering, and memory behavior under a representative workload. Memory-leak analysis identifies objects retained beyond their useful lifetime rather than treating every heap increase as a leak.

## Why it matters

Unmeasured optimizations can miss the bottleneck or move it elsewhere.

## What to know

- [ ] Repeatable workloads, traces, and CPU throttling
- [ ] Heap snapshots, retainers, allocation, and garbage collection
- [ ] Detached nodes, subscriptions, timers, and closure retention
- [ ] Before/after comparison and realistic device limits

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Hands-on guide:** [Chrome DevTools: Performance panel](https://developer.chrome.com/docs/devtools/performance) — Record and interpret a trace for one interaction.
- **Hands-on guide:** [Chrome DevTools: Memory problems](https://developer.chrome.com/docs/devtools/memory-problems) — Compare heap snapshots and allocation evidence.
- **Hands-on guide:** [Chrome DevTools: Heap snapshots](https://developer.chrome.com/docs/devtools/memory-problems/heap-snapshots) — Find retainers and distinguish retained from shallow size.
- **Hands-on guide:** [Chrome DevTools: Coverage](https://developer.chrome.com/docs/devtools/coverage) — Identify unused shipped code and its limits.
- **Worked tutorial:** [React: Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects) — Read subscriptions, cleanup, and dependencies.
- **Selected guide:** [MDN: Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures) — Read captured state and listener lifetimes.
- **YouTube video:** [Chrome: Debugging memory leaks](https://www.youtube.com/watch?v=YDU_3WdfkxA) — Follow heap evidence and retained-object diagnosis.
- **YouTube video:** [Chrome: Performance optimization pitstop](https://www.youtube.com/watch?v=3haeDqv7Dzc) — Inspect current performance signals and long tasks.

## Practice

- Open and close a panel repeatedly and inspect retained objects.
- Find a leaked listener or timer and repair its lifecycle.
- Compare a representative interaction before and after the fix.

## Readiness check

Show reproducible trace and heap evidence linking a specific lifetime error to the observed slowdown or memory growth.

## Related topics

- [Component boundaries and composition](/specialization-paths/frontend-engineering-and-ux/component-boundaries-and-composition/)
- [Browser rendering pipeline](/specialization-paths/frontend-engineering-and-ux/browser-rendering-pipeline/)
- [Workers and off-main-thread work](/specialization-paths/frontend-engineering-and-ux/workers-and-off-main-thread-work/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)
