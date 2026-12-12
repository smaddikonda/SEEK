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

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Practitioner article:** [AWS Builders’ Library: Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) — Protect useful throughput with admission limits.
- **Open book chapter:** [Google SRE: Managing Load](https://sre.google/workbook/managing-load/) — Capacity, overload, and controlled degradation.
- **Open book chapter:** [Google SRE: Addressing Cascading Failures](https://sre.google/sre-book/handling-overload/) — Study feedback loops under overload.
- **Guide:** [Microsoft: Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — Separate resource pools and identify remaining shared limits.
- **Guide:** [Envoy: Overload manager](https://www.envoyproxy.io/docs/envoy/latest/configuration/operations/overload_manager/overload_manager) — Observe pressure signals and admission actions.
- **Practitioner article:** [AWS Builders’ Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Bound retries with deadlines and a retry budget.
- **YouTube video:** [SREcon: Load Shedding](https://www.youtube.com/watch?v=fEaQsWmO5j8) — Study admission policy and overload experience.
- **YouTube video:** [SREcon: Capacity Planning at Scale](https://www.youtube.com/watch?v=nmv2FSTP470) — Forecast demand and reserve fleet capacity.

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

