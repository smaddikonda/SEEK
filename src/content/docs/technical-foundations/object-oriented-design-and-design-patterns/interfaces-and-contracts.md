---
title: "Interfaces and behavioral contracts"
description: "An interface defines accessible operations; its behavioral contract describes what callers can rely on, including result, failure and mutation semantics."
sidebar:
  order: 6
---

## What it is

An interface defines accessible operations; its behavioral contract describes what callers can rely on, including result, failure and mutation semantics.

## Why it matters

Matching signatures do not guarantee interchangeable implementations. Precise promises enable independent development and testing.

## What to know

- [ ] Nominal versus structural typing
- [ ] Preconditions and postconditions
- [ ] Behavior and error contracts
- [ ] Default methods and compatibility
- [ ] Contract tests for implementations

**Example:** A Java Repository.find contract returning Optional.empty for absence is violated by an implementation that unexpectedly throws for missing data.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Basic programming and object-oriented vocabulary.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Testing Interface Contract in Java — Baeldung](https://www.baeldung.com/java-junit-verify-interface-contract) — Read the explanation and relevant examples.
- **Focused guide:** [Interfaces — Dev.java](https://dev.java/learn/language/oop/interfaces/defining-interfaces/) — Read the explanation and relevant examples.
- **Focused guide:** [Java Interfaces — Baeldung](https://www.baeldung.com/java-Interfaces) — Read the explanation and relevant examples.
- **Article / tutorial:** [MIT Software Construction: Specifications](https://web.mit.edu/6.031/www/sp21/classes/06-specifications/) — Read preconditions, postconditions, exceptions, and specification strength.
- **Article / tutorial:** [MIT Software Construction: Interfaces, Generics, and Enums](https://web.mit.edu/6.031/www/sp21/classes/12-interfaces-generics-enums/) — Connect subtyping, generic abstractions, and enum-based domain models.
- **Article / tutorial:** [MIT Software Construction: Abstraction Functions and Representation Invariants](https://web.mit.edu/6.031/www/sp21/classes/11-abstraction-functions-rep-invariants/) — Work through rep invariants, abstraction functions, and representation exposure.
- **YouTube video:** [Unlock Java Interfaces: Learn Abstract Types & Contracts (Visually!)](https://www.youtube.com/watch?v=zqfs4fcme3Q) — Follow the explanation; try the practice exercise.
- **YouTube video:** [INTERFACES 📜 (implements) in Java ☕ You'll understand it here ✅](https://www.youtube.com/watch?v=aKf8ivfyxnI) — Follow the explanation; try the practice exercise.

## Practice

- Write a repository contract and run the same tests against in-memory and database implementations.
- Add a default operation; inspect compatibility and semantic surprises.
- Document a failure case and test it.

## Readiness check

Explain how the contract extends beyond the interface's type signature.

## Related topics

- [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/)
- [Interface Segregation Principle (ISP)](/technical-foundations/object-oriented-design-and-design-patterns/interface-segregation-principle/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
