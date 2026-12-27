---
title: "Event time, windows, watermarks, and late data"
description: "Time-based results need explicit completeness and correction policies to remain meaningful under delayed arrival."
sidebar:
  order: 34
---

## What it is

Event time records when an event occurred according to its source; processing time records when an operator handles it. Event-time windows group records by business time rather than arrival schedule. Clock error and source semantics still affect what that timestamp means.

Watermarks express a system's progress estimate and help decide when to produce or finalize results. They do not prove that no older record can ever arrive. Idle partitions, out-of-order events, and slow inputs complicate progress. Allowed lateness, correction policy, state retention, and sink updates determine what happens after a result has been emitted.

## Why it matters

Time-based results need explicit completeness and correction policies to remain meaningful under delayed arrival.

## What to know

- [ ] Event/ingest/processing time; timestamp extraction and source clocks
- [ ] Tumbling/sliding/session windows; keyed state and time bounds
- [ ] Watermarks, out-of-order assumptions, idle sources, and stalled progress
- [ ] Triggers, allowed lateness, updates/retractions, and finalization
- [ ] State expiry, late side outputs, replay, and deterministic testing

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Stream processing; clocks and ordering.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube lesson:** [Confluent: Event Time and Watermarks](https://www.youtube.com/watch?v=sdhwpUAjqaI) — Compare processing time and event time and trace watermark-driven progress.
- **YouTube tutorial:** [Confluent: Windowing and Watermarks in Flink](https://www.youtube.com/watch?v=j1Ud8blbMKo) — Follow Java window operators and watermark examples; basic Java and stream concepts help.
- **Illustrated guide:** [Apache Flink: Timely Stream Processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/) — Read event time, processing time, and watermark progress before window examples.
- **Hands-on guide:** [Apache Flink: Generating Watermarks](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/event-time/generating_watermarks/) — Configure timestamp extraction, bounded out-of-orderness, idleness, and watermark alignment.
- **Scoped tutorial:** [Apache Flink: Windows](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/) — Work one tumbling-window example, then read triggers, allowed lateness, and side outputs.
- **Hands-on tutorial:** [Apache Flink: Working with State](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/state/) — Compare keyed/operator state and inspect state TTL and checkpoint assumptions.
- **Scoped tutorial:** [Apache Beam: Programming Guide](https://beam.apache.org/documentation/programming-guide/) — Read only windowing, watermarks/late data, triggers, and state/timers; run one bounded example first.
- **Video course introduction:** [Confluent: Apache Flink 101](https://developer.confluent.io/courses/apache-flink/intro/) — Start with streams, tables, event time, and stateful computation; select lessons for your gaps.

## Practice

- Calculate hourly counts from deliberately late and out-of-order events. Document which outputs are provisional or final.
- Make one input partition idle and observe watermark progress. Define an idle-source policy and its late-data consequence.
- Correct a published aggregate after the accepted lateness window. Design a side path or backfill with versioned results.

## Readiness check

Demonstrate the window result and state lifecycle for on-time, late, extremely late, and replayed records.

## Related topics

- [Apache Flink and stateful stream processing](/technical-foundations/distributed-systems/apache-flink-and-stateful-processing/)
- [Stream processing](/technical-foundations/distributed-systems/stream-processing/)
- [Per-partition versus global ordering](/technical-foundations/distributed-systems/kafka-partition-ordering/)
- [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
