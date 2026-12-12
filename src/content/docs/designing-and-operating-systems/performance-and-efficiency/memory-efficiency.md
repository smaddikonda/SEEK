---
title: "Memory efficiency"
description: "A field guide to Memory efficiency."
sidebar:
  order: 14
---

## Definition

Memory efficiency concerns how much memory useful work requires and how allocation, retention, layout, and access patterns affect performance. Heap size, resident memory, live objects, allocation rate, and native or off-heap memory are distinct measurements.

Reducing object count can lower allocation or GC cost, while larger caches and buffers may reduce I/O but retain more data. Streaming and bounded batching can prevent full-dataset materialization. Pooling objects can introduce retention or concurrency costs and should be measured rather than assumed beneficial. Account for container limits, memory pressure, and privacy risks in heap dumps used for diagnosis.

## Why it matters

Memory choices influence latency, capacity, crash behavior, and the cost per unit of work.

## What to know

- [ ] Heap/RSS/live set/allocation/native memory and container limits
- [ ] Object overhead, representations, locality, copies, and temporary allocations
- [ ] GC, retention/leaks, fragmentation, paging, and pressure
- [ ] Streaming, bounded buffers, batching, caching, and pooling tradeoffs
- [ ] Heap/allocation profiles, safe artifacts, workload measurement, and correctness

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Heap and garbage collection; profiling.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [ByteByteGo: How the Garbage Collector Works in Java, Python, and Go](https://www.youtube.com/watch?v=3Kqal7QaCCM) — A short visual introduction to reachability and collector tradeoffs.
- **Video:** [Brendan Gregg: Visualizing Performance with Flame Graphs](https://www.youtube.com/watch?v=D53T1Ejig1Q) — Focus on interpreting stack widths, symbols, and off-CPU variants.

- **Tutorial guide:** [Go: A Guide to the Go Garbage Collector](https://go.dev/doc/gc-guide) — Focus on heap growth, GC CPU, memory limits, and the latency/space tradeoff.
- **Practical guide:** [Go: Diagnostics](https://go.dev/doc/diagnostics) — Start with profiling and tracing and select CPU, heap, or blocking evidence.
- **Practical tutorial:** [Node.js: Don’t Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) — Identify expensive callbacks, worker-pool contention, and partitioning CPU work.
- **Focused documentation:** [Redis: Key eviction](https://redis.io/docs/latest/develop/reference/eviction/) — Compare eviction policies and memory limits.

- **Primary:** [Node.js: Understanding and Tuning Memory](https://nodejs.org/en/learn/diagnostics/memory/understanding-and-tuning-memory) — A concrete runtime example of heap, resident memory, allocation, garbage collection, and diagnostics; configuration and collection behavior depend on Node.js/V8 version. <a class="resource-details" href="/start-here/resource-catalog/#pse-memory-doc" aria-label="Resource details for Node.js: Understanding and Tuning Memory">Resource details</a>
- **Complementary:** [OpenJDK: JDK Flight Recorder](https://openjdk.org/jeps/328) — Read the design and event-recording model; use the installed JDK's tooling documentation for current commands and event support. <a class="resource-details" href="/start-here/resource-catalog/#pse-jfr" aria-label="Resource details for OpenJDK: JDK Flight Recorder">Resource details</a>

## Practice

- Process a large dataset using full materialization and streaming; compare peak memory, allocations, latency, and results.
- Diagnose growing memory by distinguishing retained live data, allocation churn, and native consumption.
- Evaluate a compact representation or reduced copying and verify GC, CPU, and end-to-end effects rather than memory alone.

## Readiness check

Explain measured memory growth or pressure and validate an optimization with bounded resource use and equivalent results.

## Related topics

[Profiling](/designing-and-operating-systems/performance-and-efficiency/profiling/) · [Batching](/designing-and-operating-systems/performance-and-efficiency/batching/) · [Caching](/designing-and-operating-systems/performance-and-efficiency/caching/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._

