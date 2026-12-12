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


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: Kafka Transactions, Delivery and Exactly-Once Semantics](https://www.youtube.com/watch?v=Ki2D2o9aVl8) — Follow atomic Kafka updates, transaction scope, and the relationship to delivery guarantees.
- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **Engineering article:** [Confluent: Exactly-Once Semantics Are Possible](https://www.confluent.io/blog/simplified-robust-exactly-one-semantics-in-kafka-2-5/) — Study transactions, idempotent producers, fencing, and read-process-write boundaries; historical release context is labeled.
- **Scoped design guide:** [Confluent: Kafka message delivery guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Separate producer retry guarantees, consumer progress, and transactional effect scope.
- **Scoped implementation guide:** [Confluent: Kafka Streams processing guarantees](https://docs.confluent.io/platform/current/streams/developer-guide/config-streams.html#processing-guarantee) — Read processing.guarantee and related commit settings; separate Kafka transactions from external effects.
- **Scoped reference:** [Apache Kafka: Producer configs](https://kafka.apache.org/44/configuration/producer-configs/) — Read acks, enable.idempotence, retries, max.in.flight, linger.ms, and delivery.timeout.ms; match your client version.
- **Scoped reference:** [Apache Kafka: Consumer configs](https://kafka.apache.org/44/configuration/consumer-configs/) — Read group.id, enable.auto.commit, max.poll.interval.ms, isolation.level, and auto.offset.reset.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.

For precise details after the introductions:

- **Optional reference:** [Apache Kafka: KafkaProducer API](https://kafka.apache.org/44/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html) — Study transactional lifecycle, sendOffsetsToTransaction, failure handling, and fencing; this link documents the 4.4 API. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-transactions" aria-label="Resource details for Apache Kafka: KafkaProducer API">Resource details</a>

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

