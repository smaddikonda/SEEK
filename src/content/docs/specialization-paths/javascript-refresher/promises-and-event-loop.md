---
title: "Promises and event-loop scheduling"
description: "Unbounded microtasks or synchronous callbacks can delay all other useful work."
sidebar:
  order: 9
---

## Definition

Promises represent eventual outcomes and schedule reactions through the runtime’s job mechanisms. Tasks, microtasks, rendering opportunities, and Node-specific phases explain execution ordering; asynchronous syntax does not itself move CPU work off-thread.

## Why it matters

Unbounded microtasks or synchronous callbacks can delay all other useful work.

## What to know

- [ ] Run-to-completion, task/microtask queues, and promise reactions
- [ ] Callbacks versus promises and returned chains
- [ ] Browser rendering versus Node event-loop phases
- [ ] CPU blocking, starvation, and scheduling assumptions

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected guide/examples:** [MDN: Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) — Read chaining, rejection, and concurrency.
- **Selected guide/examples:** [MDN: JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model) — Select jobs, agents, run-to-completion, and queues.
- **Interactive lesson:** [JavaScript.info: Promise chaining](https://javascript.info/promise-chaining) — Trace return values and rejection recovery.
- **Illustrated guide:** [Node: Event loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) — Compare timers, I/O phases, and microtasks.
- **Practical guide:** [Node: Avoid blocking](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) — Identify CPU-heavy callbacks and worker-pool contention.
- **Selected guide/examples:** [MDN: async functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) — Trace await, return values, and exception propagation.
- **YouTube video:** [Jake Archibald: In the loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Trace tasks, microtasks, and rendering.
- **YouTube video:** [Philip Roberts: Event loop](https://www.youtube.com/watch?v=8aGhZQkoFbQ) — Follow run-to-completion and callbacks.

## Practice

- Predict ordering among synchronous work, promises, and timers.
- Create a long microtask chain and observe responsiveness.
- Explain why an async function can block before its first await.

## Readiness check

Trace actual execution order and identify which work blocks progress in the selected runtime.

## Related topics

[Async errors, concurrency, and cancellation](/specialization-paths/javascript-refresher/async-errors-and-cancellation/) · [JavaScript runtime, memory, and workers](/specialization-paths/javascript-refresher/runtime-memory-and-workers/) · [Functional tools, iterators, and generators](/specialization-paths/javascript-refresher/functional-tools-and-iteration/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
