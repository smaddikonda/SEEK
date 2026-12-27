---
title: "Mobile testing, device matrices, and automation"
description: "A passing desktop test suite cannot capture device-specific lifecycle, permission, OS or connectivity behavior."
sidebar:
  order: 18
---

## What it is

Keep business logic tests fast and deterministic, then use component, integration and a small number of UI tests to cover platform boundaries. Choose a risk-based device and OS matrix, control state/time/network, exercise interruptions and use real devices for hardware-sensitive behavior.

## Why it matters

A passing desktop test suite cannot capture device-specific lifecycle, permission, OS or connectivity behavior.

## What to know

- [ ] Local versus simulator, emulator and device tests
- [ ] Test doubles and deterministic state
- [ ] Lifecycle, permission and connectivity scenarios
- [ ] Risk-based device and OS coverage
- [ ] Flakiness, diagnostics and release gates

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Unit, integration and end-to-end tests.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Fundamentals of testing Android apps](https://developer.android.com/training/testing/fundamentals) — Test levels and doubles.
- **Read · article or guide:** [Android testing strategies](https://developer.android.com/training/testing/fundamentals/strategies) — Local versus device tests.
- **Read · article or guide:** [XCTest](https://developer.apple.com/documentation/xctest) — UI and integration testing.
- **Read · article or guide:** [Swift Testing](https://developer.apple.com/documentation/testing) — Deterministic unit tests.
- **Read · article or guide:** [Core app quality guidelines](https://developer.android.com/docs/quality-guidelines/core-app-quality) — Release quality rubric.
- **Read · article or guide:** [Android activity lifecycle](https://developer.android.com/guide/components/activities/activity-lifecycle) — Lifecycle callbacks and state.
- **Watch · YouTube:** [Testing Android apps](https://www.youtube.com/watch?v=qeFWCYc7u3E) — Device testing.
- **Watch · YouTube:** [Apple testing](https://www.youtube.com/watch?v=WFnkNcvLnCI) — Test strategy.

## Practice

- Build a matrix for OS versions, screen sizes and connectivity.
- Automate an offline edit and restart scenario.
- Diagnose a flaky UI test that relies on fixed sleeps.

## Readiness check

Explain what each test layer assures and demonstrate a reproducible device-specific failure test.

## Related topics

- [Risk-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/risk-based-testing/)
- [Flaky tests and their mitigation](/designing-and-operating-systems/software-testing-and-quality-engineering/flaky-tests/)
- [App lifecycle, process death, and state restoration](/specialization-paths/mobile-application-engineering/app-lifecycle-and-process-death/)
- [App signing, distribution, and release engineering](/specialization-paths/mobile-application-engineering/app-signing-and-release/)

[Back to Mobile application engineering](/specialization-paths/mobile-application-engineering/)
