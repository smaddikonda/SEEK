---
title: "Profiling"
description: "A field guide to Profiling."
sidebar:
  order: 9
---

## Definition

Profiling samples or records where an application uses resources or waits. CPU profiles identify active execution; allocation and heap profiles explain memory behavior; off-CPU profiles and traces can reveal waiting. The profile's event type, scope, interval, overhead, and symbol quality determine its meaning.

A flame graph aggregates stack samples; its width is not a chronological timeline, and CPU width does not directly explain blocked latency. Representative workloads and correlated traces help connect resource costs to user paths. Profiles can contain sensitive names or data. Validate an optimization against an equivalent workload and keep collection overhead bounded.

## Why it matters

Profiles provide a measured explanation for expensive work when their event and sampling limits are understood.

## What to know

- [ ] CPU, wall/off-CPU, allocation, heap, lock, and I/O evidence
- [ ] Sampling versus instrumentation; overhead, bias, symbols, and scope
- [ ] Flame graphs, stack aggregation, JIT frames, and timeline distinctions
- [ ] Representative workloads, traces, regression comparisons, and causality
- [ ] Production collection limits, permissions, retention, and sensitive artifacts

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Runtime fundamentals; resource metrics.

## Learn

- **Primary:** [Brendan Gregg: Flame Graphs](https://www.brendangregg.com/flamegraphs.html) — Study stack aggregation and event-dependent interpretation; widths are not a timeline. <a class="resource-details" href="/start-here/resource-catalog/#pse-flamegraphs" aria-label="Resource details for Brendan Gregg: Flame Graphs">Resource details</a>
- **Complementary:** [OpenJDK: JDK Flight Recorder](https://openjdk.org/jeps/328) — Read the design and event-recording model; use the installed JDK's tooling documentation for current commands and event support. <a class="resource-details" href="/start-here/resource-catalog/#pse-jfr" aria-label="Resource details for OpenJDK: JDK Flight Recorder">Resource details</a>

## Practice

- Collect CPU and allocation profiles for the same workload and distinguish hot computation from frequent short-lived allocation.
- Investigate a slow request with little CPU work using waits, traces, and pool metrics rather than assuming its CPU profile is complete.
- Optimize one measured stack and compare user latency, resource use, and results under the original workload.

## Readiness check

Interpret a profile with the correct event semantics and demonstrate a verified improvement rather than a prettier graph.

## Related topics

[Bottleneck analysis](/designing-and-operating-systems/performance-and-efficiency/bottleneck-analysis/) · [Memory efficiency](/designing-and-operating-systems/performance-and-efficiency/memory-efficiency/) · [Benchmarking](/designing-and-operating-systems/performance-and-efficiency/benchmarking/) · [Runtime profiling](/technical-foundations/cs-and-runtime-fundamentals/profiling/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._
