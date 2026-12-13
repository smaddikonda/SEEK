---
title: "JavaScript runtime, memory, and workers"
description: "Calling JavaScript single-threaded hides important host and worker execution boundaries."
sidebar:
  order: 11
---

## Definition

JavaScript runtime behavior depends on the host and engine. Reachability-based collection, event-loop scheduling, worker messaging, and available APIs determine resource lifetime and whether CPU work blocks unrelated operations.

## Why it matters

Calling JavaScript single-threaded hides important host and worker execution boundaries.

## What to know

- [ ] V8/engine heap, reachability, closures, and retained references
- [ ] Node versus browser APIs and module environments
- [ ] Worker threads, messages, serialization, and transfer
- [ ] Profiling allocation and CPU cost before optimizing

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected guide/examples:** [MDN: Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management) — Read reachability, retention, and collector limits.
- **Selected examples:** [Node: Worker threads](https://nodejs.org/api/worker_threads.html) — Select ownership, messages, lifecycle, and worker pools.
- **Hands-on guide:** [Node: Garbage-collection traces](https://nodejs.org/en/learn/diagnostics/memory/using-gc-traces) — Read allocation pressure without tuning blindly.
- **Practical guide:** [Node: Avoid blocking](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) — Identify CPU-heavy callbacks and worker-pool contention.
- **Illustrated guide:** [Node: Event loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) — Compare timers, I/O phases, and microtasks.
- **Practical guide:** [Node: Debugging](https://nodejs.org/en/learn/getting-started/debugging) — Use the inspector and protect debugging endpoints.
- **YouTube video:** [Matteo Collina: Node threads](https://www.youtube.com/watch?v=Za5bJeYdiXY) — Separate event-loop work from worker-thread execution.
- **YouTube video:** [Jake Archibald: In the loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Trace tasks, microtasks, and rendering.

## Practice

- Find references retained by a queue after consumption.
- Move CPU-heavy work to a bounded worker pool.
- Compare browser and Node code paths without assuming identical globals.

## Readiness check

Use profiling evidence to explain a retention or CPU problem and demonstrate an appropriate worker/lifetime boundary.

## Related topics

[JavaScript queues, deques, and heaps](/specialization-paths/javascript-refresher/queues-heaps-and-priorities/) · [Promises and event-loop scheduling](/specialization-paths/javascript-refresher/promises-and-event-loop/) · [JavaScript testing, debugging, and tooling](/specialization-paths/javascript-refresher/testing-debugging-and-tooling/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
