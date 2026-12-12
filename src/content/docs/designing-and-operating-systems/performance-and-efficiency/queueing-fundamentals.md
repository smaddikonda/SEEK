---
title: "Queueing fundamentals"
description: "A field guide to Queueing fundamentals."
sidebar:
  order: 5
---

## Definition

Queueing models describe how arrivals, service capacity, variability, and scheduling create waiting. Little's Law relates average work in a system, average arrival or completion rate, and average time in the system under appropriate stable long-run conditions. It is not a prediction that an unstable backlog will stop growing.

As demand approaches capacity, variability can produce substantial waiting even before a resource appears continuously busy. Bursts, priorities, retries, and heavy-tailed task sizes complicate simple models. Bound queues and decide what happens to work that cannot finish usefully. Measurements should distinguish service time, queue time, and total time.

## Why it matters

Queueing explains why small capacity changes can produce large latency changes near saturation.

## What to know

- [ ] Arrival/service rates, work in system, waiting time, and service time
- [ ] Little's Law, stable boundaries, averages, and units
- [ ] Variability, burstiness, scheduling, priority, and head-of-line blocking
- [ ] Utilization near capacity, queue growth, and unstable systems
- [ ] Bounded queues, admission, deadlines, and backlog drain behavior

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Rates, latency, utilization, and basic probability.

## Learn

- **Primary:** [Google SRE: Handling Overload](https://sre.google/sre-book/handling-overload/) — Study queueing, resource exhaustion, and protecting useful work; simple models require explicit workload assumptions. <a class="resource-details" href="/start-here/resource-catalog/#ds-load-shed" aria-label="Resource details for Google SRE: Handling Overload">Resource details</a>
- **Complementary:** [Google SRE Workbook: Managing Load](https://sre.google/workbook/managing-load/) — Study capacity, load behavior, and resource protection; validate the operating point with representative workloads. <a class="resource-details" href="/start-here/resource-catalog/#hro-load-management" aria-label="Resource details for Google SRE Workbook: Managing Load">Resource details</a>

## Practice

- Estimate average concurrent work from measured rate and end-to-end time, stating the stability and boundary assumptions.
- Model arrivals exceeding completion rate for ten minutes, then calculate drain time while new work continues arriving.
- Compare uniform-duration and highly variable tasks at the same average rate; observe waiting and tail latency.

## Readiness check

Use a queueing model with explicit assumptions and confirm where burstiness or overload makes its estimate insufficient.

## Related topics

[Latency and throughput](/designing-and-operating-systems/performance-and-efficiency/latency-and-throughput/) · [Utilization and saturation](/designing-and-operating-systems/performance-and-efficiency/utilization-and-saturation/) · [Concurrency limits](/designing-and-operating-systems/performance-and-efficiency/concurrency-limits/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._
