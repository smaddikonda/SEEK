---
title: "Retention, replay, compaction, and tombstones"
description: "A field guide to Retention, replay, compaction, and tombstones."
sidebar:
  order: 31
---

## Definition

Kafka retention bounds how long or how much log data is retained under configured policies. Consumers do not generally delete records by reading them. A slow or new consumer can only replay history still available, and segment-level cleanup is not an exact per-record expiry clock.

Log compaction retains useful keyed state by eventually removing superseded values. It is not immediate deduplication or a full immutable business history. Tombstones represent deletion for keyed records and have their own retention considerations. Restoring a stateful consumer requires compatible snapshots and enough retained changes, including deletions, to reach a correct state.

## Why it matters

Retention is part of the recovery contract, and compaction changes what a replay can reconstruct.

## What to know

- [ ] Time/size retention, segments, delete versus compact cleanup policies
- [ ] Keyed compaction, latest values, duplicate versions, and null keys
- [ ] Tombstones, delete retention, restore windows, and missed deletions
- [ ] Replay horizon, offset gaps, earliest/latest reset, and snapshots
- [ ] Disk pressure, legal deletion limits, backups, and consumer recovery

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Kafka offsets; retention; stateful processing.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: How Kafka Works](https://www.youtube.com/watch?v=jY02MB-sz8I) — Watch the architecture overview; deployment details in this older lesson may differ from current KRaft clusters.
- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **Illustrated design guide:** [Confluent: Kafka log compaction](https://docs.confluent.io/kafka/design/log_compaction.html) — Trace keyed updates, tombstones, dirty segments, and state reconstruction.
- **Scoped reference:** [Apache Kafka: Topic configs](https://kafka.apache.org/44/configuration/topic-configs/) — Read cleanup.policy, retention, min.insync.replicas, and delete.retention.ms for the chosen topic.
- **Short video lesson and transcript:** [Confluent Kafka 101: Topics](https://developer.confluent.io/courses/apache-kafka/topics/) — Study append-only partitions, keys, offsets, retention, and replay.
- **Scoped reference:** [Apache Kafka: Consumer configs](https://kafka.apache.org/44/configuration/consumer-configs/) — Read group.id, enable.auto.commit, max.poll.interval.ms, isolation.level, and auto.offset.reset.
- **Hands-on tutorial:** [Apache Flink: Working with State](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/state/) — Compare keyed/operator state and inspect state TTL and checkpoint assumptions.
- **Illustrated design guide:** [Confluent: Kafka consumer design](https://docs.confluent.io/kafka/design/consumer-design.html) — Trace group assignment, pull/fetch behavior, offsets, and failure recovery.

For precise details after the introductions:

- **Optional reference:** [Apache Kafka: Log Compaction](https://kafka.apache.org/44/design/design/#log-compaction) — Study keyed state, compaction guarantees, and tombstone retention within the design guide. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-compaction" aria-label="Resource details for Apache Kafka: Log Compaction">Resource details</a>

## Practice

- Recover a projection from a compacted topic containing updates and tombstones. Explain what historical questions cannot be answered.
- Plan recovery after a consumer is offline longer than tombstone retention. Identify whether an old snapshot is still safe.
- Set retention from maximum outage plus replay time and headroom. Model storage and alert before recovery history is exhausted.

## Readiness check

Explain exactly which state and history remain recoverable after deletion or compaction and for how long.

## Related topics

[Offsets, checkpointing, lag, and recovery](/technical-foundations/distributed-systems/kafka-offsets-and-recovery/) · [Event sourcing](/technical-foundations/distributed-systems/event-sourcing/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/) · [Retention](/technical-foundations/databases-and-storage/retention/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

