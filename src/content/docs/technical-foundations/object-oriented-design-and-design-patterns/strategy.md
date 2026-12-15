---
title: "Strategy"
description: "Encapsulate interchangeable algorithms behind a common contract so the caller can select one without changing the surrounding workflow."
sidebar:
  order: 44
---

## What it is

Encapsulate interchangeable algorithms behind a common contract so the caller can select one without changing the surrounding workflow.

## Why it matters

Checkout calculates discounts using customer-specific pricing policies.

## What to know

- [ ] Common policy contract and variation axis
- [ ] Client selection versus context behavior
- [ ] Stateful versus stateless strategies
- [ ] Function alternative and comparison with State

**Structure:** Context → Strategy ← Concrete algorithms

**Java sketch (partial):**

```java
interface Pricing { long price(Cart cart); }
record Checkout(Pricing strategy) {
  long total(Cart cart) { return strategy.price(cart); }
}
// A Pricing lambda can supply another algorithm.
```

**Tradeoffs:** Allows independent policies and tests but adds a selection mechanism and abstractions. A function or small switch may be enough.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Strategy](https://refactoring.guru/design-patterns/strategy) — Read the intent, structure and applicability.
- **Pattern catalog:** [Strategy Design Pattern](https://sourcemaking.com/design_patterns/strategy) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Strategy in Java / Design Patterns](https://refactoring.guru/design-patterns/strategy/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Strategy Pattern in Java: Streamlining Object Behaviors with Interchangeable Algorithms | Java Design Patterns](https://java-design-patterns.com/patterns/strategy/) — Inspect the example implementation and applicability.
- **Worked transformation:** [Refactoring: Replace Conditional with Polymorphism](https://refactoring.com/catalog/replaceConditionalWithPolymorphism.html) — Compare conditional logic and separate policies.
- **Worked guide:** [Strategy Design Pattern in Java: Examples & Tutorial — DigitalOcean](https://www.digitalocean.com/community/tutorials/strategy-design-pattern-in-java-example-tutorial) — Compare implementation choices.
- **YouTube video:** [Strategy Design Pattern in Java | Theory + Hands-On Coding](https://www.youtube.com/watch?v=jzrpYFl5H64) — Follow the problem and implementation walkthrough.
- **YouTube video:** [Strategy Pattern – Design Patterns (ep 1)](https://www.youtube.com/watch?v=v9ejT8FO-7I) — Compare participants and tradeoffs.

## Practice

- Implement regular and promotional pricing; add a third strategy without changing checkout.
- Use a Java functional interface and lambda instead of classes; test identical results.
- Test the same cart under multiple pricing policies.

## Readiness check

Identify the variation axis and distinguish policy selection from State transitions.

## Related topics

- [State](/technical-foundations/object-oriented-design-and-design-patterns/state/)
- [Open-Closed Principle (OCP)](/technical-foundations/object-oriented-design-and-design-patterns/open-closed-principle/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
