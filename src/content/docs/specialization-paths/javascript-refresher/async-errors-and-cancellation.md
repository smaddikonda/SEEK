---
title: "Async errors, concurrency, and cancellation"
description: "A short Promise.all expression can launch too much work or leave side effects running after failure."
sidebar:
  order: 10
---

## Definition

Async functions compose asynchronous operations through promises. Correct coordination preserves failures, bounds concurrency, and cooperatively cancels obsolete work; aggregate promise rejection does not automatically stop already-started operations.

## Why it matters

A short Promise.all expression can launch too much work or leave side effects running after failure.

## What to know

- [ ] async/await rejection propagation and finally cleanup
- [ ] Promise.all ordering/fail-fast versus allSettled outcomes
- [ ] Bounded concurrency, deadlines, and abort signals
- [ ] Unhandled rejections, retries, and cancellation limits

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected guide/examples:** [MDN: async functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) — Trace await, return values, and exception propagation.
- **Selected guide/examples:** [MDN: Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) — Read chaining, rejection, and concurrency.
- **Selected guide/examples:** [MDN: Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) — Read result ordering and fail-fast rejection.
- **Selected guide/examples:** [MDN: Promise.allSettled](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled) — Keep per-operation success and failure outcomes.
- **Selected guide/examples:** [MDN: AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) — Cancel cooperating operations and clean up listeners.
- **Interactive lesson:** [JavaScript.info: Promise chaining](https://javascript.info/promise-chaining) — Trace return values and rejection recovery.
- **YouTube video:** [Jake Archibald: In the loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Trace tasks, microtasks, and rendering.
- **YouTube video:** [Philip Roberts: Event loop](https://www.youtube.com/watch?v=8aGhZQkoFbQ) — Follow run-to-completion and callbacks.

## Practice

- Handle partial failure with explicit per-task outcomes.
- Implement a concurrency limit rather than launching every task.
- Abort obsolete work and verify cleanup even on rejection.

## Readiness check

Demonstrate bounded asynchronous work with correct error reporting and no assumption that rejection rolls back external effects.

## Related topics

[Promises and event-loop scheduling](/specialization-paths/javascript-refresher/promises-and-event-loop/) · [JavaScript runtime, memory, and workers](/specialization-paths/javascript-refresher/runtime-memory-and-workers/) · [JavaScript testing, debugging, and tooling](/specialization-paths/javascript-refresher/testing-debugging-and-tooling/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
