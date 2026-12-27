---
title: "Test case design techniques"
description: "Systematic selection finds meaningful cases without enumerating every input."
sidebar:
  order: 3
---

## What it is

Equivalence partitioning chooses representatives of inputs expected to behave alike; boundary analysis targets transitions between partitions. Decision tables expose combinations of rules, state-transition tests expose history-dependent behavior, and pairwise selection reduces combinatorial cost without proving higher-order interactions. White-box analysis complements specification-based techniques.

## Why it matters

Systematic selection finds meaningful cases without enumerating every input.

## What to know

- [ ] Valid and invalid equivalence classes; boundary values
- [ ] Decision tables and contradictory or missing rules
- [ ] State-transition sequences and invalid transitions
- [ ] Pairwise combinations versus exhaustive exploration
- [ ] Statement and branch paths; oracle quality and expected outcomes

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Acceptance criteria and basic testing.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [ISTQB Foundation syllabus](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) — Read the relevant testing fundamentals or technique section.
- **Read · article or guide:** [Google: Unit testing](https://abseil.io/resources/swe-book/html/ch12.html) — Focus on behavior, clear assertions and maintainability.
- **Read · article or guide:** [Google: Testing overview](https://abseil.io/resources/swe-book/html/ch11.html) — Compare test size, fidelity and confidence.
- **Read · article or guide:** [Fowler: Practical test pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — Compare test scopes and trade-offs.
- **Read · article or guide:** [Hypothesis: Stateful tests](https://hypothesis.readthedocs.io/en/latest/stateful.html) — Explore rules, preconditions and invariants.
- **Read · article or guide:** [Scott Wlaschin: Choosing properties](https://fsharpforfunandprofit.com/posts/property-based-testing-2/) — Study round trips and invariant patterns.
- **Watch · YouTube:** [Equivalence partitions and boundary analysis](https://www.youtube.com/watch?v=uydAyjqTSiw) — Work through representative values.
- **Watch · YouTube:** [Boundary analysis, equivalence and decision tables](https://www.youtube.com/watch?v=b2EZifZtFi8) — Compare design techniques.

## Practice

- Design boundary cases for age eligibility with inclusive endpoints and missing input.
- Build a decision table for discounts and membership combinations.
- Test an order state machine with valid and invalid transitions.

## Readiness check

Given an unfamiliar rule set, derive representative cases and explain which combinations remain untested.

## Related topics

- [Risk-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/risk-based-testing/)
- [State machines](/technical-foundations/software-construction-and-lld/state-machines/)
- [Model-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/model-based-testing/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
