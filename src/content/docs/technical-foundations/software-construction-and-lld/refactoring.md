---
title: "Refactoring"
description: "Improving maintainability while controlling regression risk in existing systems."
sidebar:
  order: 16
---

## What it is

Refactoring changes internal structure while preserving the intended observable behavior. It improves the ability to understand or modify code without combining every cleanup with new functionality.

Use small transformations with a clear safety mechanism: tests, checks, or constrained reasoning. Behavior includes errors and side effects that callers legitimately depend on. When behavior must change, make that change explicit rather than hiding it inside a structural rewrite.

## Why it matters

Improving maintainability while controlling regression risk in existing systems.

## What to know

- [ ] Observable behavior and characterization tests
- [ ] Small transformations and feedback loops
- [ ] Naming, extraction, movement, and responsibility changes
- [ ] Separating structural change from feature change
- [ ] Compatibility and incremental migration

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Reading existing code and basic testing.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Original article:** [Martin Fowler: Workflows of Refactoring](https://martinfowler.com/articles/workflowsOfRefactoring/) — Read preparatory and comprehension refactoring; connect structural work to the next change.
- **Worked catalog entry:** [Refactoring: Extract Function](https://refactoring.com/catalog/extractFunction.html) — Practice a small named transformation and its reverse.
- **Worked catalog entry:** [Refactoring: Replace Conditional with Polymorphism](https://refactoring.com/catalog/replaceConditionalWithPolymorphism.html) — Compare branching with behavior delegation; evaluate whether the extra types help.
- **Worked catalog entry:** [Refactoring: Introduce Parameter Object](https://refactoring.com/catalog/introduceParameterObject.html) — Make related data explicit and examine the new responsibility boundary.
- **Original article:** [Martin Fowler: Branch by Abstraction](https://martinfowler.com/bliki/BranchByAbstraction.html) — Plan an incremental replacement while preserving a usable system.
- **YouTube interview:** [Thoughtworks: Refactoring — A Conversation with Martin Fowler](https://www.youtube.com/watch?v=gcSh-yXaXVs) — Hear the author explain small behavior-preserving changes and language-independent refactoring.
- **YouTube conference talk:** [Ian Cooper: TDD Revisited](https://www.youtube.com/watch?v=vOO3hulIcsY) — Focus on developer tests and test principles; compare behavior tests with tests coupled to classes.

- **Reference:** [Martin Fowler: Catalog of Refactorings](https://refactoring.com/catalog/) — Choose small behavior-preserving changes. <a class="resource-details" href="/start-here/resource-catalog/#refactoring-catalog" aria-label="Resource details for Martin Fowler: Catalog of Refactorings">Resource details</a>

## Practice

- Characterize a legacy function, then extract one responsibility without changing outputs.
- Replace a duplicated conditional in small steps and compare behavior after each step.
- Separate a bug fix from nearby cleanup so reviewers can assess each independently.

## Readiness check

Explain the preserved behavior and the evidence that makes each step safe.

## Related topics

- [Cohesion and coupling](/technical-foundations/software-construction-and-lld/cohesion-and-coupling/)
- [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)
- [Code review](/technical-foundations/software-construction-and-lld/code-review/)

- [Refactoring towards patterns](/technical-foundations/object-oriented-design-and-design-patterns/refactoring-towards-patterns/)
- [Object-oriented design anti-patterns](/technical-foundations/object-oriented-design-and-design-patterns/object-oriented-design-anti-patterns/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
