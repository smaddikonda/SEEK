---
title: "Verification and validation"
description: "Conformance to a specification is not the same thing as meeting a user need."
sidebar:
  order: 1
---

## What it is

Verification asks whether an artifact meets specified requirements; validation asks whether the resulting system meets the intended use. Reviews, static analysis, executable tests and user evaluation can provide evidence at different stages. Neither substitutes for clear requirements or a credible oracle. A correct implementation of the wrong requirement can pass verification and still fail validation.

## Why it matters

Conformance to a specification is not the same thing as meeting a user need.

## What to know

- [ ] Verification versus validation; product versus process evidence
- [ ] Static review versus dynamic execution
- [ ] Acceptance criteria, traceability and test oracles
- [ ] Functional and nonfunctional evidence; limitations of exhaustive testing
- [ ] Who defines intended use, who reviews evidence, and residual uncertainty

## Depth and priority

**Depth:** Explain. **Priority:** Core for this track. **Prerequisites:** Requirements and acceptance criteria.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [ISTQB Foundation syllabus](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) — Read the relevant testing fundamentals or technique section.
- **Read · article or guide:** [Google: Testing overview](https://abseil.io/resources/swe-book/html/ch11.html) — Compare test size, fidelity and confidence.
- **Read · article or guide:** [Google: Unit testing](https://abseil.io/resources/swe-book/html/ch12.html) — Focus on behavior, clear assertions and maintainability.
- **Read · article or guide:** [Google: Larger testing](https://abseil.io/resources/swe-book/html/ch14.html) — Select the scope and environment discussion.
- **Read · article or guide:** [Fowler: Practical test pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — Compare test scopes and trade-offs.
- **Read · article or guide:** [DORA: Test automation](https://dora.dev/capabilities/test-automation/) — Connect automated feedback with delivery performance.
- **Watch · YouTube:** [Verification and validation — Software Testing Mentor](https://www.youtube.com/watch?v=UeMBhDwmOrE) — Compare conformance and fitness.
- **Watch · YouTube:** [ISTQB verification versus validation — Test Made Easy](https://www.youtube.com/watch?v=k7Y-ih_CEAY) — Reinforce the distinction with examples.

## Practice

- Write acceptance criteria for a password reset feature; separate specification conformance from user suitability.
- Find one requirement that can pass a technical test but fail a user workflow; propose a validation activity.
- Trace a defect to either incorrect implementation or incorrect requirements.

## Readiness check

Explain the evidence needed for both verification and validation of a new feature, and identify what each test cannot prove.

## Related topics

- [Usability and user testing](/specialization-paths/frontend-engineering-and-ux/usability-and-user-testing/)
- [A/B testing and controlled product experiments](/designing-and-operating-systems/software-testing-and-quality-engineering/controlled-product-experiments/)
- [Requirements decomposition](/technical-foundations/software-construction-and-lld/requirements-decomposition/)
- [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
