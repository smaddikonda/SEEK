---
title: "Property-based testing"
description: "Generated examples challenge assumptions that hand-picked cases rarely exercise."
sidebar:
  order: 5
---

## What it is

A property describes a relation that should hold across a domain: sorting preserves the multiset, serialization round-trips, or adding an item never lowers a count. A generator samples valid and invalid cases; shrinking seeks a smaller failure. Properties are partial oracles, so a weak property can pass incorrect implementations. Keep examples for important concrete behavior.

## Why it matters

Generated examples challenge assumptions that hand-picked cases rarely exercise.

## What to know

- [ ] Properties versus examples; invariants and metamorphic relations
- [ ] Generators, constraints, distributions and edge cases
- [ ] Shrinking, replay seeds and reproducible counterexamples
- [ ] Weak or tautological oracles; independent reference models
- [ ] Budgets, deterministic execution and regression promotion

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Invariants, unit tests and test cases.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Hypothesis: What is property-based testing?](https://hypothesis.works/articles/what-is-property-based-testing/) — Contrast generated properties and examples.
- **Read · article or guide:** [Hypothesis: Quickstart](https://hypothesis.readthedocs.io/en/latest/quickstart.html) — Follow generation and failure reproduction.
- **Read · article or guide:** [Scott Wlaschin: Choosing properties](https://fsharpforfunandprofit.com/posts/property-based-testing-2/) — Study round trips and invariant patterns.
- **Read · article or guide:** [fast-check: Getting started](https://fast-check.dev/docs/introduction/getting-started/) — Compare generators and shrinking.
- **Read · article or guide:** [Hypothesis: Stateful tests](https://hypothesis.readthedocs.io/en/latest/stateful.html) — Explore rules, preconditions and invariants.
- **Read · article or guide:** [Google: Unit testing](https://abseil.io/resources/swe-book/html/ch12.html) — Focus on behavior, clear assertions and maintainability.
- **Watch · YouTube:** [NDC: Scott Wlaschin on property testing](https://www.youtube.com/watch?v=IYzDFHx6QPY) — Find useful properties.
- **Watch · YouTube:** [Ziverge: Fixing production with property checks](https://www.youtube.com/watch?v=ZHcHeuuar-4) — Follow a failure-driven example.

## Practice

- Define two independent properties for sorting and test intentionally broken implementations.
- Generate nested inputs for a serializer; retain the smallest counterexample.
- Show why a property asserting only output length misses an incorrect result.

## Readiness check

Implement a generated property test, explain its oracle and reproduce a shrunk failure.

## Related topics

- [Invariants](/technical-foundations/software-construction-and-lld/invariants/)
- [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/)
- [Mutation testing](/designing-and-operating-systems/software-testing-and-quality-engineering/mutation-testing/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
