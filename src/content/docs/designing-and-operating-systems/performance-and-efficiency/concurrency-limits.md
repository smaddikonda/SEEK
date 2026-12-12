---
title: "Concurrency limits"
description: "A field guide to Concurrency limits."
sidebar:
  order: 12
---

## Definition

A concurrency limit bounds how many operations may be in flight within a defined resource boundary. It differs from a rate limit, which bounds arrivals over time, and from a queue bound, which limits waiting work. These controls often need to work together.

More concurrency can improve utilization until contention, context switching, memory, or a dependency limits progress. Beyond that point it can increase latency and reduce goodput. Limits must include all instances and retries when protecting a shared destination. Choose admission and cancellation behavior explicitly and preserve capacity for critical workloads during overload.

## Why it matters

Bounding in-flight work prevents one slow dependency from consuming the whole service.

## What to know

- [ ] In-flight work versus arrival rate and queue length
- [ ] Worker/semaphore/async limits, per-class budgets, and cancellation
- [ ] Contention, context switches, memory, and safe operating points
- [ ] Aggregate replica limits, dependency capacity, retries, and autoscaling
- [ ] Admission, fairness, priority, expired work, and adaptive-limit validation

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Queueing; resource saturation; overload.

## Learn

- **Primary:** [AWS Builders' Library: Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) — Study admission signals and overload protection; measure goodput and recovery rather than accepted requests alone. <a class="resource-details" href="/start-here/resource-catalog/#ds-overload" aria-label="Resource details for AWS Builders' Library: Using load shedding to avoid overload">Resource details</a>
- **Complementary:** [Microsoft: Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — Study resource isolation and utilization tradeoffs; shared destinations still need aggregate limits. <a class="resource-details" href="/start-here/resource-catalog/#hro-bulkhead" aria-label="Resource details for Microsoft: Bulkhead pattern">Resource details</a>

## Practice

- Sweep concurrency under a representative workload and identify where latency rises without useful throughput gain.
- Protect a shared database as application replicas double; calculate the total possible in-flight demand.
- Reserve capacity for critical requests and define rejection or waiting behavior when optional work saturates its limit.

## Readiness check

Choose and validate a limit that bounds resources and protects useful service through slowdown, scale-out, and recovery.

## Related topics

[Connection pools](/designing-and-operating-systems/performance-and-efficiency/connection-pools/) · [Utilization and saturation](/designing-and-operating-systems/performance-and-efficiency/utilization-and-saturation/) · [Queueing fundamentals](/designing-and-operating-systems/performance-and-efficiency/queueing-fundamentals/) · [Operational load shedding](/designing-and-operating-systems/reliability-and-operations/load-shedding/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._
