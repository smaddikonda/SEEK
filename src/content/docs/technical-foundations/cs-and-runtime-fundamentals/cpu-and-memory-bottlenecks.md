---
title: "CPU and memory bottlenecks"
description: "Choosing optimizations and capacity changes based on evidence rather than utilization alone."
sidebar:
  order: 13
---

## What it is

A bottleneck is a constrained resource or dependency that limits useful work for a workload. CPU saturation, memory capacity pressure, memory-access latency, and memory bandwidth are distinct constraints and need different evidence.

High CPU utilization can indicate useful computation, contention, or runtime overhead. Low total utilization can hide one saturated core or time spent waiting. A workload can also slow down because data is poorly localized, pages are faulted in, or memory limits force reclamation.

Measure symptoms alongside throughput, latency, and workload shape. Identify where time is spent or stalled, make a specific hypothesis, and change one relevant factor. Improving a non-limiting resource may leave performance unchanged or move the bottleneck somewhere else.

## Why it matters

Choosing optimizations and capacity changes based on evidence rather than utilization alone.

## What to know

- [ ] Per-core CPU saturation; runnable queues and throttling
- [ ] Cache locality, cache misses, and false sharing
- [ ] Memory latency, bandwidth, allocation rate, and resident size
- [ ] Page faults, memory pressure, swapping, and limits
- [ ] Useful work versus contention, GC, and waiting
- [ ] Before/after comparisons under equivalent load

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Scheduling; virtual memory; profiling basics.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Read · diagnostic method:** [Brendan Gregg: The USE Method](https://www.brendangregg.com/usemethod.html) — Inspect utilization, saturation, and errors per resource; use the checklist to form a falsifiable bottleneck hypothesis.
- **Watch · YouTube:** [Computerphile: How CPU Memory & Caches Work](https://www.youtube.com/watch?v=SAk-6gVkio0) — Focus on cache lines, locality, and the latency gap between caches and RAM.
- **Watch · YouTube:** [Brendan Gregg: Visualizing Performance with Flame Graphs](https://www.youtube.com/watch?v=D53T1Ejig1Q) — Read width and stack ancestry; sample the CPU and off-CPU examples rather than assuming width means latency.
- **Read · original article:** [Brendan Gregg: CPU Utilization is Wrong](https://www.brendangregg.com/blog/2017-05-09/cpu-utilization-is-wrong.html) — Distinguish cycles doing useful work from cycles stalled on memory.
- **Explore · diagnostic walkthrough:** [Brendan Gregg: Linux Performance Analysis in 60,000 Milliseconds](https://www.brendangregg.com/Articles/Netflix_Linux_Perf_Analysis_60s.pdf) — Walk through vmstat, mpstat, pidstat, iostat, and free; explain the evidence from each command.
- **Explore · tool tutorial:** [Brendan Gregg: Linux perf Examples](https://www.brendangregg.com/perf.html) — Choose CPU sampling and hardware-counter examples only; treat the rest as optional reference.
- **Read · original experiments:** [Linux kernel guide: False Sharing](https://www.kernel.org/doc/html/latest/kernel-hacking/false-sharing.html) — Read the opening cache-line example and mitigation section; distinguish atomic correctness from scalability.
- **Further reading:** [Linux: Pressure Stall Information](https://www.kernel.org/doc/html/latest/accounting/psi.html) — Distinguishing CPU, memory, and I/O resource stalls. <a class="resource-details" href="/start-here/resource-catalog/#pressure" aria-label="Resource details for Linux: Pressure Stall Information">Resource details</a>

## Practice

- Compare sequential and scattered access over the same data, then vary working-set size. Record elapsed time and available CPU/memory observations; separate measurements from explanations you cannot yet verify.
- Diagnose a single saturated worker hidden by low aggregate CPU utilization; propose a discriminating measurement.
- Compare memory-capacity pressure with poor cache locality and explain why adding RAM may help only one case.

## Readiness check

Offer competing explanations for a latency spike and choose measurements that distinguish them. Explain why adding CPU or RAM might not address the observed constraint.

## Related topics

- [CPU architecture and instruction execution](/technical-foundations/cs-and-runtime-fundamentals/cpu-architecture/)
- [CPU caches, memory hierarchy, and locality](/technical-foundations/cs-and-runtime-fundamentals/cpu-caches-and-locality/)
- [Virtual memory](/technical-foundations/cs-and-runtime-fundamentals/virtual-memory/)
- [Scheduling](/technical-foundations/cs-and-runtime-fundamentals/scheduling/)
- [Profiling](/technical-foundations/cs-and-runtime-fundamentals/profiling/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)
