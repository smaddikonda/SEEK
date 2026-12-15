---
title: "Separation of concerns"
description: "Organize software so decisions about one concern do not unnecessarily interfere with another concern."
sidebar:
  order: 17
---

## What it is

Organize software so decisions about one concern do not unnecessarily interfere with another concern.

## Why it matters

Separating domain behavior, UI, persistence and delivery can limit change propagation. Cross-cutting concerns still need explicit integration boundaries.

## What to know

- [ ] Concern versus layer
- [ ] Domain and presentation separation
- [ ] Cross-cutting logging and authorization
- [ ] Dependency direction
- [ ] Costs of extra boundaries

**Example:** Put input translation at an API boundary, business eligibility in a policy, and storage in an adapter. A logging wrapper observes calls without owning domain rules.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Article:** [Presentation Domain Separation](https://martinfowler.com/bliki/PresentationDomainSeparation.html) — Study separation of presentation, domain and data responsibilities.
- **Article:** [Separated Presentation](https://martinfowler.com/eaaDev/SeparatedPresentation.html) — Study separation of presentation, domain and data responsibilities.
- **Article:** [Presentation Domain Data Layering](https://martinfowler.com/bliki/PresentationDomainDataLayering.html) — Study separation of presentation, domain and data responsibilities.
- **Focused guide:** [Systems Design: Interface Segregation Principle — Baeldung](https://www.baeldung.com/cs/systems-design-interface-segregation-principle) — Read the explanation and relevant examples.
- **Article / tutorial:** [Cosmic Python: Coupling and Abstractions](https://www.cosmicpython.com/book/chapter_03_abstractions.html) — Choose abstraction boundaries by the behavior you want to test.
- **Article / tutorial:** [Martin Fowler: Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) — Separate models when the same term carries different meanings.
- **YouTube video:** [The Separation of Concerns Principle - Software Architecture](https://www.youtube.com/watch?v=ZfdeN_62TsM) — Identify the concern boundaries and their purpose.
- **YouTube video:** [Separation of concerns - Clean code and programming principles for beginners series](https://www.youtube.com/watch?v=ljW0clZJvAk) — Follow a focused separation example.

## Practice

- Separate validation of request shape from domain eligibility rules.
- Add a second presentation channel while reusing policy and test both boundaries.
- Document a failure case and test it.

## Readiness check

Show that the boundaries reflect real changes rather than arbitrary layers.

## Related topics

- [Cohesion and coupling](/technical-foundations/software-construction-and-lld/cohesion-and-coupling/)
- [Single Responsibility Principle (SRP)](/technical-foundations/object-oriented-design-and-design-patterns/single-responsibility-principle/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
