---
title: "Event time, windows, watermarks, and late data"
description: "A field guide to Event time, windows, watermarks, and late data."
sidebar:
  order: 34
---

## Definition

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

- **Primary:** [Apache Flink: Timely Stream Processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/) — Study event time, processing time, and watermarks; follow window/state guides for complete correction and recovery behavior. <a class="resource-details" href="/start-here/resource-catalog/#db-stream-doc" aria-label="Resource details for Apache Flink: Timely Stream Processing">Resource details</a>
- **Complementary:** [Apache Flink: Windows](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/) — Study windows, triggers, allowed lateness, state cleanup, and side outputs using a selected example. <a class="resource-details" href="/start-here/resource-catalog/#ds-flink-windows" aria-label="Resource details for Apache Flink: Windows">Resource details</a>

## Practice

- Calculate hourly counts from deliberately late and out-of-order events. Document which outputs are provisional or final.
- Make one input partition idle and observe watermark progress. Define an idle-source policy and its late-data consequence.
- Correct a published aggregate after the accepted lateness window. Design a side path or backfill with versioned results.

## Readiness check

Demonstrate the window result and state lifecycle for on-time, late, extremely late, and replayed records.

## Related topics

[Stream processing](/technical-foundations/distributed-systems/stream-processing/) · [Per-partition versus global ordering](/technical-foundations/distributed-systems/kafka-partition-ordering/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
