---
title: "Deterministic testing"
description: "Trustworthy feedback requires distinguishing a genuine regression from uncontrolled test behavior."
sidebar:
  order: 14
---

## What it is

Deterministic testing makes important inputs and scheduling assumptions controllable so a given scenario can be reproduced. Time, randomness, process environment, shared data, network behavior, and asynchronous completion are common sources of accidental variation.

Use explicit clocks, reproducible seeds, isolated state, and condition-based synchronization rather than arbitrary sleeps. Concurrency tests may deliberately explore multiple schedules, but must preserve enough information to reproduce a failing one. Retries can expose intermittent failures but should not silently convert flaky tests into acceptable signals. Treat failure artifacts, cleanup, ownership, and repair as part of the test system.

## Why it matters

Trustworthy feedback requires distinguishing a genuine regression from uncontrolled test behavior.

## What to know

- [ ] Controlled clocks, randomness/seeds, locale, environment, and input data
- [ ] Isolation, fixtures, cleanup, parallel execution, and shared resources
- [ ] Condition-based waits, asynchronous boundaries, schedules, and time budgets
- [ ] Property/fuzz/concurrency tests, shrinking, seeds, and failure reproduction
- [ ] Flake detection, quarantine ownership, artifacts, and retry limits

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Tests; concurrency; asynchronous execution.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Practitioner article:** [Google Testing Blog: Flaky Tests at Google](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html) — Recognize unreliable evidence and remediation tradeoffs.
- **Open book chapter:** [Software Engineering at Google: Testing Overview](https://abseil.io/resources/swe-book/html/ch11.html) — Select test size, fidelity, and confidence sections.
- **Guide:** [Playwright: Isolation](https://playwright.dev/docs/browser-contexts) — Separate browser state between tests.
- **Tutorial:** [Playwright: Clock](https://playwright.dev/docs/clock) — Control time and advance deterministic timer scenarios.
- **Tutorial:** [Hypothesis: Quickstart](https://hypothesis.readthedocs.io/en/latest/quickstart.html) — Generate inputs, shrink failures, and reproduce examples.
- **Guide:** [Playwright: Best practices](https://playwright.dev/docs/best-practices) — Use user-visible behavior, isolation, and resilient waits.
- **Open book chapter:** [Software Engineering at Google: Unit Testing](https://abseil.io/resources/swe-book/html/ch12.html) — Behavior, maintainability, and clear failures.
- **Open book chapter:** [Software Engineering at Google: Test Doubles](https://abseil.io/resources/swe-book/html/ch13.html) — Choose real objects, fakes, stubs, and mocks deliberately.
- **YouTube video:** [Dave Farley: Testing Strategy for DevOps](https://www.youtube.com/watch?v=z-3aSVfoyBY) — A focused explanation of what to test and when.
- **YouTube video:** [Dave Farley: Acceptance Testing webinar](https://www.youtube.com/watch?v=SuDIYk9GBpE) — Select the test-design and maintenance discussion; compare it with your critical user journeys.

## Practice

- Replace time-dependent behavior with an injected clock and test expiry boundaries without sleeping.
- Reproduce a randomized failure from a recorded seed and isolate state across parallel test runs.
- Investigate a flaky asynchronous test using conditions and diagnostics, then verify the repair rather than adding repeated retries.

## Readiness check

Reproduce a failing test from its recorded inputs and explain how time, state, randomness, and scheduling are controlled.

## Related topics

- [Flaky tests and their mitigation](/designing-and-operating-systems/software-testing-and-quality-engineering/flaky-tests/)
- [Test data and environment management](/designing-and-operating-systems/software-testing-and-quality-engineering/test-data-and-environments/)
- [Property-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/property-based-testing/)
- [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/)
- [Environment consistency and local multi-service development](/designing-and-operating-systems/delivery-testing-and-platform/local-development/)
- [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)
