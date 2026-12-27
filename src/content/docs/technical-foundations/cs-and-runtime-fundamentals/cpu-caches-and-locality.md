---
title: "CPU caches, memory hierarchy, and locality"
description: "Explain latency differences caused by access patterns and cache-line behavior."
sidebar:
  order: 17
---

## What it is

Processors use several levels of cache between execution units and main memory. Caches transfer data in lines; spatial locality uses adjacent data, while temporal locality reuses recently accessed data. A miss can require a slower lookup, and shared-memory protocols maintain coherence between processors.

Cache coherence does not make every compound operation atomic. False sharing can cause contention when independent data occupies the same cache line. Confirm suspected cache effects using controlled measurements and appropriate hardware counters.

## Why it matters

Explain latency differences caused by access patterns and cache-line behavior.

## What to know

- [ ] Registers, L1/L2/L3 caches, RAM, and latency versus bandwidth
- [ ] Cache lines; spatial and temporal locality; hits and misses
- [ ] Associativity, replacement, and working-set size
- [ ] Coherence and false sharing across cores
- [ ] Memory access benchmarks and hardware-counter caveats

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** CPU architecture; arrays and memory.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · course notes:** [Cornell CS 3410: Caches](https://www.cs.cornell.edu/courses/cs3410/2026sp/notes/caches.html) — Review cache lines, associativity, hits and misses, and locality.
- **Watch · YouTube:** [Computerphile: How CPU Memory & Caches Work](https://www.youtube.com/watch?v=SAk-6gVkio0) — Connect the cache hierarchy and locality to memory latency.
- **Watch · YouTube:** [Brendan Gregg: Visualizing Performance with Flame Graphs](https://www.youtube.com/watch?v=D53T1Ejig1Q) — Use CPU sampling as a starting point; distinguish a hot instruction path from a cache diagnosis.
- **Read · sample chapter:** [CS:APP: The Memory Hierarchy](https://csapp.cs.cmu.edu/2e/ch6-preview.pdf) — Focus on storage hierarchy and locality.
- **Read · course notes:** [Cornell CS 5220: Single-core performance](https://www.cs.cornell.edu/courses/cs5220/2024fa/slides/03-single-core.html) — Connect processor behavior with bandwidth, locality, and instruction-level parallelism.
- **Read · guide:** [Linux kernel guide: False sharing](https://www.kernel.org/doc/html/latest/kernel-hacking/false-sharing.html) — Study cache-line contention, symptoms, and evidence.
- **Read · guide:** [Brendan Gregg: Linux perf examples](https://www.brendangregg.com/perf.html) — Read hardware event and sampling examples; check platform support.
- **Read · guide:** [Brendan Gregg: CPU Utilization is Wrong](https://www.brendangregg.com/blog/2017-05-09/cpu-utilization-is-wrong.html) — Understand why CPU time can include stalls and why instructions matter.

## Practice

- Benchmark sequential and scattered access over increasing array sizes; control warm-up and compare access patterns.
- Reason about two threads updating different adjacent values; propose evidence of false sharing rather than assuming it.

## Readiness check

Explain why equal algorithmic complexity can yield different runtime and identify a measurement that could support a locality hypothesis.

## Related topics

- [CPU architecture and instruction execution](/technical-foundations/cs-and-runtime-fundamentals/cpu-architecture/)
- [Memory visibility](/technical-foundations/cs-and-runtime-fundamentals/memory-visibility/)
- [CPU and memory bottlenecks](/technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)
