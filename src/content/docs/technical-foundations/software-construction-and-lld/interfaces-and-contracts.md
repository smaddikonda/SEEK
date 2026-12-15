---
title: "Interfaces and contracts"
description: "Making collaboration across modules predictable and supporting safe implementation changes."
sidebar:
  order: 3
---

## What it is

An interface presents operations to a caller. Its contract includes behavior: accepted inputs, outputs, errors, side effects, ordering, and lifecycle obligations. Matching a method signature is not sufficient to preserve that contract.

Contracts allow implementations to change while callers retain dependable expectations. Keep them narrow enough to understand and explicit enough to test. Changes that preserve syntax can still break callers by changing meaning, defaults, or failure behavior.

## Why it matters

Making collaboration across modules predictable and supporting safe implementation changes.

## What to know

- [ ] Preconditions, postconditions, and side effects
- [ ] Behavioral substitutability
- [ ] Failure, nullability, ordering, and lifetime promises
- [ ] Consumer expectations and compatibility
- [ ] Contract tests and documentation

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Functions and domain concepts.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · University reading:** [MIT Software Construction: Specifications](https://web.mit.edu/6.031/www/sp21/classes/06-specifications/) — Read preconditions, postconditions, exceptions, and specification strength.
- **University reading:** [MIT Software Construction: Interfaces, Generics, and Enums](https://web.mit.edu/6.031/www/sp21/classes/12-interfaces-generics-enums/) — Connect subtyping, generic abstractions, and enum-based domain models.
- **University reading:** [MIT Software Construction: Abstraction Functions and Representation Invariants](https://web.mit.edu/6.031/www/sp21/classes/11-abstraction-functions-rep-invariants/) — Work through rep invariants, abstraction functions, and representation exposure.
- **Guide:** [TypeScript Handbook: Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html) — Study structural assignability and the documented unsoundness boundaries.
- **Focused design guide:** [Google AIP-121: Resource-Oriented Design](https://google.aip.dev/121) — Choose resources and operations from user tasks rather than storage tables.
- **Short original article:** [Martin Fowler: Test Double](https://martinfowler.com/bliki/TestDouble.html) — Distinguish dummies, fakes, stubs, spies, and mocks before choosing a test seam.
- **YouTube conference talk:** [Joshua Bloch: A Brief, Opinionated History of the API](https://www.youtube.com/watch?v=LzMp6uQbmns) — Compare API examples and their user-facing contracts; historical context complements the practical guides.
- **YouTube conference talk:** [Richard Feldman: Making Impossible States Impossible](https://www.youtube.com/watch?v=IcgmSRJHu_8) — Replace contradictory flags with explicit alternatives; Elm examples illuminate domain invariants.

- **Reference:** [Google AIP-180: Backwards Compatibility](https://google.aip.dev/180) — Examine behavioral as well as structural compatibility. <a class="resource-details" href="/start-here/resource-catalog/#contracts-aip" aria-label="Resource details for Google AIP-180: Backwards Compatibility">Resource details</a>

## Practice

- Specify a cache interface including misses, expiry, and invalid inputs.
- Replace one implementation and run the same behavioral tests against both.
- Review an apparently additive API change for semantic compatibility risks.

## Readiness check

Identify which behavior callers rely on and demonstrate that an alternative implementation preserves it.

## Related topics

- [API design](/technical-foundations/software-construction-and-lld/api-design/)
- [Invariants](/technical-foundations/software-construction-and-lld/invariants/)
- [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)

- [Interfaces and behavioral contracts](/technical-foundations/object-oriented-design-and-design-patterns/interfaces-and-contracts/)
- [Liskov Substitution Principle (LSP)](/technical-foundations/object-oriented-design-and-design-patterns/liskov-substitution-principle/)
- [Interface Segregation Principle (ISP)](/technical-foundations/object-oriented-design-and-design-patterns/interface-segregation-principle/)
- [Design by contract](/technical-foundations/object-oriented-design-and-design-patterns/design-by-contract/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
