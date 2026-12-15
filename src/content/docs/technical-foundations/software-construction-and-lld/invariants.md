---
title: "Invariants"
description: "Turning correctness into explicit properties that implementations can preserve."
sidebar:
  order: 8
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · University reading:** [MIT Software Construction: Abstraction Functions and Representation Invariants](https://web.mit.edu/6.031/www/sp21/classes/11-abstraction-functions-rep-invariants/) — Work through rep invariants, abstraction functions, and representation exposure.
- **University reading:** [MIT Software Construction: Specifications](https://web.mit.edu/6.031/www/sp21/classes/06-specifications/) — Read preconditions, postconditions, exceptions, and specification strength.
- **Open book chapter:** [Rust Book: Defining an Enum](https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html) — Represent alternatives and optional values while avoiding contradictory fields.
- **Open book chapter:** [Cosmic Python: Aggregates and Consistency Boundaries](https://www.cosmicpython.com/book/chapter_07_aggregate.html) — Derive consistency boundaries from invariants, concurrency, and performance requirements.
- **University reading:** [MIT Software Construction: Locks and Synchronization](https://web.mit.edu/6.031/www/sp21/classes/22-locks/) — Protect compound invariants; examine lock ordering and deadlock.
- **Hands-on tutorial:** [Hypothesis: Quick Start Guide](https://hypothesis.readthedocs.io/en/latest/quickstart.html) — Generate boundary cases and express invariants; Python required.
- **YouTube conference talk:** [David Khourshid: Goodbye Slop; Welcome Determinism](https://www.youtube.com/watch?v=1rMgw0Q5MgY) — Watch the explicit email workflow, guards, and transition evaluation; transfer the modeling technique beyond agents.
- **YouTube conference talk:** [Richard Feldman: Making Impossible States Impossible](https://www.youtube.com/watch?v=IcgmSRJHu_8) — Replace contradictory flags with explicit alternatives; Elm examples illuminate domain invariants.

- **Reference:** [OpenJML Tutorial: Invariants](https://www.openjml.org/tutorial/Invariants) — State object validity before and after operations. <a class="resource-details" href="/start-here/resource-catalog/#invariants-jml" aria-label="Resource details for OpenJML Tutorial: Invariants">Resource details</a>

## Practice

- State and enforce the size and linkage invariants of a bounded queue.
- Write an invariant for a money transfer and identify the complete protected operation.
- Generate operation sequences against a model and check the invariant after each public call.

## Readiness check

State the property and its observation boundary, then explain why every operation preserves it.

## Related topics

- [Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/)
- [State machines](/technical-foundations/software-construction-and-lld/state-machines/)
- [Thread safety](/technical-foundations/software-construction-and-lld/thread-safety/)

- [Design by contract](/technical-foundations/object-oriented-design-and-design-patterns/design-by-contract/)
- [Object lifecycle, mutability and immutability](/technical-foundations/object-oriented-design-and-design-patterns/object-lifecycle-mutability-and-immutability/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
