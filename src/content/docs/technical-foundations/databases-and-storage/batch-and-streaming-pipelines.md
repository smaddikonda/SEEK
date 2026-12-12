---
title: "Batch versus streaming pipelines"
description: "A field guide to Batch versus streaming pipelines."
sidebar:
  order: 35
---

## Definition

Batch processing operates on bounded input, while streaming processes an ongoing sequence. Micro-batching groups a stream into short bounded executions. The appropriate model follows freshness needs, event volume, update semantics, and operating cost rather than a general preference for realtime.

Streams must reason about event time, out-of-order records, windows, watermarks, retained state, and recovery. A watermark is a policy about progress and late data, not proof that no older event will ever arrive. Checkpointing can support recovery, but end-to-end delivery guarantees also depend on sources, sinks, and idempotency. Batch systems need equivalent care with reruns and partial publication.

## Why it matters

Processing mode determines state, failure recovery, late-data behavior, and the cost of meeting freshness goals.

## What to know

- [ ] Bounded/unbounded input, micro-batches, and freshness tradeoffs
- [ ] Event/processing time, windows, watermarks, and late corrections
- [ ] Checkpoints, state growth/expiry, replay, and source retention
- [ ] Sink commits, deduplication, idempotency, and guarantee boundaries
- [ ] Backpressure, lag, resource isolation, and operations

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Transactions; CDC; basic event processing.


## Learn

- **Primary:** [Apache Flink: Timely Stream Processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/) — Study event/processing time and watermarks; follow state and fault-tolerance guides for checkpoint and sink guarantees. <a class="resource-details" href="/start-here/resource-catalog/#db-stream-doc" aria-label="Resource details for Apache Flink: Timely Stream Processing">Resource details</a>

## Practice

- Choose batch or streaming for a daily finance close, fraud alert, and near-realtime dashboard. Set measurable freshness targets.
- Process deliberately out-of-order events into windows. Define what happens before and after the lateness cutoff.
- Crash after writing output but before checkpoint completion. Verify the sink's repeated-write behavior and resulting correctness.

## Readiness check

Defend a processing model and explain its late-data, restart, state, and sink guarantees.

## Related topics

[CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/) · [Pipeline orchestration, dependencies, and backfills](/technical-foundations/databases-and-storage/pipeline-orchestration/) · [Freshness, completeness, and cost](/technical-foundations/databases-and-storage/data-platform-operations/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
