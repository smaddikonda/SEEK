---
title: "Testing strategy"
description: "Investing testing effort where it provides meaningful confidence about behavior."
sidebar:
  order: 18
---

## What it is

A testing strategy chooses which risks to check, at which boundaries, and with what feedback speed and confidence. Unit, integration, contract, end-to-end, exploratory, and performance tests reveal different failures.

Choose a useful mix rather than treating a pyramid or coverage percentage as a universal target. Fast isolated tests may miss integration errors; broad tests can be slow or fragile. The strategy should explain what is verified, what is deliberately excluded, and how changes or incidents alter those choices.

## Why it matters

Investing testing effort where it provides meaningful confidence about behavior.

## What to know

- [ ] Risk-based test selection and behavior boundaries
- [ ] Unit, integration, contract, and end-to-end roles
- [ ] Test doubles, realistic dependencies, and blind spots
- [ ] Determinism, time, failure injection, and flaky tests
- [ ] Coverage limits and regression priorities

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Testing tools and interfaces.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Short original article:** [Martin Fowler: Test Double](https://martinfowler.com/bliki/TestDouble.html) — Distinguish dummies, fakes, stubs, spies, and mocks before choosing a test seam.
- **Original article:** [Martin Fowler: Mocks Aren’t Stubs](https://martinfowler.com/articles/mocksArentStubs.html) — Compare state verification with interaction verification using the order example.
- **University reading:** [MIT Software Construction: Testing](https://web.mit.edu/6.031/www/sp21/classes/03-testing/) — Use partitions, boundary cases, and test selection; work the small examples.
- **Hands-on guide:** [pytest: How to Use Fixtures](https://docs.pytest.org/en/stable/how-to/fixtures.html) — Study setup, teardown, scope, and safe fixture composition.
- **Hands-on tutorial:** [Hypothesis: Quick Start Guide](https://hypothesis.readthedocs.io/en/latest/quickstart.html) — Generate boundary cases and express invariants; Python required.
- **YouTube conference talk:** [Ian Cooper: TDD Revisited](https://www.youtube.com/watch?v=vOO3hulIcsY) — Focus on developer tests and test principles; compare behavior tests with tests coupled to classes.
- **YouTube interview:** [Thoughtworks: Refactoring — A Conversation with Martin Fowler](https://www.youtube.com/watch?v=gcSh-yXaXVs) — Hear the author explain small behavior-preserving changes and language-independent refactoring.

- **Reference:** [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — Choose testing boundaries and balance feedback with confidence. <a class="resource-details" href="/start-here/resource-catalog/#test-pyramid" aria-label="Resource details for The Practical Test Pyramid">Resource details</a>

## Practice

- Design a test mix for a checkout workflow with payment and storage dependencies.
- Replace a flaky sleep-based check with controlled synchronization or time.
- Use an escaped defect to identify a missing boundary check rather than only adding another broad test.

## Readiness check

Map major risks to tests and describe what the suite cannot establish.

## Related topics

- [Verification and validation](/designing-and-operating-systems/software-testing-and-quality-engineering/verification-and-validation/)
- [Test case design techniques](/designing-and-operating-systems/software-testing-and-quality-engineering/test-case-design/)
- [Testing tools](/technical-foundations/programming-language-fluency/testing-tools/)
- [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/)
- [Error models](/technical-foundations/software-construction-and-lld/error-models/)

- [Testability and object-oriented design](/technical-foundations/object-oriented-design-and-design-patterns/testability-and-object-oriented-design/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
