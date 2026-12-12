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


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: How Kafka Works](https://www.youtube.com/watch?v=jY02MB-sz8I) — Watch the architecture overview; deployment details in this older lesson may differ from current KRaft clusters.
- **YouTube lecture:** [Martin Kleppmann: Quorums](https://www.youtube.com/watch?v=uNxl3BFcKSA) — Work through quorum intersection and stale-read examples.
- **Scoped design guide:** [Confluent: Kafka replication](https://docs.confluent.io/kafka/design/replication.html) — Read leaders, followers, ISR, high watermarks, and failure cases.
- **Scoped design guide:** [Confluent: Kafka message delivery guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Separate producer retry guarantees, consumer progress, and transactional effect scope.
- **Scoped reference:** [Apache Kafka: Producer configs](https://kafka.apache.org/44/configuration/producer-configs/) — Read acks, enable.idempotence, retries, max.in.flight, linger.ms, and delivery.timeout.ms; match your client version.
- **Scoped reference:** [Apache Kafka: Topic configs](https://kafka.apache.org/44/configuration/topic-configs/) — Read cleanup.policy, retention, min.insync.replicas, and delete.retention.ms for the chosen topic.
- **University notes, selected sections:** [Cambridge: Replication and quorums](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=48) — Read section 5 and work through the remote-state and quorum examples.
- **Illustrated guide:** [Confluent: Kafka introduction](https://docs.confluent.io/kafka/introduction.html) — Read events, topics, partitions, keys, and the producer/consumer model.

For precise details after the introductions:

- **Optional reference:** [Apache Kafka: Design](https://kafka.apache.org/44/design/design/) — Select log, replication, partitioning, producer/consumer, and delivery sections; match documentation to the deployed version. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-design" aria-label="Resource details for Apache Kafka: Design">Resource details</a>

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

