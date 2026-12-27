---
title: "Native, cross-platform, and shared-code trade-offs"
description: "Sharing code may reduce duplicate work but introduces framework boundaries, release coupling and platform-specific exceptions."
sidebar:
  order: 21
---

## What it is

Compare native implementations, shared business logic with native views, shared UI frameworks and mobile web. Assess rendering, platform API access, accessibility, startup, binary size, team expertise and upgrade cadence. Prototype risky flows on real devices before committing.

## Why it matters

Sharing code may reduce duplicate work but introduces framework boundaries, release coupling and platform-specific exceptions.

## What to know

- [ ] Native UI versus shared rendering architectures
- [ ] Shared logic, bridges and native module boundaries
- [ ] Platform-specific features and accessibility
- [ ] Performance, bundle size and upgrade dependencies
- [ ] Team ownership, portability and exit cost

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent for this track. **Prerequisites:** App architecture and platform APIs.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Flutter architectural overview](https://docs.flutter.dev/resources/architectural-overview) — Rendering, embedding and framework.
- **Read · article or guide:** [Flutter platform channels](https://docs.flutter.dev/platform-integration/platform-channels) — Crossing platform boundaries.
- **Read · article or guide:** [React Native architecture](https://reactnative.dev/architecture/landing-page) — Native and JavaScript responsibilities.
- **Read · article or guide:** [React Native performance](https://reactnative.dev/docs/performance) — UI and JS frame constraints.
- **Read · article or guide:** [Kotlin Multiplatform overview](https://www.jetbrains.com/help/kotlin-multiplatform-dev/get-started.html) — Shared logic with target-specific code.
- **Read · article or guide:** [Guide to app architecture](https://developer.android.com/topic/architecture) — Layer boundaries and data flow.
- **Watch · YouTube:** [React Native vs Flutter](https://www.youtube.com/watch?v=X8ipUgXH6jw) — Compare cross-platform approaches.
- **Watch · YouTube:** [Flutter engine architecture](https://www.youtube.com/watch?v=Y2aBMjWVv2Y) — Framework and rendering architecture.

## Practice

- Compare native and shared approaches for a sensor-heavy app.
- Prototype a native capability accessed from shared code.
- Estimate maintenance and migration costs across two release cycles.

## Readiness check

Defend an architecture decision using product constraints and measured platform risks.

## Related topics

- [Mobile app architecture and state ownership](/specialization-paths/mobile-application-engineering/mobile-app-architecture/)
- [Startup, rendering, memory, and mobile performance](/specialization-paths/mobile-application-engineering/mobile-performance/)
- [Device APIs, sensors, and on-device inference](/specialization-paths/mobile-application-engineering/on-device-ml-and-device-capabilities/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
