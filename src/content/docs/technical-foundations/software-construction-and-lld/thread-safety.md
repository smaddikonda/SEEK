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

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **University reading:** [MIT Software Construction: Thread Safety](https://web.mit.edu/6.031/www/sp21/classes/21-thread-safety/) — Compare confinement, immutability, locks, and publication of shared state.
- **University reading:** [MIT Software Construction: Concurrency](https://web.mit.edu/6.031/www/sp21/classes/20-concurrency/) — Trace interleavings, races, and concurrent execution before choosing an API.
- **University reading:** [MIT Software Construction: Locks and Synchronization](https://web.mit.edu/6.031/www/sp21/classes/22-locks/) — Protect compound invariants; examine lock ordering and deadlock.
- **University reading:** [MIT Software Construction: Queues and Message-Passing](https://web.mit.edu/6.031/www/sp21/classes/23-queues/) — Build bounded producer–consumer coordination and reason about shutdown.
- **Short tutorial:** [Java Tutorials: A Strategy for Defining Immutable Objects](https://docs.oracle.com/javase/tutorial/essential/concurrency/imstrat.html) — Study final fields, defensive copies, and constructor escape; older syntax, lasting principles.
- **Hands-on article:** [Go Blog: Pipelines and Cancellation](https://go.dev/blog/pipelines) — Implement channels, fan-out/fan-in, cancellation, and bounded parallel work.
- **YouTube conference talk:** [Venkat Subramaniam: Structured Concurrency in Java](https://www.youtube.com/watch?v=m1tLl4DIwhk) — Compare executors with task lifetimes, cancellation, and completion; verify preview APIs against your JDK.
- **YouTube tutorial:** [Coding with John: Multithreading in Java Explained in 10 Minutes](https://www.youtube.com/watch?v=r_MbozD32eo) — Start with Thread and Runnable execution; use the readings for synchronization guarantees.

- **Reference:** [Java concurrent package specification](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/concurrent/package-summary.html) — Understand task execution, coordination, and shutdown. <a class="resource-details" href="/start-here/resource-catalog/#concurrent-java" aria-label="Resource details for Java concurrent package specification">Resource details</a>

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

