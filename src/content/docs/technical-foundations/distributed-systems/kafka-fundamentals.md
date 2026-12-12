---
title: "Kafka brokers, topics, records, and partitions"
description: "A field guide to Kafka brokers, topics, records, and partitions."
sidebar:
  order: 23
---

## Definition

Apache Kafka is an event-streaming platform that stores records in partitioned logs. Topics group related streams; partitions provide ordered append positions called offsets. Brokers store and serve partition replicas, while producers choose partitions and consumers read records.

A record may include a key, value, timestamp, and headers. Key partitioning can keep related events together under a documented partitioner, but adding partitions or changing the partitioner can change placement. Modern Kafka uses a KRaft controller quorum for metadata; older ZooKeeper-based courses describe a different deployment architecture. Learn the concepts separately from version-specific defaults.

## Why it matters

Kafka's unit of ordering, storage, parallelism, and recovery is the partition rather than the topic as a whole.

## What to know

- [ ] Topics, partitions, offsets, brokers, replicas, and record fields
- [ ] Keys, partitioners, keyless records, and partition-count changes
- [ ] Partition leaders versus controller leadership and metadata
- [ ] KRaft architecture versus historical ZooKeeper deployments
- [ ] Client bootstrap/metadata discovery, advertised addresses, security, and local tooling

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Messaging patterns; replication; ordering.

## Learn

- **Primary:** [Apache Kafka: Introduction](https://kafka.apache.org/intro) — Study records, topics, partitions, consumers, and core APIs; separate the retained-log model from particular deployment settings. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-intro" aria-label="Resource details for Apache Kafka: Introduction">Resource details</a>
- **Complementary:** [Confluent: Apache Kafka Fundamentals](https://www.youtube.com/watch?v=B5j3uNBH8X4) — An established Kafka educator's visual overview; this older course predates current KRaft deployments, so use current docs for architecture. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-video" aria-label="Resource details for Confluent: Apache Kafka Fundamentals">Resource details</a>

## Practice

- Use a disposable cluster to create a topic, publish keyed records, and inspect partitions and offsets.
- Draw producer, broker, partition leader, controller quorum, and consumer responsibilities without conflating their leadership scopes.
- Change partition count in a test topic and inspect where subsequent keys land. Explain the order risk for existing entities.

## Readiness check

Trace one record from producer through partition storage to consumption and state the version-specific architecture used.

## Related topics

[Kafka replication, acknowledgements, and durability](/technical-foundations/distributed-systems/kafka-durability/) · [Per-partition versus global ordering](/technical-foundations/distributed-systems/kafka-partition-ordering/) · [Consumer groups, assignment, and rebalancing](/technical-foundations/distributed-systems/kafka-consumer-groups/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
