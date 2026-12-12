---
title: "Deadlocks"
description: "A field guide to deadlocks."
sidebar:
  order: 6
---

## Definition

Deadlock occurs when work cannot progress because participants wait on resources or events that depend on one another. A familiar example is two threads acquiring two locks in opposite order. Dependencies can also involve bounded executors, connections, or callbacks rather than explicit locks.

For classic resource deadlock, analyze mutual exclusion, holding resources while waiting, lack of forced resource removal, and circular wait. Prevention changes the acquisition protocol; diagnosis reconstructs the actual dependency cycle.

Distinguish deadlock from starvation, where work repeatedly loses access, and livelock, where participants keep acting without accomplishing useful progress. A timeout can bound waiting but does not by itself repair an unsafe protocol or release partially acquired resources correctly.

## Why it matters

Diagnosing hangs and preventing circular dependencies in concurrent code.

## What to know

- [ ] Wait-for graphs and circular dependencies
- [ ] Classic necessary conditions for resource deadlock
- [ ] Global lock ordering and avoiding nested acquisition
- [ ] Timeouts, cancellation, cleanup, and safe retry
- [ ] Executor exhaustion; starvation versus livelock versus deadlock
- [ ] Thread dumps and repeated observations of blocked work

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Synchronization.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

Start with the shortest explanation that addresses your gap. The videos and readings offer complementary routes; advanced talks and full API references are optional after the introductory examples. Java, Node.js, Go, and Linux illustrate particular implementations.

- **Watch · YouTube:** [Neso Academy: The Dining Philosophers Problem](https://www.youtube.com/watch?v=FYUi-u7UWgw) — Draw the resource cycle and compare semaphore-based and asymmetric remedies.
- **Watch · YouTube:** [Computerphile: Race Conditions on a Human Scale](https://www.youtube.com/watch?v=W0jPTqIo5oE) — Use the human-scale examples to distinguish shared-state races from progress failures such as deadlock.
- **Read · guide:** [Oracle Java tutorial: Deadlock](https://docs.oracle.com/javase/tutorial/essential/concurrency/deadlock.html) — Draw the lock acquisition graph for the short Alphonse/Gaston example.
- **Read · guide:** [Oracle Java tutorial: Starvation and Livelock](https://docs.oracle.com/javase/tutorial/essential/concurrency/starvelive.html) — Distinguish lack of progress caused by unfair access from threads repeatedly reacting to one another.
- **Read · guide:** [Python: concurrent.futures](https://docs.python.org/3/library/concurrent.futures.html) — Read Executor objects and ThreadPoolExecutor examples, especially the examples of futures waiting on one another.
- **Reference · diagnostic API:** [Java ThreadMXBean: findDeadlockedThreads](https://docs.oracle.com/en/java/javase/25/docs/api/java.management/java/lang/management/ThreadMXBean.html#findDeadlockedThreads()) — Read the specific method contract and its limits; contrast monitor/synchronizer cycles with executor starvation.
- **Read · guide:** [Oracle Java tutorial: Guarded Blocks](https://docs.oracle.com/javase/tutorial/essential/concurrency/guardmeth.html) — Read the while-loop predicate and wait/notify example; reason about spurious wake-ups and missed conditions.
- **Further reading:** [OSTEP: Common Concurrency Problems](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf) — Deadlock conditions and concurrency failure patterns. <a class="resource-details" href="/start-here/resource-catalog/#concurrency-bugs" aria-label="Resource details for OSTEP: Common Concurrency Problems">Resource details</a>

## Practice

- In a local program, deliberately acquire two locks in opposite order and capture thread stacks. Draw the dependency cycle, then fix the acquisition order.
- Create an executor scenario in which workers wait for tasks queued to the same exhausted pool. Propose a safer dependency structure.
- Compare a deadlock, livelock, and starvation scenario, including what repeated observations would reveal.

## Readiness check

Use evidence to distinguish a deadlock from slow work. Explain why your fix breaks the cycle and what happens when acquisition is interrupted or times out.

## Related topics

[Synchronization](/technical-foundations/cs-and-runtime-fundamentals/synchronization/) · [Scheduling](/technical-foundations/cs-and-runtime-fundamentals/scheduling/) · [Debugging](/technical-foundations/cs-and-runtime-fundamentals/debugging/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._

