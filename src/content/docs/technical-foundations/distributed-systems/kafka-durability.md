---
title: "Kafka replication, acknowledgements, and durability"
description: "A field guide to Kafka replication, acknowledgements, and durability."
sidebar:
  order: 24
---

## Definition

Kafka replicates topic partitions and elects a leader for each partition. Followers that meet the protocol's requirements belong to the in-sync replica set. Producer acknowledgement settings and the minimum in-sync replica policy affect when writes succeed or fail.

With acks=all, successful acknowledgement depends on the current in-sync replicas and configured admission rules; replication factor alone is not the durability contract. Unsafe leader election can trade availability for possible data loss. Broker failure, correlated disk loss, controller availability, and retention have different consequences. A producer timeout can still leave the append outcome uncertain.

## Why it matters

Durability must be defended from actual acknowledgements and failure assumptions, not a configured copy count.

## What to know

- [ ] Replication factor, partition leaders, ISR, and follower lag
- [ ] acks=0/1/all; min.insync.replicas and write rejection
- [ ] Leader election, unclean recovery policies, and acknowledged data
- [ ] High watermark/committed visibility, lagging replicas, and fetch behavior
- [ ] Controller quorum versus data replication; failure domains and durability monitoring

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Kafka fundamentals; quorums; delivery semantics.

## Learn

- **Primary:** [Apache Kafka: Design](https://kafka.apache.org/44/design/design/) — Select log, replication, partitioning, producer/consumer, and delivery sections; match documentation to the deployed version. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-design" aria-label="Resource details for Apache Kafka: Design">Resource details</a>
- **Complementary:** [Apache Kafka: Producer Configs](https://kafka.apache.org/44/configuration/producer-configs/) — Study acks, idempotence, batching, compression, in-flight requests, and timeout interactions; defaults are version-specific. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-producer" aria-label="Resource details for Apache Kafka: Producer Configs">Resource details</a>

## Practice

- Compare replication factor three with acks=1 and with acks=all plus minimum ISR two. Trace leader loss and follower lag.
- Simulate an unavailable replica in a disposable cluster and observe when writes are rejected versus acknowledged.
- Define recovery when only an out-of-date replica remains. State the data-loss risk before changing election policy.

## Readiness check

Explain which failures an acknowledged record survives under a specified configuration and which outcomes remain uncertain.

## Related topics

[Replication](/technical-foundations/distributed-systems/replication/) · [Kafka producers, batching, and idempotent writes](/technical-foundations/distributed-systems/kafka-producers/) · [Transactions and exactly-once boundaries](/technical-foundations/distributed-systems/kafka-exactly-once/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
