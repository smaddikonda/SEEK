---
title: "Benchmarking"
description: "A field guide to Benchmarking."
sidebar:
  order: 8
---

## Definition

Benchmarking compares performance using a defined workload, environment, measurement procedure, and correctness contract. Microbenchmarks isolate small operations; end-to-end tests capture composition and operating effects. Neither automatically predicts production behavior.

JIT compilation, dead-code elimination, warm caches, garbage collection, CPU frequency, background work, and small samples can distort results. Repeated runs and uncertainty matter more than a single favorable number. A comparison should hold relevant variables constant, include realistic data, and report regressions in latency, errors, resources, or cost. Use a harness appropriate to the language rather than an ad hoc stopwatch loop.

## Why it matters

Reliable comparisons prevent accidental optimization of benchmark artifacts instead of useful work.

## What to know

- [ ] Micro versus end-to-end scope; baseline, correctness, and workload representativeness
- [ ] Warmup, JIT, compiler elimination, GC, caches, and environmental noise
- [ ] Independent runs, distributions, uncertainty, effect size, and reproducibility
- [ ] Harnesses, blackholes/checksums, parameters, and regression thresholds
- [ ] Throughput/latency/resource/cost tradeoffs and production validation

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Basic statistics; language runtime behavior.

## Learn

- **Primary:** [OpenJDK: Java Microbenchmark Harness](https://openjdk.org/projects/code-tools/jmh/) — Use the maintained harness and linked samples for warmup, compiler effects, and parameters; end-to-end validation remains necessary. <a class="resource-details" href="/start-here/resource-catalog/#pse-jmh" aria-label="Resource details for OpenJDK: Java Microbenchmark Harness">Resource details</a>
- **Complementary:** [Brendan Gregg: Active Benchmarking](https://www.brendangregg.com/activebenchmarking.html) — Study observing a benchmark while it runs to identify its actual bottleneck and limitations. <a class="resource-details" href="/start-here/resource-catalog/#pse-benchmark-method" aria-label="Resource details for Brendan Gregg: Active Benchmarking">Resource details</a>

## Practice

- Benchmark a Java operation with JMH using warmup, varying input, and a consumed result; compare with a naive timing loop.
- Run an optimization across small and large payloads plus warm and cold caches and report variability.
- Validate that an apparent microbenchmark win improves a representative end-to-end path without changing results.

## Readiness check

Present a reproducible comparison with correctness, runtime effects, uncertainty, and practical significance accounted for.

## Related topics

[Profiling](/designing-and-operating-systems/performance-and-efficiency/profiling/) · [Load and stress testing](/designing-and-operating-systems/performance-and-efficiency/load-and-stress-testing/) · [Performance-versus-cost tradeoffs](/designing-and-operating-systems/performance-and-efficiency/performance-versus-cost-tradeoffs/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._
