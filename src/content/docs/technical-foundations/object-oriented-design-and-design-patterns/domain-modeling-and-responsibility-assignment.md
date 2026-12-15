---
title: "Domain modeling and responsibility assignment"
description: "Represent the domain's language, rules and state changes with objects or values, then allocate responsibilities based on information and invariants."
sidebar:
  order: 48
---

## What it is

Represent the domain's language, rules and state changes with objects or values, then allocate responsibilities based on information and invariants.

## Why it matters

A model should support business behavior rather than merely mirror database tables or build needless class hierarchies.

## What to know

- [ ] Ubiquitous language and bounded context
- [ ] Entities and values
- [ ] Aggregates and invariant boundaries
- [ ] Responsibility allocation
- [ ] Domain versus application services

**Example:** A Reservation owns whether its state permits cancellation; a service coordinates repository and external notifications. A separate inventory aggregate may need explicit consistency coordination.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Open book chapter:** [Cosmic Python: Domain Modeling](https://www.cosmicpython.com/book/chapter_01_domain_model.html) — Build entities, value objects, and business behavior from a concrete allocation problem.
- **Focused guide:** [What Is an Aggregate Root? — Baeldung](https://www.baeldung.com/cs/aggregate-root-ddd) — Read the explanation and relevant examples.
- **Focused guide:** [DDD Bounded Contexts and Java Modules — Baeldung](https://www.baeldung.com/JAVA-MODULES-DDD-BOUNDED-CONTEXTS) — Read the explanation and relevant examples.
- **Focused guide:** [Bounded Context](https://www.martinfowler.com/bliki/BoundedContext.html) — Read the explanation and relevant examples.
- **Focused guide:** [Hexagonal Architecture, DDD, and Spring — Baeldung](https://www.baeldung.com/hexagonal-architecture-ddd-spring) — Read the explanation and relevant examples.
- **Article / tutorial:** [Martin Fowler: Value Object](https://martinfowler.com/bliki/ValueObject.html) — Connect value equality, identity, and immutability in domain objects.
- **YouTube video:** [How To Model a Domain Using Domain-Driven Design](https://www.youtube.com/watch?v=C-CID8KPStE) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Modeling a Domain With Domain-Driven Design From Scratch | DDD](https://www.youtube.com/watch?v=fO2T5tRu3DE) — Follow the explanation; try the practice exercise.

## Practice

- Model hotel reservations using a glossary and scenario-driven invariants.
- Assign cancellation, persistence and notification responsibilities; test cross-boundary failure.
- Document a failure case and test it.

## Readiness check

Explain why the model's boundaries reflect business rules rather than just schema.

## Related topics

- [Domain modeling](/technical-foundations/software-construction-and-lld/domain-modeling/)
- [GRASP principles](/technical-foundations/object-oriented-design-and-design-patterns/grasp-principles/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
