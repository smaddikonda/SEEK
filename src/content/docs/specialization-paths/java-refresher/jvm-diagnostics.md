---
title: "JVM memory and diagnostics"
description: "An apparent memory leak, blocked thread, and CPU bottleneck require different fixes."
sidebar:
  order: 12
---

## Definition

JVM diagnostics connects observed latency, CPU, allocation, garbage collection, and thread behavior to evidence. Heap/stack models help interpretation, but optimization should follow representative measurements rather than collector folklore.

## Why it matters

An apparent memory leak, blocked thread, and CPU bottleneck require different fixes.

## What to know

- [ ] Heap, stack, reachability, allocation, and GC
- [ ] Thread dumps, blocked states, and deadlock clues
- [ ] JFR recordings, event context, and profiling overhead
- [ ] Retained memory versus allocation rate and workload bounds

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked guide:** [Dev.java: Flight Recorder](https://dev.java/learn/jvm/monitoring-troubleshooting/jfr/) — Record one workload and inspect useful events.
- **Worked guide:** [Dev.java: Monitoring tools](https://dev.java/learn/jvm/monitoring-troubleshooting/monitoring/) — Select thread, heap, and runtime observation tools.
- **Worked guide:** [Dev.java: Troubleshooting](https://dev.java/learn/jvm/monitoring-troubleshooting/troubleshooting/) — Follow symptom-driven JVM diagnosis.
- **Selected API examples:** [Java API: Thread](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html) — Select interruption and virtual-thread construction.
- **Selected API examples:** [Java API: Object equality and hashing](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html) — Read equals/hashCode contracts and their relationship.
- **Selected API examples:** [Java API: Collections](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collections.html) — Select sort, binarySearch, and wrappers.
- **YouTube video:** [Java: Principles of memory management](https://www.youtube.com/watch?v=xr73mR7ii9M) — Select reachability, allocation, and collector tradeoffs.
- **YouTube video:** [Java: Flight Recorder profiling](https://www.youtube.com/watch?v=vu0XEBplqpg) — Follow a profiling/troubleshooting workflow.

## Practice

- Record a slow workload and identify its dominant cost.
- Inspect a blocked thread rather than guessing from latency.
- Separate retained-object growth from normal allocation churn.

## Readiness check

Present trace or recording evidence linking a symptom to a specific cause and a measured repair.

## Related topics

[Java testing and tooling](/specialization-paths/java-refresher/testing-and-tooling/) · [Java collections and complexity](/specialization-paths/java-refresher/collections-and-complexity/) · [Java concurrency and memory visibility](/specialization-paths/java-refresher/concurrency-and-memory-model/)

[Back to Java refresher](/specialization-paths/java-refresher/)

_Resources reviewed: December 12, 2026._
