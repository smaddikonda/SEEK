---
title: "Coupling and cohesion"
description: "Cohesion describes how closely an object's responsibilities belong together; coupling describes what it must know about others and their behavior."
sidebar:
  order: 9
---

## What it is

Cohesion describes how closely an object's responsibilities belong together; coupling describes what it must know about others and their behavior.

## Why it matters

Good boundaries reduce change propagation. Low coupling is not zero dependency, and splitting a class into many chatty objects can worsen design.

## What to know

- [ ] Reasons to change and functional cohesion
- [ ] Semantic, temporal and data coupling
- [ ] Dependency direction
- [ ] Cycles and change amplification
- [ ] Tradeoffs of small interfaces

**Example:** An Invoice calculating totals and rendering UI binds financial policy to presentation. Splitting rendering helps; splitting every numeric operation into a remote service would not.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Basic programming and object-oriented vocabulary.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Difference Between Cohesion and Coupling — Baeldung](https://www.baeldung.com/cs/cohesion-vs-coupling) — Read the explanation and relevant examples.
- **Focused guide:** [Dependency Composition](https://www.martinfowler.com/articles/dependency-composition.html) — Read the explanation and relevant examples.
- **Focused guide:** [Coupling in Java — Baeldung](https://www.baeldung.com/java-coupling-classes-tight-loose) — Read the explanation and relevant examples.
- **Focused guide:** [Coupling and Cohesion in System Design - GeeksforGeeks](https://www.geeksforgeeks.org/system-design/coupling-and-cohesion-in-system-design/) — Read the explanation and relevant examples.
- **Article / tutorial:** [Cosmic Python: Coupling and Abstractions](https://www.cosmicpython.com/book/chapter_03_abstractions.html) — Choose abstraction boundaries by the behavior you want to test.
- **Article / tutorial:** [Martin Fowler: Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) — Separate models when the same term carries different meanings.
- **YouTube video:** [How To Manage Coupling (Not What You Think)](https://www.youtube.com/watch?v=grPtnrOTP_4) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Cohesion and Coupling: Write BETTER PYTHON CODE Part 1](https://www.youtube.com/watch?v=eiDyK_ofPPM) — Follow the explanation; try the practice exercise.

## Practice

- Trace three changing requirements through an invoice design and mark affected classes.
- Refactor one high-coupling relationship, then compare calls and tests.
- Document a failure case and test it.

## Readiness check

Explain which dependency is essential and which is accidental.

## Related topics

- [Cohesion and coupling](/technical-foundations/software-construction-and-lld/cohesion-and-coupling/)
- [Single Responsibility Principle (SRP)](/technical-foundations/object-oriented-design-and-design-patterns/single-responsibility-principle/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
