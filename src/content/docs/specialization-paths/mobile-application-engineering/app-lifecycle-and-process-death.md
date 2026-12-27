---
title: "App lifecycle, process death, and state restoration"
description: "A mobile app may be paused, recreated, suspended or killed without warning; in-memory state is not durable."
sidebar:
  order: 1
---

## What it is

Model lifecycle transitions independently of screen navigation. Keep durable user data in persistent storage, transient presentation state in a restorable representation, and disposable resources tied to the appropriate owner. Avoid assuming teardown callbacks always run.

## Why it matters

A mobile app may be paused, recreated, suspended or killed without warning; in-memory state is not durable.

## What to know

- [ ] Foreground, background, suspended and terminated states
- [ ] Activity or scene recreation versus process death
- [ ] Persistent, restorable and ephemeral state
- [ ] Resource ownership and lifecycle-aware subscriptions
- [ ] Recovery after interruptions and memory pressure

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Processes, threads and state.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Android activity lifecycle](https://developer.android.com/guide/components/activities/activity-lifecycle) — Lifecycle callbacks and state.
- **Read · article or guide:** [Android process lifecycle](https://developer.android.com/guide/components/activities/process-lifecycle) — Process importance and eviction.
- **Read · article or guide:** [Save UI states](https://developer.android.com/topic/libraries/architecture/saving-states) — Transient versus persistent state.
- **Read · article or guide:** [Managing your app's life cycle](https://developer.apple.com/documentation/uikit/managing-your-app-s-life-cycle) — Scene and app transitions.
- **Read · article or guide:** [SwiftUI ScenePhase](https://developer.apple.com/documentation/swiftui/scenephase) — Foreground and background phases.
- **Read · article or guide:** [Data and file storage overview](https://developer.android.com/training/data-storage) — Storage categories and access.
- **Watch · YouTube:** [Android activity lifecycle](https://www.youtube.com/watch?v=aCCpgHrlWwA) — Activity transitions.
- **Watch · YouTube:** [Apple: Demystify SwiftUI](https://www.youtube.com/watch?v=XwdVz0Ef1vU) — Understand view identity and lifetime.

## Practice

- Sketch transitions when a user rotates the device and receives a call.
- Kill a test app process while editing a draft and verify recovery.
- Identify resources that should stop when a view is no longer visible.

## Readiness check

Explain what survives recreation and process death and demonstrate restoration without duplicate work.

## Related topics

- [Processes and threads](/technical-foundations/cs-and-runtime-fundamentals/processes-and-threads/)
- [Local persistence and schema migrations](/specialization-paths/mobile-application-engineering/local-persistence-and-migrations/)
- [Background execution and reliable work scheduling](/specialization-paths/mobile-application-engineering/background-execution/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
