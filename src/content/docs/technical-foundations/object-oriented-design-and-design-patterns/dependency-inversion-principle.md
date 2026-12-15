---
title: "Dependency Inversion Principle (DIP)"
description: "High-level policy and low-level implementation should rely on suitable abstractions rather than policy depending directly on infrastructure details."
sidebar:
  order: 15
---

## What it is

High-level policy and low-level implementation should rely on suitable abstractions rather than policy depending directly on infrastructure details.

## Why it matters

A stable policy can be tested and changed separately from database or network adapters. Dependency direction matters more than the number of interfaces.

## What to know

- [ ] Policy versus detail
- [ ] Abstraction ownership near the consumer
- [ ] Source-code dependency direction
- [ ] DIP versus dependency injection
- [ ] Avoid leaking vendor data types

**Example:** A Java Checkout depends on its PaymentPort; a StripeAdapter implements it. The composition root supplies the adapter, keeping vendor imports outside policy.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [The Dependency Inversion Principle in Java — Baeldung](https://www.baeldung.com/java-dependency-inversion-principle) — Read the explanation and relevant examples.
- **Focused guide:** [System Design: Dependency Inversion Principle — Baeldung](https://www.baeldung.com/cs/dip) — Read the explanation and relevant examples.
- **Focused guide:** [Inversion of Control Containers and the Dependency Injection pattern](https://www.martinfowler.com/articles/injection.html) — Read the explanation and relevant examples.
- **Focused guide:** [Dependency Injection vs. Service Locator — Baeldung](https://www.baeldung.com/cs/dependency-injection-vs-service-locator) — Read the explanation and relevant examples.
- **Focused guide:** [Coupling in Java — Baeldung](https://www.baeldung.com/java-coupling-classes-tight-loose) — Read the explanation and relevant examples.
- **Focused guide:** [A Solid Guide to SOLID Principles — Baeldung](https://www.baeldung.com/solid-principles) — Read the Dependency Inversion Principle section.
- **YouTube video:** [Dependency Inversion Principle (DIP) Explained: SOLID - The Complete Developer's Guide](https://www.youtube.com/watch?v=FhSgf3n6TG4) — Follow the principle with a concrete redesign.
- **YouTube video:** [SOLID principles — Geekific](https://www.youtube.com/watch?v=m2mGFCxT-T8) — Watch from 08:03 for the relevant principle.

## Practice

- Extract a payment port from a service tied to a vendor SDK; inject a fake in tests.
- Replace the SDK and count high-level policy changes; inspect leaked vendor exceptions.
- Document a failure case and test it.

## Readiness check

Draw compile-time dependency arrows and distinguish DIP from a DI container.

## Related topics

- [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/)
- [Dependency injection and inversion of control](/technical-foundations/object-oriented-design-and-design-patterns/dependency-injection-and-inversion-of-control/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
