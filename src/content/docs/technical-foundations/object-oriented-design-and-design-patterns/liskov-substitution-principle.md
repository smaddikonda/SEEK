---
title: "Liskov Substitution Principle (LSP)"
description: "Subtypes must preserve the observable promises of their supertypes so clients relying on the contract continue to work."
sidebar:
  order: 13
---

## What it is

Subtypes must preserve the observable promises of their supertypes so clients relying on the contract continue to work.

## Why it matters

A subtype that refuses an operation promised by the base class or changes an invariant can introduce failures even when the type checker accepts it.

## What to know

- [ ] Behavioral subtyping
- [ ] Do not strengthen preconditions or weaken postconditions
- [ ] Preserve invariants and relevant history constraints
- [ ] Exceptions and side effects
- [ ] Contract tests

**Example:** A fixed-size list should not implement a contract requiring successful insertion for valid inputs. If the contract permits unsupported mutation, refusal is not necessarily a violation.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [The Liskov Substitution Principle — Baeldung](https://www.baeldung.com/cs/liskov-substitution-principle) — Read the explanation and relevant examples.
- **Focused guide:** [Liskov Substitution Principle in Java — Baeldung](https://www.baeldung.com/java-liskov-substitution-principle) — Read the explanation and relevant examples.
- **Focused guide:** [When Using Solid Principles May Not Be Appropriate — Baeldung](https://www.baeldung.com/cs/solid-principles-avoid) — Read the explanation and relevant examples.
- **Focused guide:** [A Solid Guide to SOLID Principles — Baeldung](https://www.baeldung.com/solid-principles) — Read the Liskov Substitution Principle section.
- **Original paper:** [Robert C. Martin: Design Principles and Design Patterns](https://objectmentor.com/resources/articles/Principles_and_Patterns.pdf#page=8) — Read the section on the principle and its design consequences.
- **Article:** [SOLID Principles in Object Oriented Design - BMC Software](https://www.bmc.com/resources/topics/solid-design-principles.html) — Review the principle in the wider SOLID framework.
- **YouTube video:** [Liskov Substitution Principle Explained - SOLID Design Principles](https://www.youtube.com/watch?v=dJQMqNOC4Pc) — Follow the principle with a concrete redesign.
- **YouTube video:** [SOLID principles — Geekific](https://www.youtube.com/watch?v=m2mGFCxT-T8) — Watch from 04:56 for the relevant principle.

## Practice

- Define a storage interface with documented behavior and shared tests for two implementations.
- Find a behavioral violation and repair it by narrowing the base contract or changing the hierarchy.
- Document a failure case and test it.

## Readiness check

Show a concrete client whose behavior breaks under substitution and name the violated promise.

## Related topics

- [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/)
- [Inheritance and subtyping](/technical-foundations/object-oriented-design-and-design-patterns/inheritance-and-subtyping/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
