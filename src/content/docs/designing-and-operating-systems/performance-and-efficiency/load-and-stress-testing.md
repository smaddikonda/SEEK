---
title: "Load and stress testing"
description: "A field guide to Load and stress testing."
sidebar:
  order: 7
---

## Definition

Load testing measures behavior under a specified demand pattern. Stress testing explores operation beyond expected limits to identify saturation, rejection, failure, and recovery behavior. Soak, spike, and failure-capacity tests answer additional questions about time, bursts, and reduced supply.

The load generator and arrival model shape the result. Closed-loop clients may reduce offered load as responses slow, hiding user demand and coordinated omission. A generator can also saturate before the service. Representative data, payloads, caching, concurrency, and dependencies matter. Define correctness, latency, goodput, resource, and recovery criteria before running a test.

## Why it matters

A test is useful when it reproduces the workload and exposes failure behavior rather than merely reporting a peak request rate.

## What to know

- [ ] Load/stress/soak/spike and reduced-capacity scenarios
- [ ] Open versus closed workloads; arrival schedules and coordinated omission
- [ ] Representative data, key skew, request mix, warmup, and dependencies
- [ ] Generator capacity, network limits, time synchronization, and instrumentation
- [ ] Pass/fail thresholds, safe isolation, saturation, recovery, and reproducibility

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Capacity; percentiles; service-level objectives.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [Gil Tene: How NOT to Measure Latency](https://www.youtube.com/watch?v=lJ8ydIuPFeU) — Use the measurement and coordinated-omission examples; a conference talk rather than a short primer.
- **Video:** [Brendan Gregg: Linux Systems Performance](https://www.youtube.com/watch?v=fhBHvsi0Ql0) — Use the resource-analysis and tooling segments; a long tutorial to consult selectively.

- **Hands-on guide:** [Grafana k6: Stress testing](https://grafana.com/docs/k6/latest/testing-guides/test-types/stress-testing/) — Test beyond expected demand and inspect degradation and recovery.
- **Hands-on tutorial:** [Grafana k6: Thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/) — Turn latency and error targets into explicit test pass/fail criteria.
- **Hands-on tutorial:** [Vegeta](https://github.com/tsenart/vegeta) — Run a rate-driven HTTP load and inspect latency distribution and errors.
- **Engineering article:** [AWS Builders’ Library: Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) — Study admission control and protecting goodput.

- **Primary:** [Grafana k6: Open and closed models](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/) — Study arrival-rate versus virtual-user workload behavior and coordinated omission; verify generator capacity separately. <a class="resource-details" href="/start-here/resource-catalog/#pse-k6-workloads" aria-label="Resource details for Grafana k6: Open and closed models">Resource details</a>
- **Complementary:** [Grafana k6: Load testing](https://grafana.com/docs/k6/latest/testing-guides/test-types/load-testing/) — Study test goals, workload, and expected-load measurement; use related stress/spike/soak guides for failure scenarios. <a class="resource-details" href="/start-here/resource-catalog/#pse-k6-testing" aria-label="Resource details for Grafana k6: Load testing">Resource details</a>

## Practice

- Run constant-arrival and fixed-concurrency tests against a disposable service and compare offered load under slowdown.
- Create a workload with realistic key skew, payload sizes, and cache misses; verify the generator is not limiting demand.
- Exceed capacity, remove the overload, and validate recovery plus data correctness rather than ending at the error spike.

## Readiness check

Design a reproducible test whose workload, measurement limits, pass criteria, and recovery behavior are explicit.

## Related topics

[Benchmarking](/designing-and-operating-systems/performance-and-efficiency/benchmarking/) · [Percentiles](/designing-and-operating-systems/performance-and-efficiency/percentiles/) · [Concurrency limits](/designing-and-operating-systems/performance-and-efficiency/concurrency-limits/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._

