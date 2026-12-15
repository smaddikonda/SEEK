---
title: "Composition and inheritance"
description: "Avoiding brittle hierarchies and making behavior changes easier to reason about."
sidebar:
  order: 5
---

## What it is

Composition builds behavior by connecting collaborators. Inheritance defines a relationship in which a subtype inherits behavior or structure and may override it. Both can reduce duplication, but they create different dependencies.

Choose inheritance when the subtype can satisfy the base abstraction’s behavioral expectations. Shared code alone is insufficient justification. Composition can make behavior easier to replace, at the cost of wiring and delegation. Prefer the simpler relationship that supports the actual variation.

## Why it matters

Avoiding brittle hierarchies and making behavior changes easier to reason about.

## What to know

- [ ] Has-a versus is-a relationships
- [ ] Delegation and collaborator boundaries
- [ ] Behavioral substitutability and overrides
- [ ] Base-class coupling and fragile assumptions
- [ ] Runtime variation versus fixed type hierarchies

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Objects and interfaces.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Open book chapter:** [Game Programming Patterns: Component](https://gameprogrammingpatterns.com/component.html) — Compare composition with inheritance and examine coordination costs.
- **Tutorial:** [Dev.java: Inheritance](https://dev.java/learn/inheritance/) — Compare overriding, interface inheritance, and substitutability constraints.
- **Tutorial:** [TypeScript Handbook: Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) — Study inheritance, visibility, abstract classes, and structural compatibility.
- **Open book chapter:** [Game Programming Patterns: Subclass Sandbox](https://gameprogrammingpatterns.com/subclass-sandbox.html) — Inspect the benefits and coupling costs of a deliberately limited inheritance interface.
- **Worked catalog entry:** [Refactoring: Replace Conditional with Polymorphism](https://refactoring.com/catalog/replaceConditionalWithPolymorphism.html) — Compare branching with behavior delegation; evaluate whether the extra types help.
- **University reading:** [MIT Software Construction: Interfaces, Generics, and Enums](https://web.mit.edu/6.031/www/sp21/classes/12-interfaces-generics-enums/) — Connect subtyping, generic abstractions, and enum-based domain models.
- **YouTube conference talk:** [Mark Seemann: From Dependency Injection to Dependency Rejection](https://www.youtube.com/watch?v=cxs7oLGrxQ4) — Follow the reservation example and functional core; intermediate C#/F# examples.
- **YouTube conference talk:** [Sandi Metz: Nothing Is Something](https://www.youtube.com/watch?v=OMPfEXIlTVE) — Name hidden concepts and compare delegation, null objects, and inheritance; Ruby examples.

- **Reference:** [Python Tutorial: Classes](https://docs.python.org/3/tutorial/classes.html) — Trace shared objects and method behavior. <a class="resource-details" href="/start-here/resource-catalog/#python-aliasing" aria-label="Resource details for Python Tutorial: Classes">Resource details</a>
- **Further reading:** [Dev.java: Object Oriented Programming](https://dev.java/learn/language/oop/) — Compare class responsibilities, interfaces, and inheritance. <a class="resource-details" href="/start-here/resource-catalog/#oop-java" aria-label="Resource details for Dev.java: Object Oriented Programming">Resource details</a>

## Practice

- Model discount behavior first with subclasses, then collaborators; compare change impact.
- Find a subtype that violates a base contract and redesign the relationship.
- Add one new behavior without duplicating orchestration or exposing internals.

## Readiness check

Defend the relationship using substitutability and expected changes rather than a blanket preference.

## Related topics

- [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/)
- [Extensibility](/technical-foundations/software-construction-and-lld/extensibility/)
- [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/)

- [Composition over inheritance](/technical-foundations/object-oriented-design-and-design-patterns/composition-over-inheritance/)
- [Inheritance and subtyping](/technical-foundations/object-oriented-design-and-design-patterns/inheritance-and-subtyping/)
- [Favor delegation over inheritance](/technical-foundations/object-oriented-design-and-design-patterns/favor-delegation-over-inheritance/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
