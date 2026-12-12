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


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **YouTube lesson:** [Confluent: How Kafka Works](https://www.youtube.com/watch?v=jY02MB-sz8I) — Watch the architecture overview; deployment details in this older lesson may differ from current KRaft clusters.
- **Short video lesson and transcript:** [Confluent Kafka 101: Consumers](https://developer.confluent.io/courses/apache-kafka/consumers/) — Read positions, polling, groups, and recovery from the last committed offset.
- **Illustrated design guide:** [Confluent: Kafka consumer design](https://docs.confluent.io/kafka/design/consumer-design.html) — Trace group assignment, pull/fetch behavior, offsets, and failure recovery.
- **Scoped reference:** [Apache Kafka: Consumer configs](https://kafka.apache.org/44/configuration/consumer-configs/) — Read group.id, enable.auto.commit, max.poll.interval.ms, isolation.level, and auto.offset.reset.
- **Illustrated guide:** [Confluent: Kafka introduction](https://docs.confluent.io/kafka/introduction.html) — Read events, topics, partitions, keys, and the producer/consumer model.
- **Illustrated guide:** [Amazon SQS: Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) — Trace processing leases, redelivery, extension, and in-flight limits.
- **Engineering article:** [AWS Builders' Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Compare arrival/service rates, prioritization, backlog drain, and recovery runway.

For precise details after the introductions:

- **Optional reference:** [Apache Kafka: Consumer Rebalance Protocol](https://kafka.apache.org/44/operations/consumer-rebalance-protocol/) — Concrete current-protocol documentation; compare with the exact server/client version rather than applying new protocol behavior to old clients. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-groups" aria-label="Resource details for Apache Kafka: Consumer Rebalance Protocol">Resource details</a>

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

