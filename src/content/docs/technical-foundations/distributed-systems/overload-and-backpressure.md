---
title: "Overload and backpressure"
description: "A field guide to Overload and backpressure."
sidebar:
  order: 21
---

## Definition

Overload occurs when offered work exceeds a system's sustainable capacity. Queues can absorb bursts, but unbounded queues convert overload into growing latency, memory use, and eventual failure. Backpressure communicates limited capacity upstream so production can slow or stop.

Other controls reject work, shed lower-priority requests, cap concurrency, or reduce cost. These solve different problems: a rate limit controls arrival rate, while a concurrency limit controls in-flight work. Retries can amplify an overloaded dependency. A recovery plan must prevent a backlog from immediately overwhelming the system again and define which work remains useful after waiting.

## Why it matters

Availability depends on controlling admitted work and recovery load, not just adding workers.

## What to know

- [ ] Arrival/service rates, queue length, waiting time, and Little's Law assumptions
- [ ] Bounded queues, concurrency limits, admission control, and load shedding
- [ ] Backpressure versus rate limiting; deadlines and expired work
- [ ] Retry amplification, jitter, circuit breaking, and dependency budgets
- [ ] Fairness, tenant isolation, backlog drain, and overload observability

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Queues; timeouts; resource capacity.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lecture:** [Martin Kleppmann: System models](https://www.youtube.com/watch?v=y8f7ZG_UnGI) — Compare network, node, and synchrony assumptions before designing recovery.
- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **Engineering article:** [AWS Builders' Library: Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) — Study admission, queue age, overload signals, and useful-work preservation.
- **Engineering article:** [AWS Builders' Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Compare arrival/service rates, prioritization, backlog drain, and recovery runway.
- **Open book chapter:** [Google SRE: Handling Overload](https://sre.google/sre-book/handling-overload/) — Read client throttling, admission, load shedding, and graceful degradation.
- **Open book chapter:** [Google SRE: Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) — Trace retry amplification, capacity loss, and recovery from overloaded dependencies.
- **Engineering article:** [AWS Builders' Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Focus on timeout selection, retry multiplication, retry budgets, and jitter.
- **Short guide:** [gRPC: Flow Control](https://grpc.io/docs/guides/flow-control/) — Understand write buffering and slow receivers in streaming RPCs.

## Practice

- Model a queue receiving 120 tasks/s with capacity for 100 tasks/s. Bound waiting time and decide what to reject.
- Load-test a disposable service with bounded concurrency and compare latency, errors, and memory as offered load increases.
- Recover a stalled consumer with a large backlog without overwhelming its database or processing expired work.

## Readiness check

Defend an admission and recovery policy with measurable queue, latency, concurrency, and fairness limits.

## Related topics

[Hot partitions and throughput/latency tradeoffs](/technical-foundations/distributed-systems/kafka-throughput-and-backpressure/) · [Partial failure](/technical-foundations/distributed-systems/partial-failure/) · [Queues, publish–subscribe, and durable logs](/technical-foundations/distributed-systems/messaging-patterns/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

