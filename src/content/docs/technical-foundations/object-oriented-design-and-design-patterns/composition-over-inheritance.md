---
title: "Composition over inheritance"
description: "Build behavior by combining objects instead of extending a base implementation solely to reuse code."
sidebar:
  order: 8
---

## What it is

Build behavior by combining objects instead of extending a base implementation solely to reuse code.

## Why it matters

Composition supports independently changing policies, avoids subclass combinatorics, and keeps inherited assumptions out of clients; it introduces forwarding and object assembly.

## What to know

- [ ] Has-a versus is-a
- [ ] Independent variation axes
- [ ] Composition versus UML ownership
- [ ] Substitutability constraints
- [ ] When a stable base algorithm justifies inheritance

**Example:** A Checkout has a Pricing policy instead of PremiumCheckout, DiscountCheckout and every combination of payment variant.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Basic programming and object-oriented vocabulary.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Inheritance and Composition (Is-a vs Has-a relationship) in Java — Baeldung](https://www.baeldung.com/java-inheritance-composition) — Read the explanation and relevant examples.
- **Focused guide:** [Composition, Aggregation, and Association in Java — Baeldung](https://www.baeldung.com/java-composition-aggregation-association-) — Read the explanation and relevant examples.
- **Focused guide:** [Reading 14: Inheritance & Composition](https://web.mit.edu/6.005/www/fa14/classes/14-inheritance/) — Read the explanation and relevant examples.
- **Focused guide:** [7 OOP Design Principles Java Programmers Should Learn in 2023 - GeeksforGeeks](https://www.geeksforgeeks.org/advance-java/oop-design-principles-java-programmers/) — Read the explanation and relevant examples.
- **Article / tutorial:** [Game Programming Patterns: Component](https://gameprogrammingpatterns.com/component.html) — Compare composition with inheritance and examine coordination costs.
- **Article / tutorial:** [Dev.java: Inheritance](https://dev.java/learn/inheritance/) — Compare overriding, interface inheritance, and substitutability constraints.
- **YouTube video:** [OOP in Java: Composition over Inheritance, End the Subclass Explosion](https://www.youtube.com/watch?v=_TTYHrl4F_E) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Inheritance vs Composition in Java - When to use Which?](https://www.youtube.com/watch?v=ZbsQAldQ7Qk) — Follow the explanation; try the practice exercise.

## Practice

- Replace a pair of varying subclass dimensions with collaborating policies.
- Compare an inheritance design for a genuine stable is-a relationship and explain its advantage.
- Document a failure case and test it.

## Readiness check

Describe coupling and testability before and after the change, without treating inheritance as forbidden.

## Related topics

- [Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/)
- [Favor delegation over inheritance](/technical-foundations/object-oriented-design-and-design-patterns/favor-delegation-over-inheritance/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
