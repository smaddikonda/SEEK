---
title: "Profiling"
description: "A field guide to profiling."
sidebar:
  order: 14
---

## Definition

Profiling gathers measurements that attribute execution cost to code paths, allocations, waiting, or runtime events. Sampling observes the program at intervals; instrumentation records selected events or durations. Both approaches have overhead and can miss or distort behavior.

A CPU profile answers a different question from a wall-clock, allocation, or lock profile. Code waiting for I/O may dominate request latency while appearing insignificant in CPU samples. Flame graphs summarize stack distributions; their width represents the selected measurement rather than a universal measure of slowness.

Choose the profile to match a hypothesis and collect it under representative conditions. Preserve the workload, configuration, and collection settings so comparisons are meaningful. Use measurements to guide a change, then verify customer-facing outcomes rather than treating a smaller hotspot as sufficient proof.

## Why it matters

Locating expensive behavior and validating whether an optimization improves the workload.

## What to know

- [ ] CPU versus wall-clock, allocation, and contention profiles
- [ ] Sampling versus instrumentation; overhead and sampling bias
- [ ] Call stacks, inclusive/exclusive cost, and flame graphs
- [ ] Warm-up, representative load, and reproducible comparisons
- [ ] Symbols, source maps, and runtime visibility
- [ ] Recording scope, data handling, and collection duration

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Processes and threads; runtime basics.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

- **Primary:** [Node.js: Profiling Applications](https://nodejs.org/learn/getting-started/profiling) — Collecting and interpreting a CPU profile. <a class="resource-details" href="/start-here/resource-catalog/#node-profile" aria-label="Resource details for Node.js: Profiling Applications">Resource details</a>
- **Complementary:** [Dev.java: JFR, Monitoring and Troubleshooting](https://dev.java/learn/jvm/monitoring-troubleshooting/) — Finding JVM monitoring and recording tools. <a class="resource-details" href="/start-here/resource-catalog/#jvm-monitoring" aria-label="Resource details for Dev.java: JFR, Monitoring and Troubleshooting">Resource details</a>

## Practice

- Profile a local service with a known expensive operation. Select the appropriate profile, explain the dominant stacks, change one factor, and compare throughput and latency under the same load.
- Choose between CPU, wall-clock, allocation, and contention evidence for a slow request that spends most time waiting.
- Review a flame graph and identify what the sampled metric can and cannot establish about end-to-end latency.

## Readiness check

Explain what your profile measures and omits. Support a recommendation with both profile evidence and end-to-end measurements, including overhead or uncertainty.

## Related topics

[CPU and memory bottlenecks](/technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks/) · [Garbage collection](/technical-foundations/cs-and-runtime-fundamentals/garbage-collection/) · [Debugging](/technical-foundations/cs-and-runtime-fundamentals/debugging/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._
