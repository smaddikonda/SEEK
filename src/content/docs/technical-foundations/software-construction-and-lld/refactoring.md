---
title: "Refactoring"
description: "Concepts, resources, and practice for refactoring."
sidebar:
  order: 16
---

## Definition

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

- **Primary:** [Martin Fowler: Catalog of Refactorings](https://refactoring.com/catalog/) — Choose small behavior-preserving changes. <a class="resource-details" href="/start-here/resource-catalog/#refactoring-catalog" aria-label="Resource details for Martin Fowler: Catalog of Refactorings">Resource details</a>

## Practice

- Characterize a legacy function, then extract one responsibility without changing outputs.
- Replace a duplicated conditional in small steps and compare behavior after each step.
- Separate a bug fix from nearby cleanup so reviewers can assess each independently.

## Readiness check

Explain the preserved behavior and the evidence that makes each step safe.

## Related topics

[Cohesion and coupling](/technical-foundations/software-construction-and-lld/cohesion-and-coupling/) · [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/) · [Code review](/technical-foundations/software-construction-and-lld/code-review/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
