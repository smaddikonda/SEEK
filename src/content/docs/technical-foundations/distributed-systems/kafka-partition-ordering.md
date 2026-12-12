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

- **Primary:** [Apache Kafka: Design](https://kafka.apache.org/44/design/design/) — Select log, replication, partitioning, producer/consumer, and delivery sections; match documentation to the deployed version. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-design" aria-label="Resource details for Apache Kafka: Design">Resource details</a>
- **Complementary:** [Apache Kafka: Producer Configs](https://kafka.apache.org/44/configuration/producer-configs/) — Study acks, idempotence, batching, compression, in-flight requests, and timeout interactions; defaults are version-specific. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-producer" aria-label="Resource details for Apache Kafka: Producer Configs">Resource details</a>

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
