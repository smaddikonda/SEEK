---
title: "Retry policies"
description: "A field guide to Retry policies."
sidebar:
  order: 12
---

## Definition

A retry policy decides whether, when, and how often to repeat an uncertain or failed operation. It includes retryable conditions, idempotency, deadlines, attempt limits, delay, jitter, and ownership across layers. A transport error or timeout does not establish that the earlier attempt had no effect.

Retries can improve recovery from short disturbances but add load when dependencies are least able to handle it. An overall deadline and retry budget bound the added work. Server hints, cancellation, delayed queues, and nonretryable errors require explicit behavior. The protected business identity must survive attempts, process restarts, and the relevant replay horizon.

## Why it matters

Unbounded or unsafe retries can turn a small failure into overload or duplicate business effects.

## What to know

- [ ] Transient/permanent/unknown outcomes; safe operations and idempotency
- [ ] Attempt limits, total deadlines, per-attempt timeouts, and cancellation
- [ ] Exponential backoff, jitter, server hints, and retry-after behavior
- [ ] Single-layer ownership, amplification, retry budgets, and overload
- [ ] Stable operation identity, observability, test injection, and reconciliation

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Timeouts; idempotency; partial failure.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Practitioner article:** [AWS Builders’ Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Bound retries with deadlines and a retry budget.
- **Practitioner article:** [AWS Builders’ Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Stable intent and unknown-result handling.
- **Tutorial:** [Resilience4j: Retry](https://resilience4j.readme.io/docs/retry) — Configure exception classes and bounded attempts.
- **Guide:** [Microsoft: Circuit Breaker pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) — Walk through closed, open, and half-open transitions.
- **Practitioner article:** [AWS Builders’ Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Work age, drain rate, and recovery runway.
- **Practitioner article:** [AWS Builders’ Library: Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) — Protect useful throughput with admission limits.
- **YouTube video:** [SREcon: Load Shedding](https://www.youtube.com/watch?v=fEaQsWmO5j8) — Study admission policy and overload experience.
- **YouTube video:** [Marc Brooker: Tools and techniques behind resilient systems](https://www.youtube.com/watch?v=rvHd4Y76-fs) — Select retries and circuit-breaker discussion; evaluate their interactions under overload.

## Practice

- Implement a client with an overall deadline, bounded attempts, jitter, and a stable operation key. Test a lost response.
- Calculate total attempts when three calling layers each allow three attempts, then redesign ownership.
- Classify validation errors, throttling, connection resets, and uncertain payment timeouts into policies with explicit recovery.

## Readiness check

Demonstrate bounded retry load and safe business effects under transient failure, overload, and unknown completion.

## Related topics

[Circuit breakers](/designing-and-operating-systems/reliability-and-operations/circuit-breakers/) · [Load shedding](/designing-and-operating-systems/reliability-and-operations/load-shedding/) · [Queue operations](/designing-and-operating-systems/reliability-and-operations/queue-operations/) · [Idempotency](/technical-foundations/distributed-systems/idempotency/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

