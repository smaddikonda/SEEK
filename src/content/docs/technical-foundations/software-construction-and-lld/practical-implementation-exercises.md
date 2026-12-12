---
title: "Practical implementation exercises"
description: "Concepts, resources, and practice for practical implementation exercises."
sidebar:
  order: 19
---

## Definition

Implementation exercises bring design reasoning into working code. They require translating requirements into contracts, state, tests, and failure behavior rather than stopping at a diagram.

Keep the initial scope small enough to finish. Then change one requirement to test whether the design’s boundaries are useful. Assess correctness and clarity before adding flexibility, concurrency, or infrastructure. The outcome is evidence of applied skill, not a claim of production experience.

## Why it matters

Checking whether design concepts survive implementation and realistic requirement changes.

## What to know

- [ ] Runnable scope and explicit assumptions
- [ ] Contracts, invariants, and lifecycle
- [ ] Tests for normal, boundary, and failure behavior
- [ ] Incremental changes and design tradeoffs
- [ ] Review and articulation of implementation decisions

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** the Software construction and low-level design track (design and testing topics).

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Google Engineering Practices: Code Review](https://google.github.io/eng-practices/review/) — Review design, functionality, complexity, tests, and clarity. <a class="resource-details" href="/start-here/resource-catalog/#review-google" aria-label="Resource details for Google Engineering Practices: Code Review">Resource details</a>
- **Complementary:** [Martin Fowler: Catalog of Refactorings](https://refactoring.com/catalog/) — Choose small behavior-preserving changes. <a class="resource-details" href="/start-here/resource-catalog/#refactoring-catalog" aria-label="Resource details for Martin Fowler: Catalog of Refactorings">Resource details</a>

## Practice

- Build an in-memory cache with expiry using an injected clock; define misses and invalid inputs.
- Build a notification dispatcher, then add a second provider and partial failures.
- Build a reservation workflow, then add cancellation and simultaneous callers with invariant checks.

## Readiness check

Demonstrate working behavior and explain how a changed requirement affected contracts, state, tests, and complexity.

## Related topics

[Requirements decomposition](/technical-foundations/software-construction-and-lld/requirements-decomposition/) · [State machines](/technical-foundations/software-construction-and-lld/state-machines/) · [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
