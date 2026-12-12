---
title: "Garbage collection"
description: "A field guide to garbage collection."
sidebar:
  order: 11
---

## Definition

Garbage collection automatically reclaims memory that a managed runtime determines is no longer reachable through its reference structure. Reachability is different from usefulness: an unwanted object can remain alive because application code still retains a reference to it.

Collectors make tradeoffs among pause time, throughput, CPU work, and memory overhead. Some work can happen concurrently with the application, but the exact pauses, generations, barriers, and tuning controls depend on the runtime and collector.

Collection does not manage every resource or explain all process memory. Native allocations, thread stacks, mapped files, and runtime metadata can sit outside the managed heap. Investigate allocation rate and retained live data before changing heap limits or collector settings, and compare results under a representative workload.

## Why it matters

Explaining pause-related latency, retained-memory growth, and runtime capacity.

## What to know

- [ ] Reachability, roots, and retained references
- [ ] Marking, sweeping, copying, and compaction concepts
- [ ] Generational behavior; stop-the-world versus concurrent work
- [ ] Allocation rate, live set, pause time, and throughput
- [ ] Heap versus process memory; resource cleanup beyond GC

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Stack and heap; virtual memory.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

Start with the shortest explanation that addresses your gap. The videos and readings offer complementary routes; advanced talks and full API references are optional after the introductory examples. Java, Node.js, Go, and Linux illustrate particular implementations.

- **Watch · YouTube:** [Computerphile: Garbage Collection — Mark & Sweep](https://www.youtube.com/watch?v=c32zXYAK7CI) — Trace reachability and reclamation; distinguish unreachable objects from objects merely out of local scope.
- **Watch · YouTube:** [Merlin Wellington: Garbage Collection Strategies](https://www.youtube.com/watch?v=D7vKNZQ8wR4) — Compare marking, compaction, copying, and the generational hypothesis. Collector implementations differ in which work pauses application threads.
- **Read · guide:** [Go: A Guide to the Go Garbage Collector](https://go.dev/doc/gc-guide) — Read the GC cycle and cost-model sections; separate allocation rate, live heap, CPU work, and memory goals.
- **Read · illustrated engineering article:** [V8: Trash talk — the Orinoco garbage collector](https://v8.dev/blog/trash-talk) — Use the diagrams to compare young/old generations, parallel/concurrent work, and compaction.
- **Read · guide:** [Node.js: Tracing garbage collection](https://nodejs.org/en/learn/diagnostics/memory/using-gc-traces) — Collect a short GC trace and relate pause duration and heap sizes to a controlled workload.
- **Read · guide:** [Node.js: Understanding and Tuning Memory](https://nodejs.org/en/learn/diagnostics/memory/understanding-and-tuning-memory) — Compare heap usage with RSS and external allocations before changing memory flags.
- **Read · guide:** [Python: gc — Garbage Collector interface](https://docs.python.org/3/library/gc.html) — Read the introduction and get_stats example; contrast CPython reference counting and cycle detection with tracing collectors.
- **Optional reference:** [HotSpot Garbage Collection Tuning Guide](https://docs.oracle.com/en/java/javase/25/gctuning/index.html) — Collector goals and the evidence needed before tuning. <a class="resource-details" href="/start-here/resource-catalog/#gc" aria-label="Resource details for HotSpot Garbage Collection Tuning Guide">Resource details</a>

## Practice

- Compare a local workload that creates short-lived objects with one that retains objects in an unbounded collection. Observe heap behavior and collection activity without treating the tool’s sampling as exact.
- Inspect growing retained data and identify the reference path that keeps it reachable.
- Compare two heap configurations under equivalent load and explain changes in latency, throughput, and memory use.

## Readiness check

Distinguish high allocation from growing retained data. Explain why a larger heap can change symptoms without fixing retention, and name the evidence needed before tuning.

## Related topics

[Stack and heap](/technical-foundations/cs-and-runtime-fundamentals/stack-and-heap/) · [Virtual memory](/technical-foundations/cs-and-runtime-fundamentals/virtual-memory/) · [Profiling](/technical-foundations/cs-and-runtime-fundamentals/profiling/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._

