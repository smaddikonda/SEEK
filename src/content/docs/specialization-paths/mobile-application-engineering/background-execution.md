---
title: "Background execution and reliable work scheduling"
description: "Mobile operating systems restrict background execution to protect battery and privacy; arbitrary schedules are not reliable."
sidebar:
  order: 9
---

## What it is

Choose immediate foreground work, OS-managed deferred work or a permitted background capability according to user intent and constraints. Persist job state, make execution replay-safe and treat scheduled times as best-effort. Respect network, charge and OS restrictions.

## Why it matters

Mobile operating systems restrict background execution to protect battery and privacy; arbitrary schedules are not reliable.

## What to know

- [ ] Foreground versus deferred and continuous work
- [ ] OS scheduling, quotas and constraints
- [ ] Persistent jobs, replay and cancellation
- [ ] Background transfers and expiry
- [ ] Recovery after reboot and process termination

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Lifecycle, concurrency and networking.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Background work overview](https://developer.android.com/develop/background-work) — Choose scheduling mechanism.
- **Read · article or guide:** [Persistent work](https://developer.android.com/develop/background-work/background-tasks/persistent) — Durable work and constraints.
- **Read · article or guide:** [Choosing background strategies](https://developer.apple.com/documentation/backgroundtasks/choosing-background-strategies-for-your-app) — OS-managed task scheduling.
- **Read · article or guide:** [BackgroundTasks](https://developer.apple.com/documentation/backgroundtasks) — Refresh and processing tasks.
- **Read · article or guide:** [Android process lifecycle](https://developer.android.com/guide/components/activities/process-lifecycle) — Process importance and eviction.
- **Read · article or guide:** [Android power management](https://developer.android.com/topic/performance/power) — Battery optimization.
- **Watch · YouTube:** [WorkManager](https://www.youtube.com/watch?v=IrKoBFLwTN0) — Persistent scheduling.
- **Watch · YouTube:** [Apple background tasks](https://www.youtube.com/watch?v=0aaan-dQN0g) — Background constraints.

## Practice

- Schedule a sync only when conditions permit.
- Interrupt a job halfway and prove replay is safe.
- Compare background upload with user-initiated foreground work.

## Readiness check

Explain why exact periodic background execution cannot be promised and design a resumable alternative.

## Related topics

- [App lifecycle, process death, and state restoration](/specialization-paths/mobile-application-engineering/app-lifecycle-and-process-death/)
- [Offline-first apps, synchronization, and conflicts](/specialization-paths/mobile-application-engineering/offline-first-and-sync/)
- [Battery, energy, and thermal constraints](/specialization-paths/mobile-application-engineering/battery-and-energy/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
