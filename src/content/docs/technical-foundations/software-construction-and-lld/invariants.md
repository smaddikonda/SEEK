---
title: "Invariants"
description: "Concepts, resources, and practice for invariants."
sidebar:
  order: 8
---

## Definition

An invariant is a property that must hold at defined points in a computation or object lifecycle. It makes the meaning of valid state explicit. Constructors establish validity, and operations preserve or restore it before the relevant boundary is crossed.

Specify when the property must hold; “always” can conceal temporary internal transitions. For shared state, the synchronization boundary must protect the entire invariant, not just individual fields. Invariants guide design, assertions, and tests.

## Why it matters

Turning correctness into explicit properties that implementations can preserve.

## What to know

- [ ] Object, loop, and representation invariants
- [ ] Preconditions and postconditions
- [ ] Construction and state transitions
- [ ] Atomic boundaries for compound state
- [ ] Assertions, property checks, and invalid-state prevention

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Basic program correctness.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [OpenJML Tutorial: Invariants](https://www.openjml.org/tutorial/Invariants) — State object validity before and after operations. <a class="resource-details" href="/start-here/resource-catalog/#invariants-jml" aria-label="Resource details for OpenJML Tutorial: Invariants">Resource details</a>

## Practice

- State and enforce the size and linkage invariants of a bounded queue.
- Write an invariant for a money transfer and identify the complete protected operation.
- Generate operation sequences against a model and check the invariant after each public call.

## Readiness check

State the property and its observation boundary, then explain why every operation preserves it.

## Related topics

[Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/) · [State machines](/technical-foundations/software-construction-and-lld/state-machines/) · [Thread safety](/technical-foundations/software-construction-and-lld/thread-safety/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
