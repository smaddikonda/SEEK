---
title: "Test doubles, mocks, stubs, and fakes"
description: "Substituting dependencies can make tests fast and repeatable, but reduces evidence about real integrations."
sidebar:
  order: 9
---

## What it is

A test double stands in for a dependency. Stubs return controlled answers; fakes implement simplified working behavior; spies record interactions; mocks verify expected interactions. Prefer a real dependency when practical, then choose the smallest substitute needed. Verify behavior rather than incidental calls unless the interaction itself is the contract.

## Why it matters

Substituting dependencies can make tests fast and repeatable, but reduces evidence about real integrations.

## What to know

- [ ] Dummy, stub, spy, mock and fake roles
- [ ] State assertions versus interaction verification
- [ ] Dependency injection, seams and isolation
- [ ] Fake fidelity and contract drift
- [ ] Real dependency integration checks and maintenance cost

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Interfaces, dependency injection and test levels.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google: Test doubles](https://abseil.io/resources/swe-book/html/ch13.html) — Compare fidelity and isolation.
- **Read · article or guide:** [Fowler: Mocks aren't stubs](https://martinfowler.com/articles/mocksArentStubs.html) — Study state versus interaction verification.
- **Read · article or guide:** [Google: Unit testing](https://abseil.io/resources/swe-book/html/ch12.html) — Focus on behavior, clear assertions and maintainability.
- **Read · article or guide:** [Google: Larger testing](https://abseil.io/resources/swe-book/html/ch14.html) — Select the scope and environment discussion.
- **Read · article or guide:** [Fowler: Practical test pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — Compare test scopes and trade-offs.
- **Read · article or guide:** [Testcontainers: Getting started](https://testcontainers.com/getting-started/) — Use disposable real dependencies.
- **Watch · YouTube:** [Merlin Wellington: Test doubles](https://www.youtube.com/watch?v=XcoTYFdq_L0) — Compare fakes, stubs, spies and mocks.
- **Watch · YouTube:** [Gary Clarke: Test doubles, fakes, stubs and mocks](https://www.youtube.com/watch?v=3YZkEOj1XqY) — Compare concrete double types in one language.

## Practice

- Test a service with a stubbed clock, fake repository and a real disposable database.
- Mock one required external call and explain why other call counts are incidental.
- Change the real provider contract and demonstrate how a fake can drift.

## Readiness check

Choose a double or real dependency for three boundaries and state the evidence each choice loses.

## Related topics

- [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/)
- [Testability and object-oriented design](/technical-foundations/object-oriented-design-and-design-patterns/testability-and-object-oriented-design/)
- [API and contract testing](/designing-and-operating-systems/software-testing-and-quality-engineering/api-and-contract-testing/)

[Back to Software testing and quality engineering](/designing-and-operating-systems/software-testing-and-quality-engineering/)
