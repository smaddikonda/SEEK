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

- **Primary:** [Apache Kafka: Log Compaction](https://kafka.apache.org/44/design/design/#log-compaction) — Study keyed state, compaction guarantees, and tombstone retention within the design guide. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-compaction" aria-label="Resource details for Apache Kafka: Log Compaction">Resource details</a>
- **Complementary:** [Apache Kafka: Topic Configs](https://kafka.apache.org/44/configuration/topic-configs/) — Study retention, cleanup policies, delete retention, minimum ISR, and related limits; match settings to server version. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-topic-config" aria-label="Resource details for Apache Kafka: Topic Configs">Resource details</a>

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
