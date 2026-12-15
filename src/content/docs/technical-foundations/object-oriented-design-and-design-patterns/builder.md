---
title: "Builder"
description: "Separate stepwise construction from the final object; a builder can assemble complex products or, in the GoF form, different representations."
sidebar:
  order: 26
---

## What it is

Separate stepwise construction from the final object; a builder can assemble complex products or, in the GoF form, different representations.

## Why it matters

An HTTP request has optional headers and a body but must be validated before use.

## What to know

- [ ] Stepwise construction and optional director
- [ ] Required fields and build-time validation
- [ ] Fluent builder versus GoF director
- [ ] Mutation, defensive copying and reuse

**Structure:** Client/director → Builder → Product

**Java sketch (partial):**

```java
Request request = new RequestBuilder()
    .url("/orders")
    .header("Accept", "application/json")
    .build();
```

**Tradeoffs:** Improves readability for many optional values and can enforce invariants at build time; adds another mutable object and API. A constructor or record beats a builder for a few required values.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Builder](https://refactoring.guru/design-patterns/builder) — Read the intent, structure and applicability.
- **Pattern catalog:** [Builder Design Pattern](https://sourcemaking.com/design_patterns/builder) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Builder in Java / Design Patterns](https://refactoring.guru/design-patterns/builder/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Builder Pattern in Java: Crafting Custom Objects with Clarity | Java Design Patterns](https://java-design-patterns.com/patterns/builder/) — Inspect the example implementation and applicability.
- **Worked guide:** [Builder Design Pattern in Java: Guide & Examples — DigitalOcean](https://www.digitalocean.com/community/tutorials/builder-design-pattern-in-java) — Compare implementation choices.
- **Worked guide:** [Builder Design Pattern in C++](https://sourcemaking.com/design_patterns/builder/cpp/1) — Compare implementation choices.
- **YouTube video:** [Builder Design Pattern in Java | Interview Questions + Real World Coding](https://www.youtube.com/watch?v=JrfoLMP70I8) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Builder Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=MaY_MDdWkQw) — Compare participants and tradeoffs.

## Practice

- Implement a builder that rejects missing URLs and defensively copies headers.
- Compare a director producing two representations to a fluent builder for one immutable request.
- Build twice after changing a builder field; validate snapshot independence.

## Readiness check

Choose between a constructor, factory and builder; explain validation and safe reuse.

## Related topics

- [Abstract Factory](/technical-foundations/object-oriented-design-and-design-patterns/abstract-factory/)
- [Object lifecycle, mutability and immutability](/technical-foundations/object-oriented-design-and-design-patterns/object-lifecycle-mutability-and-immutability/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
