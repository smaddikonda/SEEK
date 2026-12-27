---
title: "Startup, rendering, memory, and mobile performance"
description: "Users experience performance as time to interact, smoothness, responsiveness and stability on their actual devices."
sidebar:
  order: 15
---

## What it is

Measure cold and warm startup, frame deadlines, interaction latency, memory allocations and peak usage on representative devices. Profile before optimizing; use lazy initialization, bounded caches, efficient rendering and work scheduling. Watch regressions in production as device conditions vary.

## Why it matters

Users experience performance as time to interact, smoothness, responsiveness and stability on their actual devices.

## What to know

- [ ] Cold, warm and hot startup
- [ ] Frame deadlines, jank and main-thread stalls
- [ ] Memory pressure, allocation and leaks
- [ ] Real-device profiling and representative workloads
- [ ] Performance budgets and regression measurement

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Main-thread concurrency and resource budgets.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Android vitals](https://developer.android.com/topic/performance/vitals) — User-perceived health.
- **Read · article or guide:** [App startup time](https://developer.android.com/topic/performance/vitals/launch-time) — Cold and warm launch.
- **Read · article or guide:** [App memory management](https://developer.android.com/topic/performance/memory) — Memory pressure and leaks.
- **Read · article or guide:** [Improving app performance](https://developer.apple.com/documentation/xcode/improving-your-app-s-performance) — Measure bottlenecks.
- **Read · article or guide:** [Application not responding](https://developer.android.com/topic/performance/vitals/anr) — Blocked main threads.
- **Read · article or guide:** [MetricKit](https://developer.apple.com/documentation/metrickit) — Aggregated field performance diagnostics.
- **Watch · YouTube:** [Android performance](https://www.youtube.com/watch?v=fOXJR5qLq54) — Performance diagnosis.
- **Watch · YouTube:** [Apple app performance](https://www.youtube.com/watch?v=uFExeZgEvI0) — Performance measurement.

## Practice

- Measure cold startup with and without a nonessential initializer.
- Investigate dropped frames on a slower device.
- Measure memory during a long scrolling session and after returning.

## Readiness check

Identify a measured bottleneck and demonstrate improvement without shifting cost elsewhere.

## Related topics

- [Main thread, concurrency, and cancellation](/specialization-paths/mobile-application-engineering/main-thread-and-concurrency/)
- [Battery, energy, and thermal constraints](/specialization-paths/mobile-application-engineering/battery-and-energy/)
- [Mobile observability, crashes, and rollout health](/specialization-paths/mobile-application-engineering/mobile-observability/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
