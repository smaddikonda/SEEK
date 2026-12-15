---
title: "Classes, objects and object identity"
description: "A class defines representation and behavior; an object is an instance with state and, in many languages, identity distinct from equal value."
sidebar:
  order: 1
---

## What it is

A class defines representation and behavior; an object is an instance with state and, in many languages, identity distinct from equal value.

## Why it matters

Identity determines whether references designate the same mutable entity. Confusing identity and equivalence breaks caches, sets and domain models.

## What to know

- [ ] Class versus instance
- [ ] Constructor and valid initial state
- [ ] Reference aliasing and object identity
- [ ] Value equality and hashing
- [ ] Static versus instance members

**Example:** Two distinct Java Order instances may carry the same order ID; two references may also name exactly one instance. Compare reference equality with domain equality rather than inferring either from the class.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Basic programming and object-oriented vocabulary.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Java Classes and Objects — Baeldung](https://www.baeldung.com/java-classes-objects) — Read the explanation and relevant examples.
- **Focused guide:** [Comparing Objects in Java — Baeldung](https://www.baeldung.com/java-comparing-objects) — Read the explanation and relevant examples.
- **Focused guide:** [Creating and Using Objects — Dev.java](https://dev.java/learn/language/oop/classes-objects/creating-objects/) — Read the explanation and relevant examples.
- **Focused guide:** [Different Ways to Create an Object in Java — Baeldung](https://www.baeldung.com/java-different-ways-to-create-objects) — Read the explanation and relevant examples.
- **Focused guide:** [Class vs. Object in OOP — Baeldung](https://www.baeldung.com/cs/class-object-differences) — Read the explanation and relevant examples.
- **Article / tutorial:** [MIT Software Construction: Abstract Data Types](https://web.mit.edu/6.031/www/sp21/classes/10-abstract-data-types/) — Separate operations from representations and compare mutable and immutable types.
- **YouTube video:** [Introduction to Classes and Objects (Part 1)](https://www.youtube.com/watch?v=W-D71ZeMixQ) — Follow the explanation; try the practice exercise.
- **YouTube video:** [OOP 1 | Introduction & Concepts - Classes, Objects, Constructors, Keywords](https://www.youtube.com/watch?v=BSVKUk58K6U) — Follow the explanation; try the practice exercise.

## Practice

- Create two equal value objects and two aliases of a mutable object.
- Use both as map keys and observe mutation of a key.
- Document a failure case and test it.

## Readiness check

Explain reference identity, equality and the expected hash contract for your objects.

## Related topics

- [Equality and hashing](/technical-foundations/programming-language-fluency/equality-and-hashing/)
- [Object lifecycle, mutability and immutability](/technical-foundations/object-oriented-design-and-design-patterns/object-lifecycle-mutability-and-immutability/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
