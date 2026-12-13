---
title: "Workers and off-main-thread work"
description: "Heavy computation should not make typing and navigation unresponsive."
sidebar:
  order: 16
---

## Definition

Web Workers execute JavaScript outside the main UI thread using message-based communication. Moving work changes data ownership, cancellation, serialization, and coordination costs; workers cannot directly manipulate the DOM.

## Why it matters

Heavy computation should not make typing and navigation unresponsive.

## What to know

- [ ] Dedicated workers, messages, and unavailable DOM access
- [ ] Structured cloning versus transferable ownership
- [ ] Worker lifetime, cancellation, errors, and stale results
- [ ] Partitioning work and measuring communication overhead

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Short lesson:** [web.dev: Off-main-thread work](https://web.dev/articles/off-main-thread) — Compare messaging cost with responsiveness benefits.
- **Selected guide:** [MDN: Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers) — Implement messages, errors, and termination.
- **Selected guide:** [MDN: Transferable objects](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Transferable_objects) — Transfer ownership instead of copying large payloads.
- **Code examples:** [Comlink: Worker examples](https://github.com/GoogleChromeLabs/comlink#examples) — Compare direct messaging with an RPC wrapper.
- **Short lesson:** [web.dev: Optimize long tasks](https://web.dev/articles/optimize-long-tasks) — Break work into useful scheduling boundaries.
- **Selected guide:** [MDN: Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) — Handle chaining, failures, and concurrent work.
- **YouTube video:** [Chrome: WebWorkers code session](https://www.youtube.com/watch?v=X57mh8tKkgE) — Follow worker messaging and work isolation.
- **YouTube video:** [Jake Archibald: In the loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Select tasks, microtasks, and rendering order.

## Practice

- Move a large filtering operation into a worker.
- Transfer a buffer and demonstrate ownership changes.
- Terminate obsolete work and ignore a late response.

## Readiness check

Show improved interaction responsiveness while accounting for worker startup, communication, errors, and result freshness.

## Related topics

[Pagination and asynchronous races](/specialization-paths/frontend-engineering-and-ux/pagination-and-async-races/) · [Browser rendering pipeline](/specialization-paths/frontend-engineering-and-ux/browser-rendering-pipeline/) · [Virtualization, search, and autocomplete](/specialization-paths/frontend-engineering-and-ux/virtualization-search-and-autocomplete/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
