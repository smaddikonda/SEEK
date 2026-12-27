---
title: "Mutation testing"
description: "Executing code does not demonstrate that assertions notice incorrect behavior."
sidebar:
  order: 6
---

## What it is

Mutation testing introduces small deliberate changes to a program (for example, reversing a comparison) and reruns tests. A killed mutant is detected; a survivor suggests missing evidence or an equivalent change. Mutation score measures detected mutants among relevant executed mutants, not defect freedom. Sampling, changed-code analysis and time budgets control cost.

## Why it matters

Executing code does not demonstrate that assertions notice incorrect behavior.

## What to know

- [ ] Mutation operators; killed, survived, uncovered and equivalent mutants
- [ ] Distinguish structural coverage from fault detection
- [ ] Weak assertions and unreachable code
- [ ] Mutation score denominator and equivalent-mutant limitations
- [ ] Cost, prioritization and interpretation in CI

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Unit tests and code coverage.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Stryker: Introduction to mutation testing](https://stryker-mutator.io/blog/introduction-to-mutation-testing/) — Inspect killed and surviving mutants.
- **Read · article or guide:** [Microsoft: Mutation testing](https://learn.microsoft.com/en-us/dotnet/core/testing/mutation-testing) — Read the conceptual examples.
- **Read · article or guide:** [PIT: Basic concepts](https://pitest.org/quickstart/basic_concepts/) — Understand mutation operators and outcomes.
- **Read · article or guide:** [Google Testing Blog: Code coverage best practices](https://testing.googleblog.com/2020/08/code-coverage-best-practices.html) — Identify what coverage cannot tell you.
- **Read · article or guide:** [Google Testing Blog: Mutation testing](https://testing.googleblog.com/2021/04/mutation-testing.html) — Compare mutation-based evidence in large systems.
- **Read · article or guide:** [Google: Unit testing](https://abseil.io/resources/swe-book/html/ch12.html) — Focus on behavior, clear assertions and maintainability.
- **Watch · YouTube:** [ACCU: Kill all mutants](https://www.youtube.com/watch?v=u78zWfkCZ1Q) — Introduce mutation score.
- **Watch · YouTube:** [Bas Dijkstra: Introduction to mutation testing](https://www.youtube.com/watch?v=aqj8PUNzxis) — Compare operators and survivors.

## Practice

- Mutate a price threshold and a return value; see which tests detect each.
- Improve assertions without coupling to implementation details.
- Compare suite coverage and mutation score before and after changes.

## Readiness check

Explain a surviving mutant, decide whether it warrants a new test, and defend an economical mutation budget.

## Related topics

- [Code coverage and its limitations](/designing-and-operating-systems/software-testing-and-quality-engineering/code-coverage/)
- [Property-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/property-based-testing/)
- [Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
