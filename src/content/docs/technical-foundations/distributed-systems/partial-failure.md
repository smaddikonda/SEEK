---
title: "Partial failure"
description: "A field guide to Partial failure."
sidebar:
  order: 1
---

## Definition

Partial failure occurs when some components or communication paths fail while others continue working. A caller may receive no response even though the remote operation completed. Slow responses, one-way connectivity, and overloaded dependencies can resemble crashes without being equivalent to them.

Distributed systems therefore work with incomplete observations. A timeout bounds waiting; it does not establish remote failure or undo work. Recovery must preserve business invariants while limiting retries, resource usage, and uncertainty. Useful designs define what can be retried, which outcomes need reconciliation, and what evidence distinguishes layers.

## Why it matters

Many distributed bugs come from treating a missing response as proof that nothing happened.

## What to know

- [ ] Crash, omission, delay, asymmetric communication, and partitions
- [ ] Timeouts versus failure detection; ambiguous completion and cancellation
- [ ] Safety versus liveness; fault assumptions and failure domains
- [ ] Bounded retries, jitter, deadlines, circuit breaking, and isolation
- [ ] Fault injection, operation identifiers, telemetry, and recovery verification

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Networking; timeouts.

## Learn

- **Primary:** [AWS Builders' Library: Challenges with distributed systems](https://aws.amazon.com/builders-library/challenges-with-distributed-systems/) — Reason about independent failures, uncertain outcomes, and debugging; examples are not a universal network-failure model. <a class="resource-details" href="/start-here/resource-catalog/#net-failures-doc" aria-label="Resource details for AWS Builders' Library: Challenges with distributed systems">Resource details</a>
- **Complementary:** [AWS Builders' Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Study bounded retries, timeout selection, and overload amplification; choose settings from workload evidence. <a class="resource-details" href="/start-here/resource-catalog/#net-timeouts-doc" aria-label="Resource details for AWS Builders' Library: Timeouts, retries, and backoff with jitter">Resource details</a>

## Practice

- Draw failure points in a request that charges a card and records an order. Identify which leave the outcome unknown.
- Inject delay, connection refusal, and a lost response in a local two-service system. Record how diagnosis and recovery differ.
- Calculate retry amplification across three calling layers and assign one bounded retry owner.

## Readiness check

Explain an uncertain operation outcome and propose recovery that preserves its invariant without unbounded extra load.

## Related topics

[Idempotency](/technical-foundations/distributed-systems/idempotency/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/) · [Overload and backpressure](/technical-foundations/distributed-systems/overload-and-backpressure/) · [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
