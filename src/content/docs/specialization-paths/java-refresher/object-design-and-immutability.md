---
title: "Java object design and immutability"
description: "Tightly coupled classes and shared mutable values make small changes unexpectedly risky."
sidebar:
  order: 6
---

## What it is

Object design separates stable contracts from implementation and state ownership. Interfaces, composition, immutable values, and injected dependencies make behavior easier to test and change without exposing mutable internals.

## Why it matters

Tightly coupled classes and shared mutable values make small changes unexpectedly risky.

## What to know

- [ ] Interfaces, composition, inheritance, and visibility
- [ ] Constructor invariants and defensive copies
- [ ] Records as shallow immutable carriers
- [ ] Dependency injection and deterministic collaborators

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Worked guide:** [Dev.java: Records](https://dev.java/learn/language/oop/records/) — Read generated methods and shallow immutability.
- **Worked guide:** [Dev.java: Interfaces](https://dev.java/learn/language/oop/interfaces/) — Use explicit behavior contracts and implementations.
- **Worked guide:** [Dev.java: Classes and objects](https://dev.java/learn/language/oop/classes-objects/) — Read constructors, fields, methods, and object identity.
- **Worked guide:** [Dev.java: Inheritance](https://dev.java/learn/language/oop/inheritance/) — Select overriding and composition tradeoffs.
- **Worked guide:** [Dev.java: Collection factory methods](https://dev.java/learn/api/collections-and-streams/collections-framework/factory-methods/) — Compare unmodifiable factories and mutable copies.
- **Selected API examples:** [Java API: Object equality and hashing](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html) — Read equals/hashCode contracts and their relationship.
- **YouTube video:** [Coding with John: Records](https://www.youtube.com/watch?v=gJ9DYC-jswo) — Read value-like data design and generated methods.
- **YouTube video:** [Coding with John: Generics](https://www.youtube.com/watch?v=K1iu1kXkVoA) — Follow reusable types and generic methods.

## Practice

- Design a cache behind a small interface.
- Prevent a caller from mutating internal collection state.
- Replace a time/network dependency with a testable collaborator.

## Readiness check

Demonstrate enforced invariants, controlled ownership, and a testable object boundary without unnecessary inheritance.

## Related topics

- [Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)

- [Java generics and exceptions](/specialization-paths/java-refresher/generics-and-exceptions/)
- [Records, patterns, and modern Java](/specialization-paths/java-refresher/records-patterns-and-modern-java/)
- [Java testing and tooling](/specialization-paths/java-refresher/testing-and-tooling/)

[Back to Java refresher](/specialization-paths/java-refresher/)
