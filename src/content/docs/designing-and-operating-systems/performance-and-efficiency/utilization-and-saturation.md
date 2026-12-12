---
title: "Utilization and saturation"
description: "A field guide to Utilization and saturation."
sidebar:
  order: 4
---

## Definition

Utilization measures how busy a resource is over an interval; saturation describes demand waiting or unable to be served. Errors provide another signal about resource health. The USE method examines utilization, saturation, and errors for each relevant resource rather than assuming CPU is always the bottleneck.

A percentage must be interpreted against its denominator: one busy core can be hidden by a machine-wide average, and containers can be constrained by quotas or throttling. Storage, network, locks, memory, worker pools, and downstream connections can saturate independently. Higher utilization can improve cost efficiency while reducing headroom and increasing queueing.

## Why it matters

Resource evidence explains why more load produces waiting even when aggregate dashboards appear normal.

## What to know

- [ ] Utilization, saturation, errors, measurement intervals, and denominators
- [ ] Per-core/per-device/per-pool views; cgroup quotas and throttling
- [ ] CPU run queues, I/O queues, memory pressure, locks, and connection waits
- [ ] Burst behavior, headroom, contention, and hidden shared dependencies
- [ ] USE inventories, saturation versus failure, and workload correlation

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Operating-system resources; metrics.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [Brendan Gregg: Visualizing Performance with Flame Graphs](https://www.youtube.com/watch?v=D53T1Ejig1Q) — Focus on interpreting stack widths, symbols, and off-CPU variants.
- **Video:** [Gil Tene: How NOT to Measure Latency](https://www.youtube.com/watch?v=lJ8ydIuPFeU) — Use the measurement and coordinated-omission examples; a conference talk rather than a short primer.

- **Practical guide:** [Brendan Gregg: Performance Analysis Methodology](https://www.brendangregg.com/methodology.html) — Start with the problem statement and workload characterization rather than random tuning.
- **Short article:** [Brendan Gregg: CPU Utilization is Wrong](https://www.brendangregg.com/blog/2017-05-09/cpu-utilization-is-wrong.html) — Separate busy time from instruction progress and memory stalls.
- **Practical tutorial:** [Brendan Gregg: Off-CPU Analysis](https://www.brendangregg.com/offcpuanalysis.html) — Attribute blocking time to stacks and distinguish it from CPU work.
- **Practical article:** [HikariCP: About Pool Sizing](https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing) — Use the sizing example to reason about queues and oversubscribed databases.
- **Tutorial guide:** [Go: A Guide to the Go Garbage Collector](https://go.dev/doc/gc-guide) — Focus on heap growth, GC CPU, memory limits, and the latency/space tradeoff.

- **Primary:** [Brendan Gregg: The USE Method](https://www.brendangregg.com/usemethod.html) — Apply utilization, saturation, and errors to a resource inventory; interpret each counter's units and denominator. <a class="resource-details" href="/start-here/resource-catalog/#pse-use" aria-label="Resource details for Brendan Gregg: The USE Method">Resource details</a>
- **Complementary:** [USENIX LISA 2019: Linux Systems Performance — Brendan Gregg](https://www.youtube.com/watch?v=fhBHvsi0Ql0) — Original conference tutorial on methods, tools, profiling, and tuning; commands and kernel/tool details may have changed. <a class="resource-details" href="/start-here/resource-catalog/#pse-systems-video" aria-label="Resource details for USENIX LISA 2019: Linux Systems Performance — Brendan Gregg">Resource details</a>

## Practice

- Investigate high request latency with low average CPU by checking per-core work, quota throttling, I/O, and pool waits.
- Build a USE checklist for a containerized service including downstream limits.
- Compare two utilization targets against latency and failover headroom instead of choosing the highest percentage.

## Readiness check

Identify resource pressure using utilization, waiting, and errors, with the correct denominator and workload context.

## Related topics

[Bottleneck analysis](/designing-and-operating-systems/performance-and-efficiency/bottleneck-analysis/) · [Queueing fundamentals](/designing-and-operating-systems/performance-and-efficiency/queueing-fundamentals/) · [Concurrency limits](/designing-and-operating-systems/performance-and-efficiency/concurrency-limits/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._

