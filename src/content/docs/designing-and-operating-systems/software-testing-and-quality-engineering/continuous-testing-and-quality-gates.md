---
title: "Continuous testing and quality gates"
description: "Confidence should grow along the delivery path without slowing every change unnecessarily."
sidebar:
  order: 15
---

## What it is

Continuous testing makes evidence available from local work through commit, integration, deployment and production verification. Gates enforce agreed criteria for a specific artifact and risk class; fast checks run early, expensive or environment-specific checks later. A failing gate needs actionable diagnostics and ownership. Exceptions must be explicit, time-limited and reviewed.

## Why it matters

Confidence should grow along the delivery path without slowing every change unnecessarily.

## What to know

- [ ] Feedback stages, test selection and artifact identity
- [ ] Blocking versus advisory gates and risk-based thresholds
- [ ] Parallelism, caching and runtime budgets
- [ ] Flake handling, explicit exceptions and audit evidence
- [ ] Canaries, post-deployment checks and rollback criteria

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Test strategy, CI/CD and risk-based testing.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [DORA: Test automation](https://dora.dev/capabilities/test-automation/) — Connect automated feedback with delivery performance.
- **Read · article or guide:** [DORA: Continuous integration](https://dora.dev/capabilities/continuous-integration/) — Understand rapid shared feedback.
- **Read · article or guide:** [DORA: Continuous delivery](https://dora.dev/capabilities/continuous-delivery/) — Trace release evidence and automation.
- **Read · article or guide:** [Fowler: Practical test pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — Compare test scopes and trade-offs.
- **Read · article or guide:** [Google: Larger testing](https://abseil.io/resources/swe-book/html/ch14.html) — Select the scope and environment discussion.
- **Read · article or guide:** [Google Testing Blog: Flaky tests at Google](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html) — Study signal loss, detection and remediation.
- **Watch · YouTube:** [GOTO: Dave Farley, continuous integration versus feature branches](https://www.youtube.com/watch?v=pXovk-5J0Lg) — Compare feedback cycles.
- **Watch · YouTube:** [Dave Farley: Acceptance testing webinar](https://www.youtube.com/watch?v=SuDIYk9GBpE) — Select the release evidence discussion.

## Practice

- Sketch a pipeline with fast checks, contract verification and critical journeys.
- Set an explicit quality gate, then handle a known flaky test without losing accountability.
- Design post-release verification and rollback evidence for a risky migration.

## Readiness check

Defend a pipeline gate policy using detection value, feedback latency, ownership and residual risk.

## Related topics

- [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/)
- [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/)
- [Flaky tests and their mitigation](/designing-and-operating-systems/software-testing-and-quality-engineering/flaky-tests/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
