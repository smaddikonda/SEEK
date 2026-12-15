---
title: "Encapsulation and information hiding"
description: "Encapsulation groups state and behavior behind an interface; information hiding keeps decisions likely to change out of clients' knowledge."
sidebar:
  order: 2
---

## What it is

Encapsulation groups state and behavior behind an interface; information hiding keeps decisions likely to change out of clients' knowledge.

## Why it matters

Access modifiers alone do not prevent representation leaks. Protecting invariants lets a class change internally without breaking clients.

## What to know

- [ ] Representation invariant
- [ ] Access control versus behavioral API
- [ ] Defensive copies and aliasing
- [ ] Information hiding as a design criterion
- [ ] Encapsulate behavior rather than generate setters

**Example:** A Java Account exposes deposit and withdraw rather than setBalance. Returning a mutable transaction list exposes its representation, even if the list field is private.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and object-oriented vocabulary.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Difference Between Information Hiding and Encapsulation — Baeldung](https://www.baeldung.com/java-information-hiding-vs-encapsulation) — Read the explanation and relevant examples.
- **Focused guide:** [Java 'private' Access Modifier — Baeldung](https://www.baeldung.com/java-private-keyword) — Read the explanation and relevant examples.
- **Focused guide:** [Self Encapsulation](https://martinfowler.com/bliki/SelfEncapsulation.html) — Read the explanation and relevant examples.
- **Focused guide:** [Differences Between Abstraction and Encapsulation — Baeldung](https://www.baeldung.com/cs/abstraction-vs-encapsulation) — Read the explanation and relevant examples.
- **Article / tutorial:** [MIT Software Construction: Abstract Data Types](https://web.mit.edu/6.031/www/sp21/classes/10-abstract-data-types/) — Separate operations from representations and compare mutable and immutable types.
- **Article / tutorial:** [MIT Software Construction: Abstraction Functions and Representation Invariants](https://web.mit.edu/6.031/www/sp21/classes/11-abstraction-functions-rep-invariants/) — Work through rep invariants, abstraction functions, and representation exposure.
- **YouTube video:** [What Is Encapsulation And Information Hiding?](https://www.youtube.com/watch?v=29NMlHHLUsI) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Encapsulation and Visibility in Java | | UPV](https://www.youtube.com/watch?v=HS9jaDsTyTw) — Follow the explanation; try the practice exercise.

## Practice

- Implement an account that cannot be overdrawn; test legal and illegal operations.
- Return a snapshot of transactions and verify callers cannot mutate the original list.
- Document a failure case and test it.

## Readiness check

Explain how changing the representation preserves the observable contract.

## Related topics

- [Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/)
- [Design by contract](/technical-foundations/object-oriented-design-and-design-patterns/design-by-contract/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
