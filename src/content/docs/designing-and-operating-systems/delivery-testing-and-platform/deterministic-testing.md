---
title: "Deterministic testing"
description: "A field guide to Deterministic testing."
sidebar:
  order: 14
---

## Definition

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

- **Primary:** [Software Engineering at Google: Testing Overview](https://abseil.io/resources/swe-book/html/ch11.html) — Study test scope, confidence, scale, determinism, and tradeoffs; focus on useful behavioral evidence rather than test-count targets. <a class="resource-details" href="/start-here/resource-catalog/#dpe-swe-testing" aria-label="Resource details for Software Engineering at Google: Testing Overview">Resource details</a>
- **Complementary:** [Playwright: Isolation](https://playwright.dev/docs/browser-contexts) — A concrete example of isolated browser state; database and external effects still need separate control. <a class="resource-details" href="/start-here/resource-catalog/#dpe-playwright-isolation" aria-label="Resource details for Playwright: Isolation">Resource details</a>

## Practice

- Replace time-dependent behavior with an injected clock and test expiry boundaries without sleeping.
- Reproduce a randomized failure from a recorded seed and isolate state across parallel test runs.
- Investigate a flaky asynchronous test using conditions and diagnostics, then verify the repair rather than adding repeated retries.

## Readiness check

Reproduce a failing test from its recorded inputs and explain how time, state, randomness, and scheduling are controlled.

## Related topics

[Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/) · [Environment consistency and local multi-service development](/designing-and-operating-systems/delivery-testing-and-platform/local-development/) · [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
