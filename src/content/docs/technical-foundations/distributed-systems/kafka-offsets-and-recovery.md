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

- **Primary:** [Apache Kafka: Consumer Configs](https://kafka.apache.org/44/configuration/consumer-configs/) — Study group identity, commits, polling, isolation, and reset policies; protocol-specific options vary by client/version. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-consumer" aria-label="Resource details for Apache Kafka: Consumer Configs">Resource details</a>
- **Complementary:** [Confluent: Kafka Message Delivery Guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Study producer and consumer guarantees and Kafka transaction boundaries; external effects require separate protection. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-delivery" aria-label="Resource details for Confluent: Kafka Message Delivery Guarantees">Resource details</a>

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
