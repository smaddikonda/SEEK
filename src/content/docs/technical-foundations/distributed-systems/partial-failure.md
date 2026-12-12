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


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lecture:** [Martin Kleppmann: System models](https://www.youtube.com/watch?v=y8f7ZG_UnGI) — Compare network, node, and synchrony assumptions before designing recovery.
- **YouTube lecture:** [Martin Kleppmann: Consensus](https://www.youtube.com/watch?v=rN6ma561tak) — Separate agreement, validity, safety, and progress under failure.
- **Engineering article:** [AWS Builders' Library: Challenges with distributed systems](https://aws.amazon.com/builders-library/challenges-with-distributed-systems/) — Read independent failures, uncertain outcomes, and why local reasoning breaks down.
- **Engineering article:** [AWS Builders' Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Focus on timeout selection, retry multiplication, retry budgets, and jitter.
- **Engineering article:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study stable caller intent, concurrent duplicates, atomic result tracking, and late requests.
- **Hands-on tutorial:** [Shopify: Toxiproxy](https://github.com/Shopify/toxiproxy#readme) — Inject latency, resets, and bandwidth limits into a disposable local client/server.
- **Open book chapter:** [Google SRE: Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) — Trace retry amplification, capacity loss, and recovery from overloaded dependencies.
- **Author engineering article:** [Martin Kleppmann: How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) — Follow paused-client and fencing-token examples; distinguish efficiency locks from correctness locks.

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

