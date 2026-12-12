---
title: "Concurrency APIs"
description: "Concepts, resources, and practice for concurrency apis."
sidebar:
  order: 11
---

## Definition

Concurrency APIs turn a language runtime’s execution and coordination mechanisms into usable abstractions. Executors, tasks, futures, channels, locks, and concurrent collections manage different aspects of execution; they are not interchangeable solutions.

Using an API correctly means understanding scheduling, ownership, error propagation, cancellation, waiting, and shutdown. Submitting work asynchronously does not guarantee parallel execution or bounded resource use. Library contracts matter at least as much as method names.

## Why it matters

Building concurrent workflows with controlled resource use and clear completion semantics.

## What to know

- [ ] Tasks, threads, executors, futures, and channels
- [ ] Bounded queues and concurrency limits
- [ ] Cancellation, deadlines, interruption, and shutdown
- [ ] Exceptions and completion aggregation
- [ ] Synchronization and memory-consistency guarantees

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** the Computer science and runtime fundamentals track (concurrency foundations).

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Hands-on article:** [Go Blog: Pipelines and Cancellation](https://go.dev/blog/pipelines) — Implement channels, fan-out/fan-in, cancellation, and bounded parallel work.
- **Hands-on documentation:** [Python: asyncio Task Groups and Tasks](https://docs.python.org/3/library/asyncio-task.html) — Read TaskGroup, cancellation, timeouts, and exception aggregation; Python-specific examples.
- **Short tutorial:** [Java Tutorials: Executors](https://docs.oracle.com/javase/tutorial/essential/concurrency/executors.html) — Read the Executor interfaces and thread-pool examples; check shutdown behavior in your runtime.
- **University reading:** [MIT Software Construction: Thread Safety](https://web.mit.edu/6.031/www/sp21/classes/21-thread-safety/) — Compare confinement, immutability, locks, and publication of shared state.
- **University reading:** [MIT Software Construction: Queues and Message-Passing](https://web.mit.edu/6.031/www/sp21/classes/23-queues/) — Build bounded producer–consumer coordination and reason about shutdown.
- **YouTube conference talk:** [Venkat Subramaniam: Structured Concurrency in Java](https://www.youtube.com/watch?v=m1tLl4DIwhk) — Compare executors with task lifetimes, cancellation, and completion; verify preview APIs against your JDK.
- **University reading:** [MIT Software Construction: Locks and Synchronization](https://web.mit.edu/6.031/www/sp21/classes/22-locks/) — Protect compound invariants; examine lock ordering and deadlock.
- **YouTube tutorial:** [Coding with John: Multithreading in Java Explained in 10 Minutes](https://www.youtube.com/watch?v=r_MbozD32eo) — Start with Thread and Runnable execution; use the readings for synchronization guarantees.

- **Reference:** [Java concurrent package specification](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/concurrent/package-summary.html) — Understand task execution, coordination, and shutdown. <a class="resource-details" href="/start-here/resource-catalog/#concurrent-java" aria-label="Resource details for Java concurrent package specification">Resource details</a>

## Practice

- Run a batch through a bounded executor and collect both successful and failed results.
- Cancel a running task and verify what stops, what remains pending, and what must be cleaned up.
- Shut down a worker pool while producers are active and define treatment of accepted work.

## Readiness check

Trace task lifecycle and failure propagation without leaking workers or assuming cancellation is immediate.

## Related topics

[Synchronization](/technical-foundations/cs-and-runtime-fundamentals/synchronization/) · [Synchronous and asynchronous io](/technical-foundations/cs-and-runtime-fundamentals/synchronous-and-asynchronous-io/) · [Thread safety](/technical-foundations/software-construction-and-lld/thread-safety/)

[Back to Programming language fluency](/technical-foundations/programming-language-fluency/)

_Resources reviewed: December 12, 2026._

