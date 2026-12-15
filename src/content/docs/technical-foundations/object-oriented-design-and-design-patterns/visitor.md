---
title: "Visitor"
description: "Add operations over a relatively stable set of element types without putting every operation in those element classes."
sidebar:
  order: 46
---

## What it is

Add operations over a relatively stable set of element types without putting every operation in those element classes.

## Why it matters

A fixed expression tree needs formatting, evaluation and static analysis operations.

## What to know

- [ ] Double dispatch via accept and visit
- [ ] Stable element hierarchy versus new operations
- [ ] Element and visitor extension costs
- [ ] Sealed types and exhaustive pattern switches

**Structure:** Element.accept(visitor) → visitor.visit(concreteElement)

**Java sketch (partial):**

```java
record NumberNode(int value) implements Node {
  public <R> R accept(Visitor<R> v) {
    return v.visit(this);
  }
}
```

**Tradeoffs:** Adding operations is simple; adding element kinds changes visitor contracts and implementations. A sealed hierarchy and pattern-matching switch may be simpler in modern Java.

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Visitor](https://refactoring.guru/design-patterns/visitor) — Read the intent, structure and applicability.
- **Pattern catalog:** [Visitor Design Pattern](https://sourcemaking.com/design_patterns/visitor) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Visitor in Java / Design Patterns](https://refactoring.guru/design-patterns/visitor/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Visitor Pattern in Java: Implementing Robust Operations Across Diverse Object Structures | Java Design Patterns](https://java-design-patterns.com/patterns/visitor/) — Inspect the example implementation and applicability.
- **Worked guide:** [Visitor Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/visitor-design-pattern-java) — Compare implementation choices.
- **Worked guide:** [Visitor Design Pattern in Java — Baeldung](https://www.baeldung.com/java-visitor-pattern) — Compare implementation choices.
- **YouTube video:** [Visitor Design Pattern Tutorial with Java Coding Example for Beginners | Visitor Pattern Explained](https://www.youtube.com/watch?v=nXwwv7rG0N4) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Visitor Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=UQP5XqMqtqQ) — Compare participants and tradeoffs.

## Practice

- Implement print and evaluation visitors for number and addition nodes.
- Add multiplication, measure changes, and compare with an exhaustive pattern switch.
- Add an operation without modifying any element and inspect the reverse tradeoff.

## Readiness check

Explain double dispatch and why Visitor favors stable element types but varying operations.

## Related topics

- [Interpreter](/technical-foundations/object-oriented-design-and-design-patterns/interpreter/)
- [Modern alternatives to GoF patterns](/technical-foundations/object-oriented-design-and-design-patterns/modern-alternatives-to-gof-patterns/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
