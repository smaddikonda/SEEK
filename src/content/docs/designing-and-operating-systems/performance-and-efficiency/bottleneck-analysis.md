---
title: "Bottleneck analysis"
description: "A field guide to Bottleneck analysis."
sidebar:
  order: 6
---

## Definition

Bottleneck analysis identifies the resource or dependency that currently limits useful performance. It begins with a reproducible symptom and an operation boundary, then uses measurements to test where work is spent or waiting. The slowest-looking component is not necessarily the capacity-limiting one.

CPU samples, traces, queue metrics, storage activity, allocation, and lock waits answer different questions. Optimizing a small fraction of total work has a bounded end-to-end benefit, and removing one bottleneck can reveal another. Change one justified variable, verify correctness, compare representative workloads, and record whether the expected mechanism actually improved.

## Why it matters

Evidence-driven diagnosis avoids tuning an irrelevant component or shifting cost without improving users' experience.

## What to know

- [ ] Symptom, boundary, workload, baseline, and falsifiable hypotheses
- [ ] CPU versus off-CPU time; I/O, locks, pools, allocation, and downstream waits
- [ ] Critical path, service demand, throughput ceilings, and Amdahl-style bounds
- [ ] USE and profiling/tracing evidence; correlation versus causation
- [ ] Controlled intervention, regression checks, new bottlenecks, and stopping criteria

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Utilization; profiling; latency measurement.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [Brendan Gregg: Linux Systems Performance](https://www.youtube.com/watch?v=fhBHvsi0Ql0) — Use the resource-analysis and tooling segments; a long tutorial to consult selectively.
- **Video:** [Brendan Gregg: Visualizing Performance with Flame Graphs](https://www.youtube.com/watch?v=D53T1Ejig1Q) — Focus on interpreting stack widths, symbols, and off-CPU variants.

- **Short article:** [Brendan Gregg: CPU Utilization is Wrong](https://www.brendangregg.com/blog/2017-05-09/cpu-utilization-is-wrong.html) — Separate busy time from instruction progress and memory stalls.
- **Practical tutorial:** [Brendan Gregg: Off-CPU Analysis](https://www.brendangregg.com/offcpuanalysis.html) — Attribute blocking time to stacks and distinguish it from CPU work.
- **Worked tutorial:** [PostgreSQL: Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) — Compare estimated versus actual rows and buffer/I/O evidence.
- **Practical tutorial:** [Node.js: Don’t Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) — Identify expensive callbacks, worker-pool contention, and partitioning CPU work.

- **Primary:** [Brendan Gregg: The USE Method](https://www.brendangregg.com/usemethod.html) — Apply utilization, saturation, and errors to a resource inventory; interpret each counter's units and denominator. <a class="resource-details" href="/start-here/resource-catalog/#pse-use" aria-label="Resource details for Brendan Gregg: The USE Method">Resource details</a>
- **Complementary:** [Brendan Gregg: Performance Analysis Methodology](https://www.brendangregg.com/methodology.html) — Compare systematic analysis methods and anti-methods; use a specific symptom, boundary, and falsifiable hypothesis. <a class="resource-details" href="/start-here/resource-catalog/#pse-methodology" aria-label="Resource details for Brendan Gregg: Performance Analysis Methodology">Resource details</a>

## Practice

- Diagnose a slow endpoint using a trace, CPU profile, allocation profile, and pool metrics; explain which evidence rules hypotheses out.
- Estimate the maximum total benefit of making a component that consumes ten percent of response time twice as fast.
- Remove the measured bottleneck in a disposable workload and verify whether latency, goodput, or cost improves as predicted.

## Readiness check

Produce an evidence-backed bottleneck hypothesis, a bounded change, and a representative before/after result.

## Related topics

[Profiling](/designing-and-operating-systems/performance-and-efficiency/profiling/) · [Utilization and saturation](/designing-and-operating-systems/performance-and-efficiency/utilization-and-saturation/) · [Benchmarking](/designing-and-operating-systems/performance-and-efficiency/benchmarking/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._

