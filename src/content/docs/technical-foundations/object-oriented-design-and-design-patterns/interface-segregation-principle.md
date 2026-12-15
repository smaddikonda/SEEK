---
title: "Interface Segregation Principle (ISP)"
description: "Clients should depend only on the capabilities they actually need rather than broad interfaces that force irrelevant operations."
sidebar:
  order: 14
---

## What it is

Clients should depend only on the capabilities they actually need rather than broad interfaces that force irrelevant operations.

## Why it matters

Large interfaces propagate changes and induce fake implementations or unsupported methods. Split interfaces by client roles, not arbitrary method limits.

## What to know

- [ ] Client-specific roles
- [ ] Small cohesive contracts
- [ ] Read and write capabilities
- [ ] Multiple interface implementation
- [ ] Balance discoverability and interface fragmentation

**Example:** A ReadableStore supports queries; WritableStore adds writes. A read-only reporting client need not depend on deletion or bulk update APIs.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Interface Segregation Principle in Java — Baeldung](https://www.baeldung.com/java-interface-segregation) — Read the explanation and relevant examples.
- **Focused guide:** [Systems Design: Interface Segregation Principle — Baeldung](https://www.baeldung.com/cs/systems-design-interface-segregation-principle) — Read the explanation and relevant examples.
- **Focused guide:** [Essential Java Design Principles for Developers | Java Design Patterns](https://java-design-patterns.com/principles/) — Read the explanation and relevant examples.
- **Focused guide:** [What Does It Mean to Program to Interfaces? — Baeldung](https://www.baeldung.com/CS/PROGRAM-TO-INTERFACE) — Read the explanation and relevant examples.
- **Focused guide:** [A Solid Guide to SOLID Principles — Baeldung](https://www.baeldung.com/solid-principles) — Read the Interface Segregation Principle section.
- **Original paper:** [Robert C. Martin: Design Principles and Design Patterns](https://objectmentor.com/resources/articles/Principles_and_Patterns.pdf#page=14) — Read the section on the principle and its design consequences.
- **YouTube video:** [Interface Segregation Principle Explained - SOLID Design Principles](https://www.youtube.com/watch?v=JVWZR23B_iE) — Follow the principle with a concrete redesign.
- **YouTube video:** [SOLID principles — Geekific](https://www.youtube.com/watch?v=m2mGFCxT-T8) — Watch from 06:43 for the relevant principle.

## Practice

- Split a multi-purpose device interface into printing and scanning roles; compose them for a multifunction device.
- Change scanning behavior and inspect affected clients and mocks.
- Document a failure case and test it.

## Readiness check

Explain why the separation follows client needs, not merely class size.

## Related topics

- [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/)
- [Interfaces and behavioral contracts](/technical-foundations/object-oriented-design-and-design-patterns/interfaces-and-contracts/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
