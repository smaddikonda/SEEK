---
title: "Mobile observability, crashes, and rollout health"
description: "Field failures depend on device, OS, network, app version and rollout cohort; server monitoring alone cannot explain them."
sidebar:
  order: 20
---

## What it is

Collect privacy-conscious crashes, hangs, startup and responsiveness metrics, segment by relevant low-cardinality dimensions, associate release identifiers and symbol files, and account for offline or delayed telemetry. Pair client health with backend service signals and define release halt thresholds.

## Why it matters

Field failures depend on device, OS, network, app version and rollout cohort; server monitoring alone cannot explain them.

## What to know

- [ ] Crash-free users versus sessions
- [ ] Crash symbolication, hangs and ANRs
- [ ] Version, device and rollout segmentation
- [ ] Sampling, delayed upload and private-data avoidance
- [ ] Client-server correlation and release health gates

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Logs, metrics and app releases.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Android vitals](https://developer.android.com/topic/performance/vitals) — User-perceived health.
- **Read · article or guide:** [Application not responding](https://developer.android.com/topic/performance/vitals/anr) — Blocked main threads.
- **Read · article or guide:** [MetricKit](https://developer.apple.com/documentation/metrickit) — Aggregated field performance diagnostics.
- **Read · article or guide:** [Diagnosing memory, thread and crash issues early](https://developer.apple.com/documentation/xcode/diagnosing-memory-thread-and-crash-issues-early) — Detect runtime failures.
- **Read · article or guide:** [Diagnosing performance issues early](https://developer.apple.com/documentation/xcode/diagnosing-performance-issues-early) — Field and pre-release performance.
- **Read · article or guide:** [Core app quality guidelines](https://developer.android.com/docs/quality-guidelines/core-app-quality) — Release quality rubric.
- **Watch · YouTube:** [Android vitals](https://www.youtube.com/watch?v=mXzy0NX9bSM) — Field quality.
- **Watch · YouTube:** [Apple diagnostics](https://www.youtube.com/watch?v=O-5OGQRB6gQ) — Observe production behavior.

## Practice

- Design a privacy-safe crash event schema.
- Compare a rollout cohort to a prior version controlling device classes.
- Define halt criteria for startup and crash regressions.

## Readiness check

Diagnose a version-specific field regression using segmented telemetry and a release decision.

## Related topics

- [App signing, distribution, and release engineering](/specialization-paths/mobile-application-engineering/app-signing-and-release/)
- [Startup, rendering, memory, and mobile performance](/specialization-paths/mobile-application-engineering/mobile-performance/)
- [Permissions, consent, and mobile privacy](/specialization-paths/mobile-application-engineering/permissions-and-privacy/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
