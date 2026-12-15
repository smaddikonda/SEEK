---
title: "Object-oriented design anti-patterns"
description: "Recurring design failures include god objects, fragile base classes, hidden service locators and speculative abstractions. Diagnose consequences rather than naming smells as automatic defects."
sidebar:
  order: 50
---

## What it is

Recurring design failures include god objects, fragile base classes, hidden service locators and speculative abstractions. Diagnose consequences rather than naming smells as automatic defects.

## Why it matters

Patterns used without context can increase coupling, change amplification and testing costs.

## What to know

- [ ] God object and feature envy
- [ ] Anemic domain model in a behavior-rich domain
- [ ] Fragile base class
- [ ] Hidden global dependencies
- [ ] Abstraction bloat and shotgun surgery

**Example:** A service locator called inside a payment rule conceals dependency and scope. Inject the required port explicitly instead; avoid extracting one interface per trivial value.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Anti Pattern](https://www.martinfowler.com/bliki/AntiPattern.html) — Read the explanation and relevant examples.
- **Focused guide:** [What Is an Anti-pattern? — Baeldung](https://www.baeldung.com/cs/anti-patterns) — Read the explanation and relevant examples.
- **Focused guide:** [KISS Software Design Principle — Baeldung](https://www.baeldung.com/cs/kiss-software-design-principle) — Read the explanation and relevant examples.
- **Article / tutorial:** [Martin Fowler: Workflows of Refactoring](https://martinfowler.com/articles/workflowsOfRefactoring/) — Read preparatory and comprehension refactoring; connect structural work to the next change.
- **Article / tutorial:** [Refactoring: Extract Function](https://refactoring.com/catalog/extractFunction.html) — Practice a small named transformation and its reverse.
- **Article / tutorial:** [Refactoring: Replace Conditional with Polymorphism](https://refactoring.com/catalog/replaceConditionalWithPolymorphism.html) — Compare branching with behavior delegation; evaluate whether the extra types help.
- **YouTube video:** [Object Oriented Design Patterns Explained](https://www.youtube.com/watch?v=aiSAO2AXa9g) — Follow the explanation; try the practice exercise.
- **YouTube video:** [SSD 6/16: Patterns, Anti-Patterns, and Refactoring software design crash course](https://www.youtube.com/watch?v=LrTBIcFhawI) — Follow the explanation; try the practice exercise.

## Practice

- Identify concrete change costs in a design with a god service and shared global state.
- Refactor one dependency and retain behavior using focused tests; compare complexity.
- Document a failure case and test it.

## Readiness check

Name the failure mode, evidence and improvement without assuming all smells must be removed.

## Related topics

- [Refactoring](/technical-foundations/software-construction-and-lld/refactoring/)
- [Refactoring towards patterns](/technical-foundations/object-oriented-design-and-design-patterns/refactoring-towards-patterns/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
