---
title: "Test automation architecture"
description: "Automation is production software with its own interfaces, reliability and maintenance costs."
sidebar:
  order: 12
---

## What it is

Separate scenario intent, reusable domain actions, protocol or UI adapters, fixtures, assertions and execution/reporting. Keep tests readable and coupling local; avoid a giant generic framework that hides behavior. Design runner isolation, parallelism, observability, ownership and testability alongside the system. Choose a framework based on risks and lifecycle cost rather than feature count.

## Why it matters

Automation is production software with its own interfaces, reliability and maintenance costs.

## What to know

- [ ] Test intent versus adapters and reusable domain actions
- [ ] Fixtures, dependency lifecycle and isolated parallel workers
- [ ] Stable selectors, public behavior and diagnostic assertions
- [ ] Reports, traces, artifacts, ownership and suite maintenance
- [ ] Testability seams, framework choices and incremental adoption

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Test levels, test doubles and fixtures.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Playwright: Page object models](https://playwright.dev/docs/pom) — Compare reusable adapters and coupled tests.
- **Read · article or guide:** [Playwright: Fixtures](https://playwright.dev/docs/test-fixtures) — Inspect setup, dependencies and teardown.
- **Read · article or guide:** [Playwright: Best practices](https://playwright.dev/docs/best-practices) — Focus on behavior and resilient waits.
- **Read · article or guide:** [Playwright: Parallelism](https://playwright.dev/docs/test-parallel) — Review workers and isolation.
- **Read · article or guide:** [Playwright: Trace viewer](https://playwright.dev/docs/trace-viewer) — Use artifacts for failure diagnosis.
- **Read · article or guide:** [Google: Unit testing](https://abseil.io/resources/swe-book/html/ch12.html) — Focus on behavior, clear assertions and maintainability.
- **Watch · YouTube:** [Agile Singapore: Test automation systems thinking](https://www.youtube.com/watch?v=G61ZPuZmQTM) — Consider the lifecycle of a suite.
- **Watch · YouTube:** [Google GTAC: What testability tells us](https://www.youtube.com/watch?v=1keyEiJHqPw) — Connect system design to testability.

## Practice

- Design API and UI tests for one workflow with shared data setup but independent assertions.
- Refactor a brittle suite to isolate protocol adapters and remove hard-coded sleeps.
- Compare two designs using runtime, diagnosability, maintenance and fidelity.

## Readiness check

Sketch and defend an automation architecture with a parallel execution and failure-diagnosis plan.

## Related topics

- [Testability and object-oriented design](/technical-foundations/object-oriented-design-and-design-patterns/testability-and-object-oriented-design/)
- [Test data and environment management](/designing-and-operating-systems/software-testing-and-quality-engineering/test-data-and-environments/)
- [Flaky tests and their mitigation](/designing-and-operating-systems/software-testing-and-quality-engineering/flaky-tests/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
