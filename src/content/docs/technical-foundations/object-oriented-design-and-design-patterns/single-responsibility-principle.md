---
title: "Single Responsibility Principle (SRP)"
description: "A module should serve a coherent responsibility or reason for change, often corresponding to one group of stakeholders whose needs drive it."
sidebar:
  order: 11
---

## What it is

A module should serve a coherent responsibility or reason for change, often corresponding to one group of stakeholders whose needs drive it.

## Why it matters

Mixing business rules, storage and formatting makes unrelated changes collide. SRP does not mean each class must have only one method.

## What to know

- [ ] Reason to change rather than operation count
- [ ] Stakeholder and policy boundaries
- [ ] Cohesion
- [ ] Separating persistence and presentation
- [ ] Cost of overfragmentation

**Example:** A Java Invoice calculates amounts; an InvoiceRepository stores it; an InvoiceRenderer formats it. Keep operations that maintain the same invariant together.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Single Responsibility Principle in Java — Baeldung](https://www.baeldung.com/java-single-responsibility-principle) — Read the explanation and relevant examples.
- **Focused guide:** [SOLID Principles with Kotlin — Baeldung on Kotlin](https://www.baeldung.com/kotlin/solid-principles) — Read the explanation and relevant examples.
- **Focused guide:** [When Using Solid Principles May Not Be Appropriate — Baeldung](https://www.baeldung.com/cs/solid-principles-avoid) — Read the explanation and relevant examples.
- **Focused guide:** [Clean Coding in Java — Baeldung](https://www.baeldung.com/java-clean-code) — Read the explanation and relevant examples.
- **Focused guide:** [A Solid Guide to SOLID Principles — Baeldung](https://www.baeldung.com/solid-principles) — Read the Single Responsibility Principle section.
- **Original article:** [Robert C. Martin: Single Responsibility Principle](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html) — Read the discussion of stakeholders and reasons for change.
- **YouTube video:** [Single Responsibility Principle Explained - SOLID Design Principles](https://www.youtube.com/watch?v=UQqY3_6Epbg) — Follow the principle with a concrete redesign.
- **YouTube video:** [SOLID principles — Geekific](https://www.youtube.com/watch?v=m2mGFCxT-T8) — Watch from 00:57 for the relevant principle.

## Practice

- List likely changes in a class that handles invoice math and emailing; separate the responsibilities.
- Add a new export format without altering calculations; compare test scope.
- Document a failure case and test it.

## Readiness check

Explain the independent reasons for change and justify the chosen boundaries.

## Related topics

- [Cohesion and coupling](/technical-foundations/software-construction-and-lld/cohesion-and-coupling/)
- [Separation of concerns](/technical-foundations/object-oriented-design-and-design-patterns/separation-of-concerns/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
