---
title: "Software testing and quality engineering"
description: "Design risk-based tests, build trustworthy automation, and reason about the evidence that software is fit for use."
sidebar:
  order: 6
---

This track covers **17 topics** for generalist engineers, QA engineers, SDETs and automation specialists. Start with the risks and intended behavior, then design evidence, automate sustainable checks, and decide what confidence is sufficient. Testing is a shared engineering responsibility, not a final handoff.

## Existing foundations

Use the canonical topics below first; their URLs and checklist progress remain in their original tracks.

- [Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/) — choose test portfolio and scope.
- [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/) — distinguish unit, integration, contract and end-to-end evidence.
- [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/) — control randomness, time, environment and schedules.
- [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/) and [Testability and object-oriented design](/technical-foundations/object-oriented-design-and-design-patterns/testability-and-object-oriented-design/) — design for testability.
- [Accessibility testing and audit](/specialization-paths/frontend-engineering-and-ux/accessibility-testing/) and [Visual and cross-browser testing](/specialization-paths/frontend-engineering-and-ux/visual-and-cross-browser-testing/) — specialize in user-facing quality.
- [Load and stress testing](/designing-and-operating-systems/performance-and-efficiency/load-and-stress-testing/) and [Restore testing](/designing-and-operating-systems/reliability-and-operations/restore-testing/) — extend testing to nonfunctional and recovery risks.

## Topic pages

### Foundations and test design

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Verification and validation](/designing-and-operating-systems/software-testing-and-quality-engineering/verification-and-validation/) | Verification versus validation; product versus process evidence | Explain | Core |
| [A/B testing and controlled product experiments](/designing-and-operating-systems/software-testing-and-quality-engineering/controlled-product-experiments/) | Design trustworthy experiments that estimate the effect of a product change. | Defend | Role-dependent |
| [Interpreting experimental results](/designing-and-operating-systems/software-testing-and-quality-engineering/interpreting-experimental-results/) | Make defensible ship, iterate, or stop decisions under statistical uncertainty. | Defend | Role-dependent |
| [Risk-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/risk-based-testing/) | Risk identification with stakeholders and failure modes | Defend | Core |
| [Test case design techniques](/designing-and-operating-systems/software-testing-and-quality-engineering/test-case-design/) | Valid and invalid equivalence classes; boundary values | Implement | Core |
| [Exploratory and regression testing](/designing-and-operating-systems/software-testing-and-quality-engineering/exploratory-and-regression-testing/) | Charters, timeboxes, heuristics and note-taking | Apply | Core |

### Generative and model-based testing

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Property-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/property-based-testing/) | Properties versus examples; invariants and metamorphic relations | Implement | Core |
| [Mutation testing](/designing-and-operating-systems/software-testing-and-quality-engineering/mutation-testing/) | Mutation operators; killed, survived, uncovered and equivalent mutants | Apply | Role-dependent |
| [Fuzz testing](/designing-and-operating-systems/software-testing-and-quality-engineering/fuzz-testing/) | Black-box versus coverage-guided fuzzing | Implement | Role-dependent |
| [Model-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/model-based-testing/) | Model states, transitions, preconditions, guards and invariants | Apply | Role-dependent |

### Automation and interfaces

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Test doubles, mocks, stubs, and fakes](/designing-and-operating-systems/software-testing-and-quality-engineering/test-doubles/) | Dummy, stub, spy, mock and fake roles | Implement | Core |
| [API and contract testing](/designing-and-operating-systems/software-testing-and-quality-engineering/api-and-contract-testing/) | Status, response shape, headers and business side effects | Implement | Core |
| [Test data and environment management](/designing-and-operating-systems/software-testing-and-quality-engineering/test-data-and-environments/) | Synthetic data, fixtures, factories and representative distributions | Implement | Core |
| [Test automation architecture](/designing-and-operating-systems/software-testing-and-quality-engineering/test-automation-architecture/) | Test intent versus adapters and reusable domain actions | Defend | Core |

### Trustworthy feedback and delivery

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Flaky tests and their mitigation](/designing-and-operating-systems/software-testing-and-quality-engineering/flaky-tests/) | Definition, detection and reproduction of intermittent failures | Implement | Core |
| [Code coverage and its limitations](/designing-and-operating-systems/software-testing-and-quality-engineering/code-coverage/) | Statement, line, branch, condition and path coverage | Apply | Core |
| [Continuous testing and quality gates](/designing-and-operating-systems/software-testing-and-quality-engineering/continuous-testing-and-quality-gates/) | Feedback stages, test selection and artifact identity | Defend | Core |

## Product Engineer focus

