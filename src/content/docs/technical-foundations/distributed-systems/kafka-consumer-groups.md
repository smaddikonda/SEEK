---
title: "Consumer groups, assignment, and rebalancing"
description: "A field guide to Consumer groups, assignment, and rebalancing."
sidebar:
  order: 26
---

## Definition

Consumers in one Kafka group divide topic partitions so a partition has one current group owner under the assignment protocol. Different groups maintain independent progress and can read the same records. Within a group, partition count bounds simultaneous partition-level work unless the application introduces additional concurrency.

Membership changes or lost liveness trigger reassignment. A former owner may still have external work in flight, so revocation and reassignment do not by themselves prevent duplicate side effects. Polling, heartbeats, processing duration, assignment strategy, and static membership have client- and protocol-specific behavior. Progress and ownership must remain aligned through rebalance.

## Why it matters

Autoscaling consumers changes ownership and recovery behavior rather than simply adding arbitrary parallelism.

## What to know

- [ ] Group identity, partition assignment, independent subscriptions, and idle consumers
- [ ] Join/leave/failure, revocation, assignment, and rebalance protocols
- [ ] Poll versus processing liveness, heartbeats, and relevant timeout settings
- [ ] Offset ownership, in-flight work, stale owners, and safe commits
- [ ] Assignment strategy, static membership, scaling, and rebalance metrics

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Kafka fundamentals; leader election; delivery semantics.

## Learn

- **Primary:** [Apache Kafka: Consumer Configs](https://kafka.apache.org/44/configuration/consumer-configs/) — Study group identity, commits, polling, isolation, and reset policies; protocol-specific options vary by client/version. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-consumer" aria-label="Resource details for Apache Kafka: Consumer Configs">Resource details</a>
- **Complementary:** [Apache Kafka: Consumer Rebalance Protocol](https://kafka.apache.org/44/operations/consumer-rebalance-protocol/) — Concrete current-protocol documentation; compare with the exact server/client version rather than applying new protocol behavior to old clients. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-groups" aria-label="Resource details for Apache Kafka: Consumer Rebalance Protocol">Resource details</a>

## Practice

- Run three consumers against two partitions and then add a second group. Explain work sharing and independent reads.
- Rebalance while a handler has an external request in flight. Define cancellation, duplicate protection, and offset behavior.
- Simulate slow processing and inspect group changes. Compare reducing batch size, pausing partitions, and moving work to a bounded executor.

## Readiness check

Demonstrate a rebalance without silently skipping work and explain how stale in-flight effects are controlled.

## Related topics

[Offsets, checkpointing, lag, and recovery](/technical-foundations/distributed-systems/kafka-offsets-and-recovery/) · [Duplicate processing and external side effects](/technical-foundations/distributed-systems/kafka-external-effects/) · [Hot partitions and throughput/latency tradeoffs](/technical-foundations/distributed-systems/kafka-throughput-and-backpressure/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
