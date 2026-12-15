---
title: "Object lifecycle, mutability and immutability"
description: "Objects pass through creation, use and end-of-use; state may change in place or be represented by new values. Resource lifetime is distinct from garbage collection."
sidebar:
  order: 10
---

## What it is

Objects pass through creation, use and end-of-use; state may change in place or be represented by new values. Resource lifetime is distinct from garbage collection.

## Why it matters

Aliasing, unsafe publication and forgotten cleanup introduce bugs even in garbage-collected languages.

## What to know

- [ ] Construct valid objects
- [ ] Shallow versus deep immutability
- [ ] Aliasing and defensive copies
- [ ] Resource ownership and explicit close
- [ ] Publication and concurrent use

**Example:** A Java record with a List field is only shallowly immutable unless it controls the list. A file handle must be closed regardless of object reachability.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and object-oriented vocabulary.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Immutable Objects in Java — Baeldung](https://www.baeldung.com/java-immutable-object) — Read the explanation and relevant examples.
- **Focused guide:** [Creating and Using Objects — Dev.java](https://dev.java/learn/language/oop/classes-objects/creating-objects/) — Read the explanation and relevant examples.
- **Focused guide:** [Reading 9: Mutability & Immutability](https://web.mit.edu/6.005/www/fa16/classes/09-immutability/) — Read the explanation and relevant examples.
- **Focused guide:** [Mutable vs. Immutable Objects in Java — Baeldung](https://www.baeldung.com/JAVA-MUTABLE-VS-IMMUTABLE-OBJECTS) — Read the explanation and relevant examples.
- **Article / tutorial:** [MIT Software Construction: Abstract Data Types](https://web.mit.edu/6.031/www/sp21/classes/10-abstract-data-types/) — Separate operations from representations and compare mutable and immutable types.
- **Article / tutorial:** [MIT Software Construction: Abstraction Functions and Representation Invariants](https://web.mit.edu/6.031/www/sp21/classes/11-abstraction-functions-rep-invariants/) — Work through rep invariants, abstraction functions, and representation exposure.
- **YouTube video:** [Immutability EXPLAINED in 5 Minutes! (Implemented in Java)](https://www.youtube.com/watch?v=PBbcaFECrCE) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Java Tutorial for Beginners - 28 - OOP and the life cycle of the object](https://www.youtube.com/watch?v=DWA2PmKW7MY) — Follow the explanation; try the practice exercise.

## Practice

- Make a value object with a defensive copy of mutable input and test mutation.
- Model a resource-owning class using AutoCloseable and try-with-resources.
- Document a failure case and test it.

## Readiness check

Explain what each owner may mutate, share and close.

## Related topics

- [Resource ownership](/technical-foundations/software-construction-and-lld/resource-ownership/)
- [Entities and value objects](/technical-foundations/object-oriented-design-and-design-patterns/entities-and-value-objects/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
