---
title: "Encapsulation"
description: "Protecting valid state and limiting the spread of implementation knowledge."
sidebar:
  order: 4
---

## What it is

Encapsulation groups state and behavior behind a boundary that controls how changes occur. It protects an abstraction’s rules while hiding details callers do not need.

Private fields alone do not provide useful encapsulation if callers can mutate internal collections or bypass meaningful operations through generic setters. A well-chosen boundary exposes intent and allows internal representation to evolve without forcing changes throughout the application.

## Why it matters

Protecting valid state and limiting the spread of implementation knowledge.

## What to know

- [ ] Information hiding and intentional operations
- [ ] Visibility versus behavioral protection
- [ ] Defensive copying and mutable exposure
- [ ] Construction and invalid intermediate states
- [ ] Module boundaries and representation independence

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Objects and mutability.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · University reading:** [MIT Software Construction: Abstract Data Types](https://web.mit.edu/6.031/www/sp21/classes/10-abstract-data-types/) — Separate operations from representations and compare mutable and immutable types.
- **University reading:** [MIT Software Construction: Abstraction Functions and Representation Invariants](https://web.mit.edu/6.031/www/sp21/classes/11-abstraction-functions-rep-invariants/) — Work through rep invariants, abstraction functions, and representation exposure.
- **University reading:** [MIT Software Construction: Mutability and Immutability](https://web.mit.edu/6.031/www/sp21/classes/08-immutability/) — Trace aliasing, mutation, and defensive-copy boundaries with snapshot diagrams.
- **Worked catalog entry:** [Refactoring: Encapsulate Collection](https://refactoring.com/catalog/encapsulateCollection.html) — Protect collection mutation through intentional operations.
- **Short tutorial:** [Java Tutorials: A Strategy for Defining Immutable Objects](https://docs.oracle.com/javase/tutorial/essential/concurrency/imstrat.html) — Study final fields, defensive copies, and constructor escape; older syntax, lasting principles.
- **Short original article:** [Martin Fowler: Value Object](https://martinfowler.com/bliki/ValueObject.html) — Connect value equality, identity, and immutability in domain objects.
- **University reading:** [MIT Software Construction: Interfaces, Generics, and Enums](https://web.mit.edu/6.031/www/sp21/classes/12-interfaces-generics-enums/) — Connect subtyping, generic abstractions, and enum-based domain models.
- **YouTube conference talk:** [Richard Feldman: Making Impossible States Impossible](https://www.youtube.com/watch?v=IcgmSRJHu_8) — Replace contradictory flags with explicit alternatives; Elm examples illuminate domain invariants.
- **YouTube conference talk:** [Sandi Metz: Nothing Is Something](https://www.youtube.com/watch?v=OMPfEXIlTVE) — Name hidden concepts and compare delegation, null objects, and inheritance; Ruby examples.

- **Reference:** [Microsoft: Architectural Principles](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles) — Evaluate separation of concerns, encapsulation, and coupling. <a class="resource-details" href="/start-here/resource-catalog/#architecture-ms" aria-label="Resource details for Microsoft: Architectural Principles">Resource details</a>

## Practice

- Replace generic balance setters with deposit and withdrawal operations that enforce rules.
- Return a collection without exposing mutable internals and test caller attempts to change it.
- Change an internal representation while leaving caller behavior unchanged.

## Readiness check

Show that callers cannot bypass the intended rules and explain why each public operation exists.

## Related topics

- [Invariants](/technical-foundations/software-construction-and-lld/invariants/)
- [Mutability](/technical-foundations/programming-language-fluency/mutability/)
- [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/)

- [Encapsulation and information hiding](/technical-foundations/object-oriented-design-and-design-patterns/encapsulation-and-information-hiding/)
- [Tell, don't ask](/technical-foundations/object-oriented-design-and-design-patterns/tell-dont-ask/)
- [Law of Demeter](/technical-foundations/object-oriented-design-and-design-patterns/law-of-demeter/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
