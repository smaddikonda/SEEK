---
title: "Executors, futures, and virtual threads"
description: "Large thread counts cannot remove database limits, CPU limits, cancellation duties, or resource leaks."
sidebar:
  order: 11
---

## Definition

Executors separate task submission from execution policy. Futures and completion stages coordinate results and failures; virtual threads change the cost of blocking concurrency without creating unlimited downstream capacity.

## Why it matters

Large thread counts cannot remove database limits, CPU limits, cancellation duties, or resource leaks.

## What to know

- [ ] Pools, queues, bounded submission, and shutdown
- [ ] Future/completion-stage errors and execution contexts
- [ ] Interruption, deadlines, cancellation, and cleanup
- [ ] Virtual threads for blocking work; admission and resource limits

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected API examples:** [Java API: Executors](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/Executors.html) — Compare executor creation and workload control.
- **Selected API examples:** [Java API: CompletableFuture](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html) — Read composition, exceptions, and execution contexts.
- **Selected API examples:** [Java API: Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html) — Select interruption and virtual-thread construction.
- **Worked guide:** [Dev.java: Virtual threads](https://dev.java/learn/api/virtual-threads/) — Select blocking I/O, scheduling, and resource limits.
- **Selected API examples:** [Java API: ReentrantLock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html) — Read try/finally release and lock semantics.
- **Selected API examples:** [Java API: ConcurrentHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html) — Select atomic per-key operations and visibility guarantees.
- **YouTube video:** [Java: Virtual-thread deep dive](https://www.youtube.com/watch?v=6dpHdo-UnCg) — Compare concurrency with parallelism and resource limits; use current runtime guidance.
- **YouTube video:** [Jakob Jenkov: Java memory model](https://www.youtube.com/watch?v=LCSqZyjBwWA) — Compare thread-local values, shared objects, and visibility.

## Practice

- Run independent tasks with explicit timeout and shutdown.
- Cancel a blocked task and verify cleanup.
- Compare virtual and platform threads without increasing downstream concurrency.

## Readiness check

Demonstrate bounded work, propagated failures, cooperative cancellation, and an appropriate execution policy.

## Related topics

[Java concurrency and memory visibility](/specialization-paths/java-refresher/concurrency-and-memory-model/) · [Java generics and exceptions](/specialization-paths/java-refresher/generics-and-exceptions/) · [JVM memory and diagnostics](/specialization-paths/java-refresher/jvm-diagnostics/)

[Back to Java refresher](/specialization-paths/java-refresher/)

_Resources reviewed: December 12, 2026._
