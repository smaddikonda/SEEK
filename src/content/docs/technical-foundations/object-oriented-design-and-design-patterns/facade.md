---
title: "Facade"
description: "Offer a concise entry point for collaborating subsystem operations, without requiring clients to learn every detail."
sidebar:
  order: 33
---

## What it is

Offer a concise entry point for collaborating subsystem operations, without requiring clients to learn every detail.

## Why it matters

Checkout callers need to reserve stock, charge and confirm an order in a consistent workflow.

## What to know

- [ ] Unified entry point and underlying service boundaries
- [ ] Coordinating without claiming atomicity
- [ ] Handling partial failure
- [ ] Facade versus Adapter and Mediator

**Structure:** Client → Facade → Subsystem services

**Java sketch (partial):**

```java
class Checkout {
  Receipt buy(Order order) {
    stock.reserve(order);
    return payments.charge(order);
  }
} // Failure/compensation policy omitted.
```

**Tradeoffs:** Reduces client coupling but may grow into a god object or conceal partial failures. A facade is not automatically transactional.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Facade](https://refactoring.guru/design-patterns/facade) — Read the intent, structure and applicability.
- **Pattern catalog:** [Facade Design Pattern](https://sourcemaking.com/design_patterns/facade) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Facade in Java / Design Patterns](https://refactoring.guru/design-patterns/facade/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Facade Pattern in Java: Simplifying Complex System Interfaces | Java Design Patterns](https://java-design-patterns.com/patterns/facade/) — Inspect the example implementation and applicability.
- **Worked guide:** [Facade Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/facade-design-pattern-in-java) — Compare implementation choices.
- **Worked guide:** [Facade Design Pattern in Java — Baeldung](https://www.baeldung.com/java-facade-pattern) — Compare implementation choices.
- **YouTube video:** [The Facade Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=xWk6jvqyhAQ) — Follow the problem and implementation walkthrough.
- **YouTube video:** [Facade Design Pattern](https://www.youtube.com/watch?v=B1Y8fcYrz5o) — Compare participants and tradeoffs.

## Practice

- Write a checkout facade and specify what happens if payment fails after reservation.
- Compare with directly calling services for an advanced use case; keep complex policy in the domain.
- Specify timeout and compensation behavior before claiming checkout succeeded.

## Readiness check

Explain the simplified interface, failure boundaries, and when bypassing the facade is appropriate.

## Related topics

- [Adapter](/technical-foundations/object-oriented-design-and-design-patterns/adapter/)
- [Mediator](/technical-foundations/object-oriented-design-and-design-patterns/mediator/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
