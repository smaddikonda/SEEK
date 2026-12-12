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

Start with the shortest explanation that addresses your gap. The videos and readings offer complementary routes; advanced talks and full API references are optional after the introductory examples. Java, Node.js, Go, and Linux illustrate particular implementations.

- **Watch · YouTube:** [Brendan Gregg: Visualizing Performance with Flame Graphs](https://www.youtube.com/watch?v=D53T1Ejig1Q) — Read width and stack ancestry; sample the CPU and off-CPU examples rather than assuming width means latency.
- **Watch · YouTube:** [MIT Missing Semester: Debugging and Profiling](https://www.youtube.com/watch?v=l812pUnKxME) — Choose debugging or profiling sections for your current gap, then attempt the corresponding exercise.
- **Read · visual tutorial:** [Brendan Gregg: CPU Flame Graphs](https://www.brendangregg.com/FlameGraphs/cpuflamegraphs.html) — Read stack width, sampling, and symbol requirements; do not treat the x-axis as elapsed time.
- **Read · original guide:** [Brendan Gregg: Off-CPU Analysis](https://www.brendangregg.com/offcpuanalysis.html) — Compare time spent running with time blocked or waiting; choose the stack-based examples.
- **Explore · university tutorial:** [MIT Missing Semester: Debugging and Profiling — notes](https://missing.csail.mit.edu/2020/debugging-profiling/) — Choose one debugger, CPU profiler, or memory exercise; explanations include practical commands.
- **Explore · tool tutorial:** [Brendan Gregg: Linux perf Examples](https://www.brendangregg.com/perf.html) — Choose CPU sampling and hardware-counter examples only; treat the rest as optional reference.
- **Read · guide:** [Chrome DevTools: Analyze runtime performance](https://developer.chrome.com/docs/devtools/performance) — Use a recording to relate call trees, self time, and activity; capture a representative interaction.
- **Further reading:** [Node.js: Profiling Applications](https://nodejs.org/learn/getting-started/profiling) — Collecting and interpreting a CPU profile. <a class="resource-details" href="/start-here/resource-catalog/#node-profile" aria-label="Resource details for Node.js: Profiling Applications">Resource details</a>
- **Further reading:** [Dev.java: JFR, Monitoring and Troubleshooting](https://dev.java/learn/jvm/monitoring-troubleshooting/) — Finding JVM monitoring and recording tools. <a class="resource-details" href="/start-here/resource-catalog/#jvm-monitoring" aria-label="Resource details for Dev.java: JFR, Monitoring and Troubleshooting">Resource details</a>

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

