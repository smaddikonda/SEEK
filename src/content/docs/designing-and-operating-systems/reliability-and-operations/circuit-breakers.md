---
title: "Circuit breakers"
description: "A field guide to Circuit breakers."
sidebar:
  order: 13
---

## Definition

A circuit breaker limits calls to a dependency after evidence suggests continued attempts are likely to fail or cause harm. Common state models distinguish normal operation, rejection while open, and a controlled recovery probe. It is a failure-containment policy, not proof that the dependency is globally unavailable.

Thresholds, sampling windows, minimum traffic, and probe behavior affect false trips and recovery. Per-instance breakers can disagree, and fallback paths may be stale, expensive, or semantically unsafe. Breakers complement deadlines, concurrency limits, and retry policies. They should be tested under intermittent failures and recovery, not only a clean outage.

## Why it matters

A breaker can protect capacity during dependency failure but can also introduce surprising state and unsafe fallback behavior.

## What to know

- [ ] Closed/open/half-open behavior; thresholds, windows, and minimum samples
- [ ] Timeouts, error classification, slow calls, and scoped failure signals
- [ ] Recovery probes, jitter, flapping, and instance-local state
- [ ] Fallback correctness, stale data, fail-open/closed choices, and load
- [ ] Interaction with retries, bulkheads, metrics, and dependency recovery

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Retry policies; partial failure; dependency budgets.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Microsoft: Circuit Breaker pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) — Walk through closed, open, and half-open transitions.
- **Tutorial:** [Resilience4j: CircuitBreaker](https://resilience4j.readme.io/docs/circuitbreaker) — Concrete sliding windows, probes, and failure thresholds.
- **Tutorial:** [Resilience4j: Bulkhead](https://resilience4j.readme.io/docs/bulkhead) — Compare semaphore limits and bounded worker pools.
- **Tutorial:** [Resilience4j: Retry](https://resilience4j.readme.io/docs/retry) — Configure exception classes and bounded attempts.
- **Practitioner article:** [AWS Builders’ Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Bound retries with deadlines and a retry budget.
- **Open book chapter:** [Google SRE: Addressing Cascading Failures](https://sre.google/sre-book/handling-overload/) — Study feedback loops under overload.
- **YouTube video:** [SREcon: Load Shedding](https://www.youtube.com/watch?v=fEaQsWmO5j8) — Study admission policy and overload experience.
- **YouTube video:** [Marc Brooker: Tools and techniques behind resilient systems](https://www.youtube.com/watch?v=rvHd4Y76-fs) — Select retries and circuit-breaker discussion; evaluate their interactions under overload.
- **Further reading:** [AWS Builders' Library: Avoiding fallback in distributed systems](https://aws.amazon.com/builders-library/avoiding-fallback-in-distributed-systems/) — Study how fallback can amplify load and introduce new failure paths; evaluate semantic safety and tested alternatives. <a class="resource-details" href="/start-here/resource-catalog/#hro-fallback" aria-label="Resource details for AWS Builders' Library: Avoiding fallback in distributed systems">Resource details</a>

## Practice

- Design a breaker for an optional recommendations dependency and a different policy for payment authorization.
- Test intermittent failures, low traffic, and gradual recovery without allowing all instances to probe simultaneously.
- Evaluate a fallback that reads the primary database when a cache-backed service fails. Bound its extra load and correctness risk.

## Readiness check

Defend breaker scope, trip/recovery behavior, and fallback semantics using failure and recovery measurements.

## Related topics

[Bulkheads](/designing-and-operating-systems/reliability-and-operations/bulkheads/) · [Retry policies](/designing-and-operating-systems/reliability-and-operations/retry-policies/) · [Mitigation](/designing-and-operating-systems/reliability-and-operations/mitigation/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

