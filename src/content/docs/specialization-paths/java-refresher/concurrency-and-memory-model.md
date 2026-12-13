---
title: "Java concurrency and memory visibility"
description: "A program may look correct in one run while losing updates or reading stale state in another."
sidebar:
  order: 10
---

## Definition

Java concurrency requires reasoning about shared-state invariants, atomicity, visibility, and ordering. Synchronization and happens-before relationships provide guarantees that timing assumptions and successful test runs cannot establish.

## Why it matters

A program may look correct in one run while losing updates or reading stale state in another.

## What to know

- [ ] Threads, shared state, races, and publication
- [ ] synchronized, locks, volatile, and happens-before
- [ ] Atomics versus compound invariants
- [ ] Concurrent collections and atomic per-key operations

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Short tutorial:** [Oracle tutorial: Memory consistency](https://docs.oracle.com/javase/tutorial/essential/concurrency/memconsist.html) — Read the small happens-before examples; syntax is from an older JDK.
- **Short tutorial:** [Oracle tutorial: Synchronized methods](https://docs.oracle.com/javase/tutorial/essential/concurrency/syncmeth.html) — Distinguish mutual exclusion from memory visibility.
- **Selected API examples:** [Java API: AtomicInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html) — Compare atomic updates with compound invariants.
- **Selected API examples:** [Java API: ReentrantLock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html) — Read try/finally release and lock semantics.
- **Selected API examples:** [Java API: ConcurrentHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html) — Select atomic per-key operations and visibility guarantees.
- **Selected API examples:** [Java API: Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html) — Select interruption and virtual-thread construction.
- **YouTube video:** [Jakob Jenkov: Java memory model](https://www.youtube.com/watch?v=LCSqZyjBwWA) — Compare thread-local values, shared objects, and visibility.
- **YouTube video:** [Jakob Jenkov: Race conditions](https://www.youtube.com/watch?v=RMR75VzYoos) — Trace non-atomic read/modify/write behavior.

## Practice

- Reproduce a lost update and repair the invariant.
- Explain why volatile does not make increment atomic.
- Compare a locked compound operation with a concurrent-map update.

## Readiness check

Identify the synchronization relationship that makes each shared-state access safe and demonstrate a race-resistant implementation.

## Related topics

[Executors, futures, and virtual threads](/specialization-paths/java-refresher/executors-and-virtual-threads/) · [Java object design and immutability](/specialization-paths/java-refresher/object-design-and-immutability/) · [JVM memory and diagnostics](/specialization-paths/java-refresher/jvm-diagnostics/)

[Back to Java refresher](/specialization-paths/java-refresher/)

_Resources reviewed: December 12, 2026._
