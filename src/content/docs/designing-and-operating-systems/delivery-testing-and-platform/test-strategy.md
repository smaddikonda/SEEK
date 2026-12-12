---
title: "Test pyramids and alternatives"
description: "A field guide to Test pyramids and alternatives."
sidebar:
  order: 12
---

## Definition

A test strategy assigns confidence checks across scopes according to risk, speed, fidelity, diagnosability, and maintenance cost. A test pyramid emphasizes many small checks and fewer broad ones; alternatives such as integration-heavy strategies can fit different architectures. The shape is a heuristic rather than a required ratio.

Coverage numbers do not establish useful fault detection. Define critical invariants, likely changes, boundary risks, and failure modes, then choose the smallest credible test for each. Broad tests remain important where behavior emerges only from composition. Flakiness, slow feedback, unrealistic doubles, and unclear ownership weaken the whole strategy.

## Why it matters

A useful portfolio catches consequential regressions quickly without becoming an unreliable delivery bottleneck.

## What to know

- [ ] Risk/invariant-based selection; pyramid and alternative portfolios
- [ ] Scope, fidelity, isolation, speed, diagnosis, and maintenance tradeoffs
- [ ] Behavior versus implementation details; coverage and mutation evidence
- [ ] Doubles versus real dependencies, contract gaps, and critical journeys
- [ ] Flakiness, CI time, ownership, feedback stages, and portfolio evolution

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Basic unit and integration tests.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Tutorial article:** [Martin Fowler: Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — Select test scope, doubles, and integration examples.
- **Open book chapter:** [Software Engineering at Google: Testing Overview](https://abseil.io/resources/swe-book/html/ch11.html) — Select test size, fidelity, and confidence sections.
- **Open book chapter:** [Software Engineering at Google: Unit Testing](https://abseil.io/resources/swe-book/html/ch12.html) — Behavior, maintainability, and clear failures.
- **Open book chapter:** [Software Engineering at Google: Test Doubles](https://abseil.io/resources/swe-book/html/ch13.html) — Choose real objects, fakes, stubs, and mocks deliberately.
- **Open book chapter:** [Software Engineering at Google: Larger Testing](https://abseil.io/resources/swe-book/html/ch14.html) — Integration scope, environments, and scale.
- **Tutorial:** [Pact: Consumer-driven contracts](https://docs.pact.io/consumer) — Provider compatibility and contract ownership.
- **Practitioner article:** [Google Testing Blog: Flaky Tests at Google](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html) — Recognize unreliable evidence and remediation tradeoffs.
- **Tutorial:** [Hypothesis: Quickstart](https://hypothesis.readthedocs.io/en/latest/quickstart.html) — Generate inputs, shrink failures, and reproduce examples.
- **YouTube video:** [Dave Farley: Testing Strategy for DevOps](https://www.youtube.com/watch?v=z-3aSVfoyBY) — A focused explanation of what to test and when.
- **YouTube video:** [Dave Farley: Acceptance Testing webinar](https://www.youtube.com/watch?v=SuDIYk9GBpE) — Select the test-design and maintenance discussion; compare it with your critical user journeys.
- **Further reading:** [Martin Fowler: Test Pyramid](https://martinfowler.com/bliki/TestPyramid.html) — Original heuristic for balancing test cost and feedback; the shape is guidance rather than a universal numeric ratio. <a class="resource-details" href="/start-here/resource-catalog/#dpe-pyramid" aria-label="Resource details for Martin Fowler: Test Pyramid">Resource details</a>

## Practice

- Map checkout invariants and deployment risks to the smallest credible test level.
- Compare a mock-heavy portfolio with database integration tests and identify missing contract evidence in each.
- Remove a redundant brittle test and add a risk-focused check, explaining how confidence and feedback time change.

## Readiness check

Defend a test portfolio by the faults it detects and the confidence gaps it deliberately covers elsewhere.

## Related topics

[Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/) · [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/) · [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/) · [Coding tests](/technical-foundations/coding-and-problem-solving/testing/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

