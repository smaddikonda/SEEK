---
title: "Offsets, checkpointing, lag, and recovery"
description: "A field guide to Offsets, checkpointing, lag, and recovery."
sidebar:
  order: 27
---

## Definition

A Kafka offset identifies a record's position in one partition. A committed consumer offset conventionally records the next position the group should resume from. Fetched position, processed position, committed position, and externally visible effect are separate states.

Committing before an effect can lose work on restart; committing afterward can repeat it. Concurrent processing also requires tracking a contiguous completed prefix rather than the largest completed offset. Lag is useful but offset distance is not always a count of useful pending business records. Retention, compaction, stalled partitions, and wall-clock age affect interpretation and recovery.

## Why it matters

Correct progress tracking prevents loss and makes backlog and restart behavior understandable.

## What to know

- [ ] Partition offsets; fetched/processed/committed positions and next-offset convention
- [ ] Automatic/manual commits, commit errors, and rebalance ownership
- [ ] Contiguous progress under concurrent processing; checkpoints and sink state
- [ ] Offset/time lag, retained history, reset policy, and out-of-range recovery
- [ ] Seek, rewind, replay groups, state restoration, and observability

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Kafka consumer groups; delivery semantics.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **YouTube lesson:** [Confluent: How Kafka Works](https://www.youtube.com/watch?v=jY02MB-sz8I) — Watch the architecture overview; deployment details in this older lesson may differ from current KRaft clusters.
- **Short video lesson and transcript:** [Confluent Kafka 101: Consumers](https://developer.confluent.io/courses/apache-kafka/consumers/) — Read positions, polling, groups, and recovery from the last committed offset.
- **Illustrated design guide:** [Confluent: Kafka consumer design](https://docs.confluent.io/kafka/design/consumer-design.html) — Trace group assignment, pull/fetch behavior, offsets, and failure recovery.
- **Scoped reference:** [Apache Kafka: Consumer configs](https://kafka.apache.org/44/configuration/consumer-configs/) — Read group.id, enable.auto.commit, max.poll.interval.ms, isolation.level, and auto.offset.reset.
- **Scoped design guide:** [Confluent: Kafka message delivery guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Separate producer retry guarantees, consumer progress, and transactional effect scope.
- **Illustrated design guide:** [Confluent: Kafka log compaction](https://docs.confluent.io/kafka/design/log_compaction.html) — Trace keyed updates, tombstones, dirty segments, and state reconstruction.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.

## Practice

- Crash immediately before and after committing progress and inspect which effects repeat or disappear.
- Complete offsets 10 and 12 while 11 remains unfinished. Derive the safe committed next offset.
- Recover a consumer whose position predates retained history. Define reset, resnapshot, or reconciliation rather than silently skipping.

## Readiness check

Trace a restart from durable progress and justify lag measurements plus the recovery path when input history is unavailable.

## Related topics

[Consumer groups, assignment, and rebalancing](/technical-foundations/distributed-systems/kafka-consumer-groups/) · [Retention, replay, compaction, and tombstones](/technical-foundations/distributed-systems/kafka-retention-and-compaction/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