Use these topics with the [Product Engineer roadmap](/start-here/tracks/#product-engineer) to connect engineering decisions to customer outcomes.

- [A/B testing and controlled product experiments](/designing-and-operating-systems/software-testing-and-quality-engineering/controlled-product-experiments/)
- [Interpreting experimental results](/designing-and-operating-systems/software-testing-and-quality-engineering/interpreting-experimental-results/)

## Suggested routes

- **Generalist:** [Verification and validation](/designing-and-operating-systems/software-testing-and-quality-engineering/verification-and-validation/) → [Risk-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/risk-based-testing/) → [Test case design techniques](/designing-and-operating-systems/software-testing-and-quality-engineering/test-case-design/) → [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/) → [Test doubles, mocks, stubs, and fakes](/designing-and-operating-systems/software-testing-and-quality-engineering/test-doubles/) → [Code coverage and its limitations](/designing-and-operating-systems/software-testing-and-quality-engineering/code-coverage/).
- **Generative and robustness testing:** [Property-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/property-based-testing/) → [Mutation testing](/designing-and-operating-systems/software-testing-and-quality-engineering/mutation-testing/) → [Fuzz testing](/designing-and-operating-systems/software-testing-and-quality-engineering/fuzz-testing/) → [Model-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/model-based-testing/).
- **SDET and test automation:** [API and contract testing](/designing-and-operating-systems/software-testing-and-quality-engineering/api-and-contract-testing/) → [Test data and environment management](/designing-and-operating-systems/software-testing-and-quality-engineering/test-data-and-environments/) → [Test automation architecture](/designing-and-operating-systems/software-testing-and-quality-engineering/test-automation-architecture/) → [Flaky tests and their mitigation](/designing-and-operating-systems/software-testing-and-quality-engineering/flaky-tests/) → [Continuous testing and quality gates](/designing-and-operating-systems/software-testing-and-quality-engineering/continuous-testing-and-quality-gates/).
- **Exploration and release evidence:** [Exploratory and regression testing](/designing-and-operating-systems/software-testing-and-quality-engineering/exploratory-and-regression-testing/) → [Risk-based testing](/designing-and-operating-systems/software-testing-and-quality-engineering/risk-based-testing/) → [Continuous testing and quality gates](/designing-and-operating-systems/software-testing-and-quality-engineering/continuous-testing-and-quality-gates/).

## Practice approach

Start with a small service and an unfamiliar user journey. Create a risk register, test cases and exploration charter; build a layered suite with real disposable dependencies; generate an invariant check and demonstrate a failing mutation. Document isolated data, execution time, flake detection, quality gates, and remaining risk. Use only owned or authorized test targets and synthetic data.

## Books for deeper study

| Book | Best use | Access |
|---|---|---|
| [Software Engineering at Google](https://abseil.io/resources/swe-book/html/toc.html) | Chapters 11–14: test design, doubles, and larger tests | Free online |
| [Growing Object-Oriented Software, Guided by Tests — Steve Freeman and Nat Pryce](https://www.pearson.com/en-us/subject-catalog/p/growing-object-oriented-software-guided-by-tests/P200000009298) | Test-driven design, seams and feedback | Paid book; publisher preview |
| [Explore It! — Elisabeth Hendrickson](https://pragprog.com/titles/ehxta/explore-it/) | Exploratory charters and investigative testing | Paid book |
| [Agile Testing — Lisa Crispin and Janet Gregory](https://www.informit.com/store/agile-testing-a-practical-guide-for-testers-and-agile-9780321534460) | Collaborative quality and test strategy | Paid book; publisher preview |
| [Trustworthy Online Controlled Experiments — Ron Kohavi, Diane Tang and Ya Xu](https://experimentguide.com/) | A/B testing design, metrics, validity, and interpretation | Paid book; sample material free online |

## Courses and resources across the track

- [ISTQB Foundation syllabus](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) — Select fundamentals, techniques and risk management; certification is not required.
- [Google: Testing overview](https://abseil.io/resources/swe-book/html/ch11.html) — Learn how scope, fidelity and feedback fit together.
- [Hypothesis quickstart](https://hypothesis.readthedocs.io/en/latest/quickstart.html) — Implement generation, shrinking and reproduction.
- [Dave Farley: Testing strategy for DevOps](https://www.youtube.com/watch?v=z-3aSVfoyBY) — Connect testing to delivery outcomes.

## Track readiness

Demonstrate a risk-based portfolio with meaningful assertions, a generated test, reliable API checks, isolated test data, actionable failure artifacts, and a quality gate with justified exceptions. Name residual risks and how to learn about them after release.

## Connected tracks

- [Mobile application engineering](/specialization-paths/mobile-application-engineering/)
- [Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
- [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)
- [Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
- [Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)
- [Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)
