---
title: "Object-oriented vs functional design"
description: "Object-oriented designs often organize behavior around collaborating objects; functional approaches emphasize value transformations, pure functions and controlled effects. They can coexist."
sidebar:
  order: 53
---

## What it is

Object-oriented designs often organize behavior around collaborating objects; functional approaches emphasize value transformations, pure functions and controlled effects. They can coexist.

## Why it matters

Choose a representation that makes state, changes and dependencies clear. Neither paradigm guarantees immutability, testability or reuse automatically.

## What to know

- [ ] Encapsulated mutable state versus immutable values
- [ ] Pure functions and effects
- [ ] Subtype polymorphism versus algebraic data types
- [ ] Higher-order functions
- [ ] Functional core and imperative shell

**Example:** A checkout can use an immutable Cart and pure discount function while an object coordinates inventory and payment I/O. Java supports both styles.

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Object-Oriented vs Functional Programming — Baeldung](https://www.baeldung.com/cs/oop-vs-functional) — Read the explanation and relevant examples.
- **Focused guide:** [Data Oriented Programming in Java — Baeldung](https://www.baeldung.com/java-dop-oop-principles-differences) — Read the explanation and relevant examples.
- **Focused guide:** [Class vs. Object in OOP — Baeldung](https://www.baeldung.com/cs/class-object-differences) — Read the explanation and relevant examples.
- **Focused guide:** [Object-Orientation in the Real World — Baeldung](https://www.baeldung.com/cs/oop-modeling-real-world) — Read the explanation and relevant examples.
- **Article / tutorial:** [Game Programming Patterns: Component](https://gameprogrammingpatterns.com/component.html) — Compare composition with inheritance and examine coordination costs.
- **Article / tutorial:** [Dev.java: Inheritance](https://dev.java/learn/inheritance/) — Compare overriding, interface inheritance, and substitutability constraints.
- **YouTube video:** [Object-Oriented vs. Functional Programming With C# and F#](https://www.youtube.com/watch?v=vOcTPUiBQgc) — Follow the explanation; try the practice exercise.
- **YouTube video:** ["O.O.P. Looks Like Functional Programming When Done Right!" | Michael Feathers On OOP vs FP](https://www.youtube.com/watch?v=j71n33A0CkI) — Follow the explanation; try the practice exercise.

## Practice

- Implement the same pricing rule as a strategy object and a function; test both.
- Model order transitions with immutable results and an effectful orchestration boundary.
- Document a failure case and test it.

## Readiness check

Defend a pragmatic combination based on variation, state and effects.

## Related topics

- [Design patterns and their tradeoffs](/technical-foundations/software-construction-and-lld/design-patterns-and-their-tradeoffs/)
- [Modern alternatives to GoF patterns](/technical-foundations/object-oriented-design-and-design-patterns/modern-alternatives-to-gof-patterns/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
