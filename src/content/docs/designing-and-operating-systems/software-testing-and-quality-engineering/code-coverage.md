---
title: "Code coverage and its limitations"
description: "Coverage shows where execution reached, not whether behavior was correct."
sidebar:
  order: 14
---

## What it is

Statement, line and branch coverage measure different structural events during tests. Condition and path coverage offer finer distinctions but can be expensive or infeasible. An assertion-free test can execute code and raise coverage without detecting defects. Use uncovered changed or risky code to guide investigation; combine coverage with behavior, mutation and risk evidence.

## Why it matters

Coverage shows where execution reached, not whether behavior was correct.

## What to know

- [ ] Statement, line, branch, condition and path coverage
- [ ] Denominators, generated code and unreachable paths
- [ ] Coverage versus meaningful assertions and fault detection
- [ ] Changed-code coverage and risk-weighted review
- [ ] Coverage trends and perverse incentives from numeric targets

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Unit tests and control flow.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google Testing Blog: Code coverage best practices](https://testing.googleblog.com/2020/08/code-coverage-best-practices.html) — Identify what coverage cannot tell you.
- **Read · article or guide:** [Google: Unit testing](https://abseil.io/resources/swe-book/html/ch12.html) — Focus on behavior, clear assertions and maintainability.
- **Read · article or guide:** [Google: Testing overview](https://abseil.io/resources/swe-book/html/ch11.html) — Compare test size, fidelity and confidence.
- **Read · article or guide:** [ISTQB Foundation syllabus](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) — Read the relevant testing fundamentals or technique section.
- **Read · article or guide:** [Stryker: Introduction to mutation testing](https://stryker-mutator.io/blog/introduction-to-mutation-testing/) — Inspect killed and surviving mutants.
- **Read · article or guide:** [PIT: Basic concepts](https://pitest.org/quickstart/basic_concepts/) — Understand mutation operators and outcomes.
- **Watch · YouTube:** [Google GTAC: Test coverage at Google](https://www.youtube.com/watch?v=4bublRBCLVQ) — Interpret coverage at scale.
- **Watch · YouTube:** [Benjamin Day: Code coverage demonstration](https://www.youtube.com/watch?v=F0tZc3TKWIo) — Inspect coverage output.

## Practice

- Execute every line of a function without assertions, then introduce a defect.
- Add branch-focused cases and compare line and branch results.
- Use a risk-based review to justify leaving a low-value path uncovered.

## Readiness check

Interpret a coverage report, show a missed defect despite high coverage, and propose stronger evidence.

## Related topics

- [Mutation testing](/designing-and-operating-systems/software-testing-and-quality-engineering/mutation-testing/)
- [Risk-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/risk-based-testing/)
- [Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
