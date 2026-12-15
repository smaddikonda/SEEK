---
title: "Iterator"
description: "Traverse elements through a contract without exposing the collection's internal representation."
sidebar:
  order: 39
---

## What it is

Traverse elements through a contract without exposing the collection's internal representation.

## Why it matters

Clients should traverse a tree or paginated collection without knowing its storage layout.

## What to know

- [ ] Iterable versus Iterator
- [ ] Traversal order and independent cursor state
- [ ] Exhaustion and concurrent modification
- [ ] Lazy generators, streams and built-in iterators

**Structure:** Iterable → Iterator → Internal traversal state

**Java sketch (partial):**

```java
Iterator<Item> it = inventory.iterator();
while (it.hasNext()) {
  process(it.next());
}
```

**Tradeoffs:** Supports independent traversal and laziness; mutation, concurrent use, exhaustion and I/O errors need contracts. Built-in iterables usually remove the need for custom classes.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Iterator](https://refactoring.guru/design-patterns/iterator) — Read the intent, structure and applicability.
- **Pattern catalog:** [Iterator Design Pattern](https://sourcemaking.com/design_patterns/iterator) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Iterator in Java / Design Patterns](https://refactoring.guru/design-patterns/iterator/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Iterator Pattern in Java: Mastering Sequential Element Access | Java Design Patterns](https://java-design-patterns.com/patterns/iterator/) — Inspect the example implementation and applicability.
- **Worked guide:** [Iterator Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/iterator-design-pattern-java) — Compare implementation choices.
- **Worked guide:** [Iterator Design Pattern in PHP](https://sourcemaking.com/design_patterns/iterator/php) — Compare implementation choices.
- **YouTube video:** [The Iterator Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=QCWJWfuAfJc) — Follow the problem and implementation walkthrough.
- **YouTube video:** [Iterator Design Pattern Tutorial with Java Code Example for Beginners | Iterator Pattern Explained](https://www.youtube.com/watch?v=KlK7ktUHPDo) — Compare participants and tradeoffs.

## Practice

- Implement a depth-first iterator with a stack; test empty input and exhaustion.
- Create two iterators over the same data; define behavior when the collection mutates.
- Try a paginated iterator and define how I/O failure is exposed.

## Readiness check

Explain iterator versus collection, state ownership, and when a stream or generator fits.

## Related topics

- [Composite](/technical-foundations/object-oriented-design-and-design-patterns/composite/)
- [Modern alternatives to GoF patterns](/technical-foundations/object-oriented-design-and-design-patterns/modern-alternatives-to-gof-patterns/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
