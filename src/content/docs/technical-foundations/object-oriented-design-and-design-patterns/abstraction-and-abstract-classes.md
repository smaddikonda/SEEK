---
title: "Abstraction and abstract classes"
description: "Abstraction exposes relevant behavior while omitting implementation details. An abstract class may provide shared implementation and state while leaving some operations to subclasses."
sidebar:
  order: 3
---

## What it is

Abstraction exposes relevant behavior while omitting implementation details. An abstract class may provide shared implementation and state while leaving some operations to subclasses.

## Why it matters

A useful abstraction describes what clients need, not every capability a concrete object has. Abstract classes can reduce duplication but couple subclasses to inherited implementation.

## What to know

- [ ] Abstraction versus encapsulation
- [ ] Abstract class versus interface
- [ ] Abstract and concrete methods
- [ ] Shared state and constructor constraints
- [ ] Behavioral contracts

**Example:** A Java abstract Importer can provide a validation workflow and leave parse abstract. If consumers only require parse, a Parser interface is less restrictive.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Basic programming and object-oriented vocabulary.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Abstract Classes in Java — Baeldung](https://www.baeldung.com/JAVA-ABSTRACT-CLASS) — Read the explanation and relevant examples.
- **Focused guide:** [Java Interfaces — Baeldung](https://www.baeldung.com/java-Interfaces) — Read the explanation and relevant examples.
- **Focused guide:** [What Does It Mean to Program to Interfaces? — Baeldung](https://www.baeldung.com/cs/program-to-interface) — Read the explanation and relevant examples.
- **Article / tutorial:** [MIT Software Construction: Abstract Data Types](https://web.mit.edu/6.031/www/sp21/classes/10-abstract-data-types/) — Separate operations from representations and compare mutable and immutable types.
- **Article / tutorial:** [MIT Software Construction: Abstraction Functions and Representation Invariants](https://web.mit.edu/6.031/www/sp21/classes/11-abstraction-functions-rep-invariants/) — Work through rep invariants, abstraction functions, and representation exposure.
- **Article / tutorial:** [MIT Software Construction: Mutability and Immutability](https://web.mit.edu/6.031/www/sp21/classes/08-immutability/) — Trace aliasing, mutation, and defensive-copy boundaries with snapshot diagrams.
- **YouTube video:** [Abstraction in Java Explained | Abstract Class vs Interface | OOP Concepts for Beginners](https://www.youtube.com/watch?v=VTyzBtlG8DU) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Abstract Classes and Methods in Java Explained in 7 Minutes](https://www.youtube.com/watch?v=HvPlEJ3LHgE) — Follow the explanation; try the practice exercise.

## Practice

- Model parsers as an interface, then as an abstract base; compare dependencies.
- Add a variant that cannot share the base implementation and evaluate the design.
- Document a failure case and test it.

## Readiness check

Justify an abstract class against an interface and delegation on the same problem.

## Related topics

- [Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/)
- [Interfaces and behavioral contracts](/technical-foundations/object-oriented-design-and-design-patterns/interfaces-and-contracts/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
