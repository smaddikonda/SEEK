---
title: "Tell, don't ask"
description: "Prefer requesting an object to perform behavior it owns rather than reading its internals to make its decisions elsewhere."
sidebar:
  order: 19
---

## What it is

Prefer requesting an object to perform behavior it owns rather than reading its internals to make its decisions elsewhere.

## Why it matters

Locating state transitions with their invariants can reduce duplicate rules. Queries are still appropriate for views, reporting and pure computations.

## What to know

- [ ] Responsibility near state
- [ ] Behavioral APIs versus accessor-driven decision logic
- [ ] Invariants
- [ ] Query use cases
- [ ] Avoid god objects and side-effect surprises

**Example:** Tell an Account to withdraw(amount) rather than asking its balance then updating it from a caller. A read model may still expose balances for display.

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Tell Dont Ask](https://martinfowler.com/bliki/TellDontAsk.html) — Read the explanation and relevant examples.
- **Focused guide:** [Object-Orientation in the Real World — Baeldung](https://www.baeldung.com/cs/oop-modeling-real-world) — Read the explanation and relevant examples.
- **University notes:** [Tell, Don't Ask](https://courses.cs.duke.edu/compsci308/cps108/fall05/notes/slides6.pdf#page=1) — Review behavior placement and object communication.
- **Article / tutorial:** [MIT Software Construction: Abstract Data Types](https://web.mit.edu/6.031/www/sp21/classes/10-abstract-data-types/) — Separate operations from representations and compare mutable and immutable types.
- **Article / tutorial:** [MIT Software Construction: Abstraction Functions and Representation Invariants](https://web.mit.edu/6.031/www/sp21/classes/11-abstraction-functions-rep-invariants/) — Work through rep invariants, abstraction functions, and representation exposure.
- **Article / tutorial:** [MIT Software Construction: Mutability and Immutability](https://web.mit.edu/6.031/www/sp21/classes/08-immutability/) — Trace aliasing, mutation, and defensive-copy boundaries with snapshot diagrams.
- **YouTube video:** ["TELL, DON'T ASK": Stop overusing getters ❌](https://www.youtube.com/watch?v=le6eGN8wPbk) — Compare accessor-driven logic with behavioral methods.
- **YouTube video:** [The Tell Don't Ask Principle | .NET Design Principles](https://www.youtube.com/watch?v=MMK0ZubJgP8) — Compare accessor-driven logic with behavioral methods.

## Practice

- Replace an external balance check and setter with an invariant-preserving operation.
- Design a dashboard query without moving display behavior into the domain object.
- Document a failure case and test it.

## Readiness check

Explain which rules belong to the object and which queries remain useful.

## Related topics

- [Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/)
- [Law of Demeter](/technical-foundations/object-oriented-design-and-design-patterns/law-of-demeter/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
