---
title: "Open-Closed Principle (OCP)"
description: "Design stable behavior to admit expected extensions without editing the stable core for every new variant."
sidebar:
  order: 12
---

## What it is

Design stable behavior to admit expected extensions without editing the stable core for every new variant.

## Why it matters

Useful extension points reduce repeated regression risks; closing all code against hypothetical changes creates needless indirection.

## What to know

- [ ] Expected axis of variation
- [ ] Extension through composition or polymorphism
- [ ] Stable contracts
- [ ] Configuration and plugin discovery
- [ ] Cost of speculative abstraction

**Example:** A Checkout accepts a Pricing interface; a new loyalty policy adds a new implementation instead of modifying the total calculation flow.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Open/Closed Principle in Java — Baeldung](https://www.baeldung.com/java-open-closed-principle) — Read the explanation and relevant examples.
- **Focused guide:** [When Using Solid Principles May Not Be Appropriate — Baeldung](https://www.baeldung.com/cs/solid-principles-avoid) — Read the explanation and relevant examples.
- **Focused guide:** [A Solid Guide to SOLID Principles — Baeldung](https://www.baeldung.com/solid-principles) — Read the explanation and relevant examples.
- **Original paper:** [Robert C. Martin: Design Principles and Design Patterns](https://objectmentor.com/resources/articles/Principles_and_Patterns.pdf#page=6) — Read the section on the principle and its design consequences.
- **Article:** [SOLID Principles in Object Oriented Design - BMC Software](https://www.bmc.com/resources/topics/solid-design-principles.html) — Review the principle in the wider SOLID framework.
- **Article / tutorial:** [Martin Fowler: Yagni](https://martinfowler.com/bliki/Yagni.html) — Weigh speculative extensions against the carrying cost of unused flexibility.
- **YouTube video:** [Open/Closed Principle Explained - SOLID Design Principles](https://www.youtube.com/watch?v=-ptMtJAdj40) — Follow the principle with a concrete redesign.
- **YouTube video:** [SOLID principles — Geekific](https://www.youtube.com/watch?v=m2mGFCxT-T8) — Watch from 03:10 for the relevant principle.

## Practice

- Replace a repeated switch on payment provider with provider objects; add a provider.
- Compare a single exhaustive switch over a fixed domain and decide why it may be preferable.
- Document a failure case and test it.

## Readiness check

Identify which code is open to extension, which should remain stable, and why.

## Related topics

- [Extensibility](/technical-foundations/software-construction-and-lld/extensibility/)
- [Strategy](/technical-foundations/object-oriented-design-and-design-patterns/strategy/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
