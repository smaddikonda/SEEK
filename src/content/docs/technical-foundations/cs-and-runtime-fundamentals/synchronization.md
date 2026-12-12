---
title: "Synchronization"
description: "A field guide to synchronization."
sidebar:
  order: 5
---

## Definition

Synchronization coordinates access and ordering among concurrent execution flows. It protects invariants when multiple operations must behave as one unit and provides mechanisms for waiting until a condition becomes true.

A lock can guard a critical section. A condition variable lets a thread wait while releasing an associated lock, then recheck the condition after waking. Semaphores and higher-level concurrent structures serve different coordination needs. Selecting a primitive requires stating the invariant and the allowed state transitions first.

Mutual exclusion alone does not guarantee a correct design: every relevant access must follow the protocol, and waiting or calling external code while holding a lock can create liveness and performance problems. Prefer reducing shared mutable state when that makes the reasoning simpler.

## Why it matters

Preventing data races and preserving multi-step invariants without unnecessary contention.

## What to know

- [ ] Critical sections, data races, and race conditions
- [ ] Mutexes, monitors, semaphores, and condition variables
- [ ] Predicate loops, notification, and missed-signal risks
- [ ] Lock scope, granularity, contention, and ownership
- [ ] Concurrent collections, immutability, and message passing

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Processes and threads.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

Start with the shortest explanation that addresses your gap. The videos and readings offer complementary routes; advanced talks and full API references are optional after the introductory examples. Java, Node.js, Go, and Linux illustrate particular implementations.

- **Watch · YouTube:** [Computerphile: Race Conditions on a Human Scale](https://www.youtube.com/watch?v=W0jPTqIo5oE) — Use the human-scale examples to distinguish shared-state races from progress failures such as deadlock.
- **Watch · YouTube:** [Computerphile: Atomic Operations](https://www.youtube.com/watch?v=BHOw09O3ZsI) — Trace atomic increments and ticket locks; consider fairness and contention costs.
- **Read · guide:** [Oracle Java tutorial: Synchronized Methods](https://docs.oracle.com/javase/tutorial/essential/concurrency/syncmeth.html) — Follow mutual exclusion and visibility guarantees with a minimal Java class.
- **Read · guide:** [Oracle Java tutorial: Guarded Blocks](https://docs.oracle.com/javase/tutorial/essential/concurrency/guardmeth.html) — Read the while-loop predicate and wait/notify example; reason about spurious wake-ups and missed conditions.
- **Read · book chapter:** [OSTEP: Semaphores](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf) — Select binary semaphores and bounded-buffer examples; compare signaling with ownership-based locks.
- **Read · guide:** [Oracle Java tutorial: Immutable Objects](https://docs.oracle.com/javase/tutorial/essential/concurrency/immutable.html) — Study why immutability reduces shared-state coordination; publication still needs a valid guarantee.
- **Read · guide:** [Clang: ThreadSanitizer](https://clang.llvm.org/docs/ThreadSanitizer.html) — Run the short data-race example and understand overhead and coverage limits; timing-sensitive bugs may change under instrumentation.
- **Further reading:** [OSTEP: Locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf) — Mutual exclusion and lock implementation tradeoffs. <a class="resource-details" href="/start-here/resource-catalog/#locks" aria-label="Resource details for OSTEP: Locks">Resource details</a>
- **Further reading:** [OSTEP: Condition Variables](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf) — Waiting predicates and producer–consumer coordination. <a class="resource-details" href="/start-here/resource-catalog/#conditions" aria-label="Resource details for OSTEP: Condition Variables">Resource details</a>

## Practice

- Implement a bounded producer–consumer queue using a lock and condition variables. Handle full and empty states, multiple producers, and shutdown; explain each waiting predicate.
- Implement a shared counter with a lock, then extend it to a multi-field invariant and review the lock scope.
- Review a callback invoked while holding a lock and redesign it to avoid unbounded waiting or reentrant surprises.

## Readiness check

State the queue invariant, identify its synchronization boundary, and explain why waiting uses a predicate loop. Show how shutdown avoids leaving threads waiting forever.

## Related topics

[Deadlocks](/technical-foundations/cs-and-runtime-fundamentals/deadlocks/) · [Atomics](/technical-foundations/cs-and-runtime-fundamentals/atomics/) · [Memory visibility](/technical-foundations/cs-and-runtime-fundamentals/memory-visibility/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._

