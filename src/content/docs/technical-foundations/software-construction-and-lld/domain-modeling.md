---
title: "Domain modeling"
description: "Keeping business rules coherent and making discussions with domain experts more precise."
sidebar:
  order: 2
---

## What it is

Domain modeling expresses the concepts, relationships, rules, and language of a problem area. It makes business behavior explicit instead of allowing persistence tables or framework objects to define every abstraction.

Entities have identity across changes; value objects are distinguished by their values. Model boundaries should protect meaningful rules and reflect the context in which terms are used. A useful model is only as elaborate as the behavior it helps explain or enforce.

## Why it matters

Keeping business rules coherent and making discussions with domain experts more precise.

## What to know

- [ ] Shared vocabulary and context boundaries
- [ ] Entities, identity, and value objects
- [ ] Relationships, lifecycle, and business rules
- [ ] Consistency boundaries and aggregate responsibilities
- [ ] Domain behavior versus transport and persistence representations

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Requirements decomposition.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Open book chapter:** [Cosmic Python: Domain Modeling](https://www.cosmicpython.com/book/chapter_01_domain_model.html) — Build entities, value objects, and business behavior from a concrete allocation problem.
- **Short original article:** [Martin Fowler: Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) — Separate models when the same term carries different meanings.
- **Short original article:** [Martin Fowler: Value Object](https://martinfowler.com/bliki/ValueObject.html) — Connect value equality, identity, and immutability in domain objects.
- **Short original article:** [Martin Fowler: DDD Aggregate](https://martinfowler.com/bliki/DDD_Aggregate.html) — Choose an aggregate boundary around invariants and controlled access.
- **Original article:** [Martin Fowler: Anemic Domain Model](https://martinfowler.com/bliki/AnemicDomainModel.html) — Examine where business behavior belongs and compare domain models with procedural alternatives.
- **Open book chapter:** [Cosmic Python: Aggregates and Consistency Boundaries](https://www.cosmicpython.com/book/chapter_07_aggregate.html) — Derive consistency boundaries from invariants, concurrency, and performance requirements.
- **Open book chapter:** [Rust Book: Defining an Enum](https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html) — Represent alternatives and optional values while avoiding contradictory fields.
- **YouTube conference talk:** [Richard Feldman: Making Impossible States Impossible](https://www.youtube.com/watch?v=IcgmSRJHu_8) — Replace contradictory flags with explicit alternatives; Elm examples illuminate domain invariants.
- **YouTube conference talk:** [Sandi Metz: Nothing Is Something](https://www.youtube.com/watch?v=OMPfEXIlTVE) — Name hidden concepts and compare delegation, null objects, and inheritance; Ruby examples.

- **Reference:** [Martin Fowler: Domain Model](https://martinfowler.com/eaaCatalog/domainModel.html) — Connect business behavior with domain concepts. <a class="resource-details" href="/start-here/resource-catalog/#domain-fowler" aria-label="Resource details for Martin Fowler: Domain Model">Resource details</a>

## Practice

- Model an order using identity, money, line items, and allowed lifecycle changes.
- Identify a term that means different things to two teams and define separate contexts.
- Move one business rule out of a controller or database-shaped object and justify its new home.

## Readiness check

Explain the model through business scenarios and show where its rules are enforced.

## Related topics

- [Invariants](/technical-foundations/software-construction-and-lld/invariants/)
- [Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/)
- [State machines](/technical-foundations/software-construction-and-lld/state-machines/)

- [Domain modeling and responsibility assignment](/technical-foundations/object-oriented-design-and-design-patterns/domain-modeling-and-responsibility-assignment/)
- [Entities and value objects](/technical-foundations/object-oriented-design-and-design-patterns/entities-and-value-objects/)
- [GRASP principles](/technical-foundations/object-oriented-design-and-design-patterns/grasp-principles/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
