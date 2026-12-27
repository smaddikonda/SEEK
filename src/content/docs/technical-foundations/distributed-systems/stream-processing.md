---
title: "Stream processing"
description: "A continuously running handler becomes a stateful distributed system when it aggregates, joins, or recovers work."
sidebar:
  order: 17
---

## What it is

Stream processing continuously transforms an unbounded sequence of records, sometimes maintaining state across keys and time windows. Operations range from filtering and enrichment to joins and aggregations. Partitioning determines where related state lives and which work can run independently.

Recovery combines replayable inputs, checkpoints or logged state, and sink behavior. Backpressure and retained state constrain capacity. Correctness also depends on record identity, ordering, late data, and changes to processing logic. This topic addresses the processing model; platform-specific pages cover Kafka clients and the database track covers analytical pipeline governance.

## Why it matters

A continuously running handler becomes a stateful distributed system when it aggregates, joins, or recovers work.

## What to know

- [ ] Stateless/stateful transforms, keyed state, repartitioning, and joins
- [ ] Bounded/unbounded inputs; event versus processing time
- [ ] Checkpoints, changelogs, restore, source positions, and sink commits
- [ ] Backpressure, state growth, late data, and operational limits
- [ ] Determinism, replay, upgrades, correction, and guarantee scope

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Delivery semantics; partitioning; basic aggregation.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Video course introduction:** [Confluent: Apache Flink 101](https://developer.confluent.io/courses/apache-flink/intro/) — Start with streams, tables, event time, and stateful computation; select lessons for your gaps.
- **YouTube lesson:** [Confluent: Event Time and Watermarks](https://www.youtube.com/watch?v=sdhwpUAjqaI) — Compare processing time and event time and trace watermark-driven progress.
- **YouTube tutorial:** [Confluent: Windowing and Watermarks in Flink](https://www.youtube.com/watch?v=j1Ud8blbMKo) — Follow Java window operators and watermark examples; basic Java and stream concepts help.
- **Illustrated guide:** [Apache Flink: Timely Stream Processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/) — Read event time, processing time, and watermark progress before window examples.
- **Hands-on tutorial:** [Apache Flink: Working with State](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/state/) — Compare keyed/operator state and inspect state TTL and checkpoint assumptions.
- **Scoped implementation guide:** [Apache Flink: Checkpointing](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/checkpointing/) — Trace source positions, operator snapshots, checkpoint completion, and restore.
- **Scoped tutorial:** [Apache Flink: Windows](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/) — Work one tumbling-window example, then read triggers, allowed lateness, and side outputs.
- **Scoped tutorial:** [Apache Beam: Programming Guide](https://beam.apache.org/documentation/programming-guide/) — Read only windowing, watermarks/late data, triggers, and state/timers; run one bounded example first.

For precise details after the introductions:

- **Optional reference:** [Apache Flink: Stateful Stream Processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/) — Study keyed state, recovery, checkpoints, and source/sink boundaries; exact support depends on connectors and version. <a class="resource-details" href="/start-here/resource-catalog/#ds-flink-state" aria-label="Resource details for Apache Flink: Stateful Stream Processing">Resource details</a>

## Practice

- Build a keyed count with restartable state and verify results after a crash and replay.
- Join two streams with unequal arrival delays. Define retention, unmatched records, and late correction behavior.
- Change aggregation logic and plan a state migration or full replay while bounding resource use.

## Readiness check

Explain where state lives and how inputs, state, and outputs remain consistent during recovery.

## Related topics

- [Apache Flink and stateful stream processing](/technical-foundations/distributed-systems/apache-flink-and-stateful-processing/)
- [Event time, windows, watermarks, and late data](/technical-foundations/distributed-systems/event-time-and-watermarks/)
- [Offsets, checkpointing, lag, and recovery](/technical-foundations/distributed-systems/kafka-offsets-and-recovery/)
- [Overload and backpressure](/technical-foundations/distributed-systems/overload-and-backpressure/)
- [Batch versus streaming pipelines](/technical-foundations/databases-and-storage/batch-and-streaming-pipelines/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
