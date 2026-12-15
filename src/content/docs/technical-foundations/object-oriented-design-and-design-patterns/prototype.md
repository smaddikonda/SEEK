---
title: "Prototype"
description: "Create new objects by copying an existing configured exemplar instead of reconstructing it through a concrete constructor."
sidebar:
  order: 27
---

## What it is

Create new objects by copying an existing configured exemplar instead of reconstructing it through a concrete constructor.

## Why it matters

An editor creates customized shapes from preconfigured templates.

## What to know

- [ ] Prototype registry and copy operation
- [ ] Deep versus shallow copying
- [ ] Identity, shared state and cycle handling
- [ ] Copy constructor versus cloning

**Structure:** Client → Prototype.copy() → New object

**Java sketch (partial):**

```java
record Badge(String label, List<Point> points) {
  Badge copy() {
    return new Badge(label, new ArrayList<>(points));
  }
} // Shallow element copy; mutable Points need copying too.
```

**Tradeoffs:** Avoids repeating configuration; deep copies can be expensive, and shallow copies may alias mutable state. Prefer an explicit copy constructor or immutable values when appropriate.

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Prototype](https://refactoring.guru/design-patterns/prototype) — Read the intent, structure and applicability.
- **Pattern catalog:** [Prototype Design Pattern](https://sourcemaking.com/design_patterns/prototype) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Prototype in Java / Design Patterns](https://refactoring.guru/design-patterns/prototype/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Prototype Pattern in Java: Mastering Object Cloning for Efficient Instantiation | Java Design Patterns](https://java-design-patterns.com/patterns/prototype/) — Inspect the example implementation and applicability.
- **Worked guide:** [Prototype Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/prototype-design-pattern-in-java) — Compare implementation choices.
- **Worked guide:** [Prototype Design Pattern - GeeksforGeeks](https://www.geeksforgeeks.org/system-design/prototype-design-pattern/) — Compare implementation choices.
- **YouTube video:** [Prototype Design Pattern in Java | Object Cloning, Shallow Copy vs Deep Copy](https://www.youtube.com/watch?v=jJAWNMMAKEs) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Prototype Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=DcFhITC9v0E) — Compare participants and tradeoffs.

## Practice

- Copy a shape with mutable points; mutate the new shape and assert the original is unchanged.
- Add a shared immutable style and compare deep and shallow copying.
- Test copying an object graph with intentional shared references.

## Readiness check

State which fields are shared, cloned, or regenerated, including identity.

## Related topics

- [Factory Method](/technical-foundations/object-oriented-design-and-design-patterns/factory-method/)
- [Object lifecycle, mutability and immutability](/technical-foundations/object-oriented-design-and-design-patterns/object-lifecycle-mutability-and-immutability/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
