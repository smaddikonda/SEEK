---
title: "Association, aggregation and composition"
description: "Association describes a relationship; aggregation denotes a whole-part relationship without strong exclusive ownership; composite aggregation implies stronger ownership and lifecycle responsibility in UML."
sidebar:
  order: 7
---

## What it is

Association describes a relationship; aggregation denotes a whole-part relationship without strong exclusive ownership; composite aggregation implies stronger ownership and lifecycle responsibility in UML.

## Why it matters

Relationships clarify whether a part can exist independently, be shared or be destroyed with its owner. UML notation alone does not implement ownership.

## What to know

- [ ] Association and multiplicity
- [ ] Shared aggregation and its weak semantics
- [ ] Composite ownership and lifecycle
- [ ] Navigability versus dependency
- [ ] Cycles and language references

**Example:** A team references employees; a document owns its sections. In Java, both can be fields, so ownership must be expressed through API and lifecycle rules.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Basic programming and object-oriented vocabulary.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Aggregation And Composition](https://www.martinfowler.com/bliki/AggregationAndComposition.html) — Read the explanation and relevant examples.
- **Focused guide:** [Composition, Aggregation, and Association in Java — Baeldung](https://www.baeldung.com/java-composition-aggregation-association-) — Read the explanation and relevant examples.
- **Focused guide:** [Dependency And Association](https://www.martinfowler.com/bliki/DependencyAndAssociation.html) — Read the explanation and relevant examples.
- **Focused guide:** [Association, Composition and Aggregation in Java - GeeksforGeeks](https://www.geeksforgeeks.org/java/association-composition-aggregation-java/) — Read the explanation and relevant examples.
- **Article / tutorial:** [Cosmic Python: Domain Modeling](https://www.cosmicpython.com/book/chapter_01_domain_model.html) — Build entities, value objects, and business behavior from a concrete allocation problem.
- **Article / tutorial:** [Martin Fowler: Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) — Separate models when the same term carries different meanings.
- **YouTube video:** [UML Tutorial:  Association, Aggregation, Composition, Dependency, Generalization, and Realization](https://www.youtube.com/watch?v=6cQs1JkUrY0) — Follow the explanation; try the practice exercise.
- **YouTube video:** [UML Class Diagrams (13/23): Association, Aggregation, and Composition, Practical Examples (2/2)](https://www.youtube.com/watch?v=-fcVXpQ77-g) — Follow the explanation; try the practice exercise.

## Practice

- Draw relationships for a library, book copies and borrowers with multiplicities.
- Implement document-owned sections; decide if a section can move or be shared.
- Document a failure case and test it.

## Readiness check

Defend ownership and deletion behavior independently of diagram notation.

## Related topics

- [Domain modeling](/technical-foundations/software-construction-and-lld/domain-modeling/)
- [Composition over inheritance](/technical-foundations/object-oriented-design-and-design-patterns/composition-over-inheritance/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
