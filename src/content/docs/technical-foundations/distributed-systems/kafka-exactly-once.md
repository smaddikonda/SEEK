---
title: "Transactions and exactly-once boundaries"
description: "A field guide to Transactions and exactly-once boundaries."
sidebar:
  order: 30
---

## Definition

Kafka transactions can atomically publish records to supported Kafka partitions and include consumer-group offsets in the same transaction. Read-committed consumers can avoid aborted transactional output. This enables a supported Kafka-to-Kafka processing boundary, including Kafka Streams processing when its guarantees and configuration are satisfied.

Exactly once describes the resulting committed effects within that boundary, not a promise that handler code executes only once. External databases, emails, or HTTP calls remain outside unless a separate integration protocol protects them. Transaction identifiers, producer fencing, timeouts, client versions, and consumer isolation determine actual behavior.

## Why it matters

Exactly-once claims must name participating resources, visibility rules, and the behavior outside the transaction.

## What to know

- [ ] Transactional producers, atomic output partitions, and included offsets
- [ ] read_committed visibility, aborted transactions, and last stable position
- [ ] Producer fencing, transactional identity, timeout, and restart behavior
- [ ] Kafka Streams processing guarantees and state recovery
- [ ] Execution versus committed effects; external sinks and connector-specific guarantees

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Transactions; Kafka producers; offsets; external effects.

## Learn

- **Primary:** [Confluent: Kafka Message Delivery Guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Study producer and consumer guarantees and Kafka transaction boundaries; external effects require separate protection. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-delivery" aria-label="Resource details for Confluent: Kafka Message Delivery Guarantees">Resource details</a>
- **Complementary:** [Apache Kafka: KafkaProducer API](https://kafka.apache.org/44/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html) — Study transactional lifecycle, sendOffsetsToTransaction, failure handling, and fencing; this link documents the 4.4 API. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-transactions" aria-label="Resource details for Apache Kafka: KafkaProducer API">Resource details</a>

## Practice

- Build a consume-transform-produce test with transactional output and offsets, then crash before commit. Compare committed and uncommitted readers.
- Start a conflicting producer identity in a disposable environment and observe fencing rather than allowing both to commit.
- Draw the boundary around Kafka records and offsets, then add a database update and explain the missing atomic relationship.

## Readiness check

State a precise exactly-once claim and demonstrate its abort, restart, consumer-visibility, and external-effect limits.

## Related topics

[Duplicate processing and external side effects](/technical-foundations/distributed-systems/kafka-external-effects/) · [Distributed transactions](/technical-foundations/distributed-systems/distributed-transactions/) · [Kafka replication, acknowledgements, and durability](/technical-foundations/distributed-systems/kafka-durability/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
