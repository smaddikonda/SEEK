---
title: "Requirements decomposition"
description: "Concepts, resources, and practice for requirements decomposition."
sidebar:
  order: 1
---

## Definition

Requirements decomposition turns a broad outcome into observable behaviors, constraints, examples, and manageable implementation slices. It separates what a user needs from assumptions about how to build it.

Good decomposition exposes uncertainty early: actors, failure paths, exclusions, acceptance criteria, and non-functional needs should be explicit. Small slices should still deliver coherent behavior rather than merely divide work into technical layers.

## Why it matters

Choosing the right problem and making progress reviewable before implementation expands.

## What to know

- [ ] Actors, goals, scope, and exclusions
- [ ] Functional behavior versus quality constraints
- [ ] Examples, boundary cases, and acceptance criteria
- [ ] Dependencies, assumptions, and unresolved questions
- [ ] Vertical slices and incremental delivery

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic product and programming context.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Cucumber: Behaviour-Driven Development](https://cucumber.io/docs/bdd/) — Turn uncertainty into examples and acceptance criteria. <a class="resource-details" href="/start-here/resource-catalog/#req-bdd" aria-label="Resource details for Cucumber: Behaviour-Driven Development">Resource details</a>

## Practice

- Decompose a reservation feature into success, conflict, cancellation, and expiry scenarios.
- Turn an ambiguous request such as “fast search” into measurable acceptance criteria.
- Choose a first deliverable that tests the riskiest assumption without building the whole workflow.

## Readiness check

Distinguish requirements from design choices and explain how each slice can be accepted or rejected.

## Related topics

[Domain modeling](/technical-foundations/software-construction-and-lld/domain-modeling/) · [State machines](/technical-foundations/software-construction-and-lld/state-machines/) · [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
