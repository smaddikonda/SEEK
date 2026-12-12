---
title: "Per-partition versus global ordering"
description: "A field guide to Per-partition versus global ordering."
sidebar:
  order: 28
---

## Definition

Kafka assigns an append order within each partition. It does not provide a single topic-wide order across multiple partitions. The order observed by one consumer can still be changed by parallel processing, retry topics, or application code that merges several partitions.

Keyed partitioning can group entity updates, but it requires stable key encoding, partitioner behavior, and careful handling of partition-count changes. Multiple producers also need a business rule if their concurrent updates conflict. Event sequence numbers or expected versions can detect invalid transitions independently of transport order. Global order usually requires centralized sequencing or another coordination mechanism.

## Why it matters

Partition ordering is valuable only when every relevant producer and processing path preserves the required entity sequence.

## What to know

- [ ] Append order and offsets within a partition versus cross-partition order
- [ ] Stable keys, key serialization, partitioners, and partition expansion
- [ ] Producer concurrency/retries and consumer execution order
- [ ] Retry topics, dead-letter paths, resequencing, and sequence validation
- [ ] Global sequencers, single partitions, scalability, and business invariants

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Ordering guarantees; Kafka producers and consumers.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: How Kafka Works](https://www.youtube.com/watch?v=jY02MB-sz8I) — Watch the architecture overview; deployment details in this older lesson may differ from current KRaft clusters.
- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **Short video lesson and transcript:** [Confluent Kafka 101: Topics](https://developer.confluent.io/courses/apache-kafka/topics/) — Study append-only partitions, keys, offsets, retention, and replay.
- **Illustrated design guide:** [Confluent: Kafka producer design](https://docs.confluent.io/kafka/design/producer-design.html) — Study batching, buffering, compression, partitioning, and request flow.
- **Scoped reference:** [Apache Kafka: Producer configs](https://kafka.apache.org/44/configuration/producer-configs/) — Read acks, enable.idempotence, retries, max.in.flight, linger.ms, and delivery.timeout.ms; match your client version.
- **Illustrated design guide:** [Confluent: Kafka consumer design](https://docs.confluent.io/kafka/design/consumer-design.html) — Trace group assignment, pull/fetch behavior, offsets, and failure recovery.
- **Example-led guide:** [Amazon SQS: FIFO queue delivery logic](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html) — Study message groups, send order, deduplication IDs, and retry behavior.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.

For precise details after the introductions:

- **Optional reference:** [Apache Kafka: Design](https://kafka.apache.org/44/design/design/) — Select log, replication, partitioning, producer/consumer, and delivery sections; match documentation to the deployed version. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-design" aria-label="Resource details for Apache Kafka: Design">Resource details</a>

## Practice

- Publish one account's updates from two producers and state which ordering properties the broker does and does not supply.
- Send a failed record to a retry topic while later records continue. Demonstrate how business order can break.
- Design a safe partition-expansion migration for keyed events or explain why a new topic and cutover is preferable.

## Readiness check

Defend per-entity ordering through partition changes, producer retries, concurrent handlers, and failed-record recovery.

## Related topics

[Ordering guarantees](/technical-foundations/distributed-systems/ordering-guarantees/) · [Consumer groups, assignment, and rebalancing](/technical-foundations/distributed-systems/kafka-consumer-groups/) · [Dead-letter handling, poison records, and safe replay](/technical-foundations/distributed-systems/dead-letter-handling/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

