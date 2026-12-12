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

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Open book chapter:** [Cosmic Python: Domain Modeling](https://www.cosmicpython.com/book/chapter_01_domain_model.html) — Build entities, value objects, and business behavior from a concrete allocation problem.
- **Open book chapter:** [Cosmic Python: Repository Pattern](https://www.cosmicpython.com/book/chapter_02_repository.html) — Separate domain behavior from storage through a focused interface.
- **Open book chapter:** [Game Programming Patterns: Command](https://gameprogrammingpatterns.com/command.html) — Represent operations as values; compare callbacks, undo, and queueing.
- **Open book chapter:** [Game Programming Patterns: State](https://gameprogrammingpatterns.com/state.html) — Replace fragile flag combinations with states, transitions, and explicit entry behavior.
- **Hands-on tutorial:** [Hypothesis: Quick Start Guide](https://hypothesis.readthedocs.io/en/latest/quickstart.html) — Generate boundary cases and express invariants; Python required.
- **YouTube conference talk:** [Ian Cooper: TDD Revisited](https://www.youtube.com/watch?v=vOO3hulIcsY) — Focus on developer tests and test principles; compare behavior tests with tests coupled to classes.
- **YouTube interview:** [Thoughtworks: Refactoring — A Conversation with Martin Fowler](https://www.youtube.com/watch?v=gcSh-yXaXVs) — Hear the author explain small behavior-preserving changes and language-independent refactoring.

- **Reference:** [Google Engineering Practices: Code Review](https://google.github.io/eng-practices/review/) — Review design, functionality, complexity, tests, and clarity. <a class="resource-details" href="/start-here/resource-catalog/#review-google" aria-label="Resource details for Google Engineering Practices: Code Review">Resource details</a>
- **Further reading:** [Martin Fowler: Catalog of Refactorings](https://refactoring.com/catalog/) — Choose small behavior-preserving changes. <a class="resource-details" href="/start-here/resource-catalog/#refactoring-catalog" aria-label="Resource details for Martin Fowler: Catalog of Refactorings">Resource details</a>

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

