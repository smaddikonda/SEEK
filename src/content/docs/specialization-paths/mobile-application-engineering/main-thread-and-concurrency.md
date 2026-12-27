---
title: "Main thread, concurrency, and cancellation"
description: "Blocking the rendering thread causes missed frames or watchdog failures; unchecked background work creates leaks and stale updates."
sidebar:
  order: 4
---

## What it is

UI operations generally belong to a designated thread or actor. Schedule I/O and computation off that context, bind work to an owner, propagate cancellation, and serialize mutable state. Race conditions remain possible even with asynchronous APIs.

## Why it matters

Blocking the rendering thread causes missed frames or watchdog failures; unchecked background work creates leaks and stale updates.

## What to know

- [ ] Main-thread and actor affinity
- [ ] I/O versus CPU-bound scheduling
- [ ] Structured concurrency and cancellation
- [ ] Stale responses, task ownership and backpressure
- [ ] Diagnosing hangs, races and frame stalls

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Threads and asynchronous programming.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Coroutines on Android](https://developer.android.com/kotlin/coroutines) — Asynchronous work and dispatchers.
- **Read · article or guide:** [Coroutine best practices](https://developer.android.com/kotlin/coroutines/coroutines-best-practices) — Cancellation and testability.
- **Read · article or guide:** [Swift concurrency](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/) — Tasks and isolation.
- **Read · article or guide:** [Swift MainActor](https://developer.apple.com/documentation/swift/mainactor) — UI isolation.
- **Read · article or guide:** [Application not responding](https://developer.android.com/topic/performance/vitals/anr) — Blocked main threads.
- **Read · article or guide:** [Android activity lifecycle](https://developer.android.com/guide/components/activities/activity-lifecycle) — Lifecycle callbacks and state.
- **Watch · YouTube:** [Android concurrency](https://www.youtube.com/watch?v=BOHK_w09pVA) — Background work and coroutines.
- **Watch · YouTube:** [Apple Swift concurrency](https://www.youtube.com/watch?v=Ttxz8bVvX3s) — Task orchestration.

## Practice

- Simulate slow I/O while scrolling a view.
- Cancel search requests as the query changes.
- Trace a stale update after leaving a screen and repair ownership.

## Readiness check

Show that slow work does not block interaction and canceled tasks cannot overwrite newer state.

## Related topics

- [App lifecycle, process death, and state restoration](/specialization-paths/mobile-application-engineering/app-lifecycle-and-process-death/)
- [Startup, rendering, memory, and mobile performance](/specialization-paths/mobile-application-engineering/mobile-performance/)
- [Background execution and reliable work scheduling](/specialization-paths/mobile-application-engineering/background-execution/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
