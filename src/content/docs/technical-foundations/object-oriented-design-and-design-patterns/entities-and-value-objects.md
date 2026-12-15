---
title: "Entities and value objects"
description: "Entities retain domain identity across change; value objects are identified by their meaningful values and normally modeled as immutable."
sidebar:
  order: 49
---

## What it is

Entities retain domain identity across change; value objects are identified by their meaningful values and normally modeled as immutable.

## Why it matters

Using value objects brings validation and units into the type system; treating every object as an entity creates avoidable identity and persistence complexity.

## What to know

- [ ] Identity across lifecycle
- [ ] Value-based equality and hashing
- [ ] Immutable value objects and validation
- [ ] Entity versus ORM entity
- [ ] Context-dependent classification

**Example:** A Java Money record can validate amount and currency and compare by canonical value; an Order has a stable ID despite changes to status. Currency and numeric precision are domain decisions.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Value Object](https://www.martinfowler.com/bliki/ValueObject.html) — Read the explanation and relevant examples.
- **Focused guide:** [What Is an Aggregate Root? — Baeldung](https://www.baeldung.com/cs/aggregate-root-ddd) — Read the explanation and relevant examples.
- **Focused guide:** [Value Object](https://martinfowler.com/eaaCatalog/valueObject.html) — Read the explanation and relevant examples.
- **Focused guide:** [Differences Between Entities and DTOs — Baeldung](https://www.baeldung.com/JAVA-ENTITY-VS-DTO) — Read the explanation and relevant examples.
- **Article / tutorial:** [Cosmic Python: Domain Modeling](https://www.cosmicpython.com/book/chapter_01_domain_model.html) — Build entities, value objects, and business behavior from a concrete allocation problem.
- **Article / tutorial:** [Martin Fowler: Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) — Separate models when the same term carries different meanings.
- **YouTube video:** [How To Model a Domain Using Domain-Driven Design](https://www.youtube.com/watch?v=C-CID8KPStE) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Expressing a Domain Model in DDD | Entities, Value Objects & Services Explained](https://www.youtube.com/watch?v=Z1z7RFjo7OA) — Follow the explanation; try the practice exercise.

## Practice

- Implement a Money value object with explicit currency and arithmetic rules.
- Model a changing Order entity and compare equality before and after state changes.
- Document a failure case and test it.

## Readiness check

Explain why two equal money values may be interchangeable but two orders with identical fields may not.

## Related topics

- [Domain modeling](/technical-foundations/software-construction-and-lld/domain-modeling/)
- [Classes, objects and object identity](/technical-foundations/object-oriented-design-and-design-patterns/classes-objects-and-object-identity/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
