---
title: "Inheritance and subtyping"
description: "Implementation inheritance reuses base behavior; subtyping promises a value can be used through another type's contract. These are related but not identical."
sidebar:
  order: 4
---

## What it is

Implementation inheritance reuses base behavior; subtyping promises a value can be used through another type's contract. These are related but not identical.

## Why it matters

A subclass can compile yet break client assumptions; reusable code is not sufficient reason to claim an is-a relationship.

## What to know

- [ ] Subtype versus subclass
- [ ] Override versus overload
- [ ] Inherited invariants
- [ ] Protected members and fragile base classes
- [ ] Substitutability and behavioral compatibility

**Example:** A read-only account is not a subtype of a contract promising successful withdrawals. Java implements allows subtyping without class implementation inheritance.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Basic programming and object-oriented vocabulary.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Inheritance and Composition (Is-a vs Has-a relationship) in Java — Baeldung](https://www.baeldung.com/java-inheritance-composition) — Read the explanation and relevant examples.
- **Focused guide:** [Java Program to Use Method Overriding in Inheritance for Subclasses - GeeksforGeeks](https://www.geeksforgeeks.org/java/java-program-to-use-method-overriding-in-inheritance-for-subclasses/) — Read the explanation and relevant examples.
- **Focused guide:** [Object Oriented Programming — Dev.java](https://dev.java/learn/language/oop/) — Read the explanation and relevant examples.
- **Article / tutorial:** [Game Programming Patterns: Component](https://gameprogrammingpatterns.com/component.html) — Compare composition with inheritance and examine coordination costs.
- **Article / tutorial:** [Dev.java: Inheritance](https://dev.java/learn/inheritance/) — Compare overriding, interface inheritance, and substitutability constraints.
- **Article / tutorial:** [TypeScript Handbook: Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) — Study inheritance, visibility, abstract classes, and structural compatibility.
- **YouTube video:** [Inheritance in Java](https://www.youtube.com/watch?v=XSuybcFfLx4) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Inheritance Part 1:  Super and Sub Classes (Java)](https://www.youtube.com/watch?v=0PPKccntohM) — Follow the explanation; try the practice exercise.

## Practice

- Create an interface and two implementations; run shared contract tests.
- Introduce a subtype that strengthens an input requirement and repair the model.
- Document a failure case and test it.

## Readiness check

Explain when inheritance is safe and when to use an interface with composition.

## Related topics

- [Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/)
- [Liskov Substitution Principle (LSP)](/technical-foundations/object-oriented-design-and-design-patterns/liskov-substitution-principle/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
