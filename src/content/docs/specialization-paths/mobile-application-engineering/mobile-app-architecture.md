---
title: "Mobile app architecture and state ownership"
description: "Lifecycle changes and async I/O make unclear ownership a source of races, duplicated requests and untestable code."
sidebar:
  order: 2
---

## What it is

Separate view rendering, presentation state, domain logic when warranted, and data access. Model state transitions and events explicitly; use repositories to coordinate local and remote data. Choose boundaries based on complexity rather than adopting architecture acronyms mechanically.

## Why it matters

Lifecycle changes and async I/O make unclear ownership a source of races, duplicated requests and untestable code.

## What to know

- [ ] Separation of UI, domain and data responsibilities
- [ ] Unidirectional data flow and state ownership
- [ ] Dependency injection and replaceable boundaries
- [ ] Lifecycle-aware asynchronous streams
- [ ] Modularity versus ceremony and navigation ownership

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Separation of concerns and UI state.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Guide to app architecture](https://developer.android.com/topic/architecture) — Layer boundaries and data flow.
- **Read · article or guide:** [UI layer](https://developer.android.com/topic/architecture/ui-layer) — Unidirectional state flow.
- **Read · article or guide:** [Data layer](https://developer.android.com/topic/architecture/data-layer) — Repositories and data sources.
- **Read · article or guide:** [Architecture recommendations](https://developer.android.com/topic/architecture/recommendations) — Architecture trade-offs.
- **Read · article or guide:** [Managing model data in your app](https://developer.apple.com/documentation/swiftui/managing-model-data-in-your-app) — Model ownership.
- **Read · article or guide:** [Build an offline-first app](https://developer.android.com/topic/architecture/data-layer/offline-first) — Local source of truth and sync.
- **Watch · YouTube:** [Android architecture UI layer](https://www.youtube.com/watch?v=p9VR8KbmzEE) — State and UI responsibility.
- **Watch · YouTube:** [Apple model data flow](https://www.youtube.com/watch?v=Qxv4Tf4-AdU) — State ownership.

## Practice

- Draw architecture for a cached search screen.
- Test loading, empty, content and error transitions without a device.
- Compare a feature module with a single shared application layer.

## Readiness check

Explain ownership of UI state and data, and show how to test it independently.

## Related topics

- [App lifecycle, process death, and state restoration](/specialization-paths/mobile-application-engineering/app-lifecycle-and-process-death/)
- [Adaptive interfaces, rendering, and UI state](/specialization-paths/mobile-application-engineering/adaptive-ui-and-state/)
- [Offline-first apps, synchronization, and conflicts](/specialization-paths/mobile-application-engineering/offline-first-and-sync/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
