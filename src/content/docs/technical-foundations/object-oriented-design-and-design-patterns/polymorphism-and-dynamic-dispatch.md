---
title: "Polymorphism and dynamic dispatch"
description: "Subtype polymorphism lets code use a common contract while dynamic dispatch selects an overridden implementation based on the runtime receiver."
sidebar:
  order: 5
---

## What it is

Subtype polymorphism lets code use a common contract while dynamic dispatch selects an overridden implementation based on the runtime receiver.

## Why it matters

It separates callers from concrete behavior without assuming all language features are dynamically dispatched.

## What to know

- [ ] Static type versus runtime type
- [ ] Overriding versus overloading
- [ ] Interface dispatch
- [ ] Parametric polymorphism versus subtype polymorphism
- [ ] Dynamic dispatch and test seams

**Example:** In Java, a Shape variable referencing a Circle invokes Circle.area; an overloaded method is selected based on compile-time argument types.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and object-oriented vocabulary.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Polymorphism in Java — Baeldung](https://www.baeldung.com/java-polymorphism) — Read the explanation and relevant examples.
- **Focused guide:** [Double Dispatch in DDD — Baeldung](https://www.baeldung.com/ddd-double-dispatch) — Read the explanation and relevant examples.
- **Focused guide:** [Dynamic Method Dispatch or Runtime Polymorphism in Java - GeeksforGeeks](https://www.geeksforgeeks.org/java/dynamic-method-dispatch-runtime-polymorphism-java/) — Read the explanation and relevant examples.
- **Focused guide:** [Java Interfaces — Baeldung](https://www.baeldung.com/java-Interfaces) — Read the explanation and relevant examples.
- **Focused guide:** [Type Parameter vs Wildcard in Java Generics — Baeldung](https://www.baeldung.com/JAVA-GENERICS-TYPE-PARAMETER-VS-WILDCARD) — Read the explanation and relevant examples.
- **Article / tutorial:** [Game Programming Patterns: Component](https://gameprogrammingpatterns.com/component.html) — Compare composition with inheritance and examine coordination costs.
- **YouTube video:** [L14: Dynamic dispatch & polymorphism in java | overriding, overloading & reflection](https://www.youtube.com/watch?v=2BRAgwZamIU) — Follow the explanation; try the practice exercise.
- **YouTube video:** [3.3 : Dynamic dispatch and polymorphism](https://www.youtube.com/watch?v=zN-6WryuloU) — Follow the explanation; try the practice exercise.

## Practice

- Predict results of overridden and overloaded methods in a tiny program.
- Replace type tests for pricing behavior with polymorphic implementations and compare readability.
- Document a failure case and test it.

## Readiness check

Explain which selections happen at compile time and runtime, and why.

## Related topics

- [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/)
- [Strategy](/technical-foundations/object-oriented-design-and-design-patterns/strategy/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
