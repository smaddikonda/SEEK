---
title: "Model-based testing"
description: "A behavioral model generates test sequences that expose history-dependent defects."
sidebar:
  order: 8
---

## What it is

Model-based testing represents intended states, transitions, guards and outcomes independently of implementation. A traversal or generator selects paths; adapters execute events against the system and compare outputs with the model. Coverage goals can target states, transitions or combinations. The model must remain simpler than the system and be independently reviewed.

## Why it matters

A behavioral model generates test sequences that expose history-dependent defects.

## What to know

- [ ] Model states, transitions, preconditions, guards and invariants
- [ ] State and transition coverage; path explosion
- [ ] Generated event sequences, adapters and observations
- [ ] Model versus implementation fidelity; shared mistakes
- [ ] Failure replay and model evolution

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** State machines and test case design.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Stately: Model-based testing](https://stately.ai/docs/model-based-testing) — Study graph traversal and event paths.
- **Read · article or guide:** [Stately: States](https://stately.ai/docs/states) — Distinguish states and transitions.
- **Read · article or guide:** [Hypothesis: Stateful tests](https://hypothesis.readthedocs.io/en/latest/stateful.html) — Explore rules, preconditions and invariants.
- **Read · article or guide:** [Hypothesis: Quickstart](https://hypothesis.readthedocs.io/en/latest/quickstart.html) — Follow generation and failure reproduction.
- **Read · article or guide:** [ISTQB Foundation syllabus](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) — Read the relevant testing fundamentals or technique section.
- **Read · article or guide:** [Google: Unit testing](https://abseil.io/resources/swe-book/html/ch12.html) — Focus on behavior, clear assertions and maintainability.
- **Watch · YouTube:** [ReactConf: David Khourshid on model-based testing](https://www.youtube.com/watch?v=pA3DXExjKqI) — Generate paths from a state model.
- **Watch · YouTube:** [David Khourshid: Testing with state machines](https://www.youtube.com/watch?v=LBBC-CiiPQY) — Connect transitions to assertions.

## Practice

- Model an order lifecycle with cancel, pay and ship actions.
- Generate paths including forbidden transitions; compare actual state and side effects.
- Inject a defect dependent on an earlier event and report the shortest failing sequence.

## Readiness check

Defend a model and coverage goal, execute generated sequences, and explain how model defects are distinguished from system defects.

## Related topics

- [State machines](/technical-foundations/software-construction-and-lld/state-machines/)
- [Test case design techniques](/designing-and-operating-systems/software-testing-and-quality-engineering/test-case-design/)
- [Property-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/property-based-testing/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
