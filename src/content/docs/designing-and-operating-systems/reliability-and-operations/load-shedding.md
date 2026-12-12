---
title: "Load shedding"
description: "A field guide to Load shedding."
sidebar:
  order: 15
---

## Definition

Load shedding rejects or reduces offered work when accepting it would harm useful service. It can use concurrency, queue length, deadlines, priority, or resource pressure to make admission decisions. A rate limit and backpressure are related tools but do not provide identical protection.

Rejected work needs a clear contract so callers do not immediately multiply it through retries. Critical and best-effort operations may require different treatment, and partial processing must not corrupt state. A policy should recover smoothly instead of admitting the entire backlog at once. Test goodput, tail latency, fairness, and resource use as demand exceeds capacity.

## Why it matters

Under overload, controlled rejection can preserve more useful work than an unbounded attempt to serve every request.

## What to know

- [ ] Admission versus late cancellation; rate, concurrency, and queue bounds
- [ ] Priority, fairness, tenant isolation, deadlines, and expired work
- [ ] Response semantics, retry hints, budgets, and upstream behavior
- [ ] Graceful degradation, partial work, integrity, and resource cleanup
- [ ] Goodput, latency, rejection rate, hysteresis, and recovery tests

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Overload; retry policies; capacity planning.

## Learn

- **Primary:** [AWS Builders' Library: Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) — Study admission, load signals, and controlled recovery; measure useful throughput and caller behavior. <a class="resource-details" href="/start-here/resource-catalog/#ds-overload" aria-label="Resource details for AWS Builders' Library: Using load shedding to avoid overload">Resource details</a>
- **Complementary:** [Google SRE Workbook: Managing Load](https://sre.google/workbook/managing-load/) — Study capacity, load balancing, overload, and handling constrained resources; verify safe limits under a realistic workload. <a class="resource-details" href="/start-here/resource-catalog/#hro-load-management" aria-label="Resource details for Google SRE Workbook: Managing Load">Resource details</a>

## Practice

- Load-test beyond capacity and choose an admission limit that preserves useful throughput and bounded latency.
- Define rejection behavior for user requests, background jobs, and critical state transitions, including safe retry guidance.
- Drain a recovered backlog without consuming capacity reserved for current traffic.

## Readiness check

Show controlled overload behavior with bounded resources, explicit rejected-work semantics, and stable recovery.

## Related topics

[Bulkheads](/designing-and-operating-systems/reliability-and-operations/bulkheads/) · [Retry policies](/designing-and-operating-systems/reliability-and-operations/retry-policies/) · [Queue operations](/designing-and-operating-systems/reliability-and-operations/queue-operations/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._
