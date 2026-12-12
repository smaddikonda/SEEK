---
title: "Thread safety"
description: "Concepts, resources, and practice for thread safety."
sidebar:
  order: 14
---

## Definition

Thread safety is a contract about correct use of an abstraction by concurrent callers. It depends on its state, operations, synchronization, and interaction with callers. A thread-safe collection does not automatically make a compound business operation safe.

Choose a clear policy: immutable state, confinement, locking, atomic updates, or another documented coordination model. State which operations can run concurrently and what guarantees callers receive. Tests can expose defects but do not replace reasoning about invariants and memory visibility.

## Why it matters

Protecting compound behavior while keeping concurrent use understandable.

## What to know

- [ ] Shared state and thread confinement
- [ ] Immutable state and safe publication
- [ ] Atomicity of complete operations
- [ ] Lock policy, ordering, and visibility
- [ ] Iteration, callbacks, and external calls under locks

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** the Computer science and runtime fundamentals track (synchronization and visibility).

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Java concurrent package specification](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/concurrent/package-summary.html) — Understand task execution, coordination, and shutdown. <a class="resource-details" href="/start-here/resource-catalog/#concurrent-java" aria-label="Resource details for Java concurrent package specification">Resource details</a>

## Practice

- Make a check-then-update cache operation safe under simultaneous callers.
- Document a class’s synchronization policy and test a conflicting operation sequence.
- Remove an external callback from a critical section while preserving required ordering.

## Readiness check

Identify the protected invariant and synchronization boundary, and explain remaining liveness risks.

## Related topics

[Synchronization](/technical-foundations/cs-and-runtime-fundamentals/synchronization/) · [Memory visibility](/technical-foundations/cs-and-runtime-fundamentals/memory-visibility/) · [Invariants](/technical-foundations/software-construction-and-lld/invariants/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
