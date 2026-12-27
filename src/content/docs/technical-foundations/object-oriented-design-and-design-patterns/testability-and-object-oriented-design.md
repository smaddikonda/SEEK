---
title: "Testability and object-oriented design"
description: "Testability follows from observable behavior, controllable inputs and explicit dependencies; tests need not mirror the class structure."
sidebar:
  order: 52
---

## What it is

Testability follows from observable behavior, controllable inputs and explicit dependencies; tests need not mirror the class structure.

## Why it matters

Stable behavioral tests make refactoring safer. Excessive mocking of implementation details can make change harder.

## What to know

- [ ] Deterministic policy
- [ ] Explicit clock and external dependencies
- [ ] Fakes, stubs and mocks
- [ ] Contract and integration tests
- [ ] Testing state through public behavior

**Example:** Inject a Java Clock into a renewal policy instead of reading system time internally; test threshold dates with a fixed clock and integrate real storage separately.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Humble Object](https://martinfowler.com/bliki/HumbleObject.html) — Read the explanation and relevant examples.
- **Focused guide:** [Test Driven Development](https://www.martinfowler.com/bliki/TestDrivenDevelopment.html) — Read the explanation and relevant examples.
- **Focused guide:** [Self Testing Code](https://www.martinfowler.com/bliki/SelfTestingCode.html) — Read the explanation and relevant examples.
- **Article / tutorial:** [Martin Fowler: Test Double](https://martinfowler.com/bliki/TestDouble.html) — Distinguish dummies, fakes, stubs, spies, and mocks before choosing a test seam.
- **Article / tutorial:** [Martin Fowler: Mocks Aren’t Stubs](https://martinfowler.com/articles/mocksArentStubs.html) — Compare state verification with interaction verification using the order example.
- **Article / tutorial:** [MIT Software Construction: Testing](https://web.mit.edu/6.031/www/sp21/classes/03-testing/) — Use partitions, boundary cases, and test selection; work the small examples.
- **YouTube video:** [Design is Testability](https://www.youtube.com/watch?v=3DDi4qQCbxE) — Follow the explanation; try the practice exercise.
- **YouTube video:** [The Simplest Way to Make Your Architecture Testable and Reproducible (Works Every Time)](https://www.youtube.com/watch?v=uHatwKrYY_c) — Follow the explanation; try the practice exercise.

## Practice

- Refactor time and persistence dependencies; test behavior with a fixed clock and fake store.
- Change internal class structure without changing behavior; measure test churn.
- Document a failure case and test it.

## Readiness check

Explain which test verifies the contract and which integration exercises real dependency behavior.

## Related topics

- [Test automation architecture](/designing-and-operating-systems/software-testing-and-quality-engineering/test-automation-architecture/)
- [Test doubles, mocks, stubs, and fakes](/designing-and-operating-systems/software-testing-and-quality-engineering/test-doubles/)
- [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)
- [Dependency injection and inversion of control](/technical-foundations/object-oriented-design-and-design-patterns/dependency-injection-and-inversion-of-control/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
