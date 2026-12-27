---
title: "Flaky tests and their mitigation"
description: "An unreliable signal delays delivery and normalizes ignoring real failures."
sidebar:
  order: 13
---

## What it is

A flaky test alternates pass and fail under nominally unchanged code. Causes include races, time, order dependence, shared data, environment drift, unstable external systems and true intermittent product bugs. Capture artifacts and distinguish suite defects from product defects. Limited retries can measure flakiness; quarantine must have ownership, expiry and a repair plan.

## Why it matters

An unreliable signal delays delivery and normalizes ignoring real failures.

## What to know

- [ ] Definition, detection and reproduction of intermittent failures
- [ ] Race conditions, shared state, waits and resource starvation
- [ ] Run history, seeds, traces and environment evidence
- [ ] Retries, quarantine, escalation and lost confidence
- [ ] Root-cause repair, verification and flake rate trends

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Deterministic testing and automation architecture.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google Testing Blog: Flaky tests at Google](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html) — Study signal loss, detection and remediation.
- **Read · article or guide:** [Google Testing Blog: Where do flaky tests come from?](https://testing.googleblog.com/2017/04/where-do-our-flaky-tests-come-from.html) — Compare flakiness with test scope and resources.
- **Read · article or guide:** [Playwright: Clock](https://playwright.dev/docs/clock) — Control time-dependent behavior.
- **Read · article or guide:** [Playwright: Trace viewer](https://playwright.dev/docs/trace-viewer) — Use artifacts for failure diagnosis.
- **Read · article or guide:** [Playwright: Isolation](https://playwright.dev/docs/browser-contexts) — Understand independent test state.
- **Read · article or guide:** [Playwright: Best practices](https://playwright.dev/docs/best-practices) — Focus on behavior and resilient waits.
- **Watch · YouTube:** [Sauce Labs: Flaky tests](https://www.youtube.com/watch?v=Gn2TcLR2Cy0) — Recognize false signals.
- **Watch · YouTube:** [Semaphore: Fixing flaky tests](https://www.youtube.com/watch?v=Mhe-quHWe60) — Work through diagnosis.

## Practice

- Reproduce a flaky expiry or asynchronous UI test under stress.
- Replace an arbitrary sleep with a bounded condition; capture failure context.
- Create a quarantine policy with a repair owner and expiry.

## Readiness check

Classify an intermittent failure using evidence and demonstrate a stable repair rather than hiding it with retries.

## Related topics

- [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/)
- [Test data and environment management](/designing-and-operating-systems/software-testing-and-quality-engineering/test-data-and-environments/)
- [Continuous testing and quality gates](/designing-and-operating-systems/software-testing-and-quality-engineering/continuous-testing-and-quality-gates/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
