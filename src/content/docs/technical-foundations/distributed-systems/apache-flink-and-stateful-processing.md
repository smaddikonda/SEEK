---
title: "Apache Flink and stateful stream processing"
description: "Unbounded processing must preserve state and progress across failures while handling late data."
sidebar:
  order: 42
---

## What it is

Flink runs distributed operators over bounded or unbounded streams. Keyed state is partitioned by key; event-time watermarks and timers drive progress. Coordinated checkpoints capture operator state and source progress; recovery restores state and replays records. End-to-end exactly-once effects also require compatible source and sink protocols. Savepoints support planned operational changes; state growth, backpressure and recovery cost must be managed.

## Why it matters

Unbounded processing must preserve state and progress across failures while handling late data.

## What to know

- [ ] Operator graph, parallel subtasks, keyBy and state ownership
- [ ] Event time, watermarks, timers, windows and lateness
- [ ] Checkpoints, barriers, state backends, savepoints and restore
- [ ] End-to-end guarantee scope, source replay and sink commit
- [ ] Backpressure, state TTL, rescaling and checkpoint cost

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Stream processing, event time and delivery semantics.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Flink: Stateful stream processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/) — Trace keyed state and restore guarantees.
- **Read · article or guide:** [Flink: Timely stream processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/) — Review event time and watermarks.
- **Read · article or guide:** [Flink: Architecture](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/flink-architecture/) — Identify job managers, task managers and dataflow.
- **Read · article or guide:** [Flink: Checkpointing](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/fault-tolerance/checkpointing/) — Review checkpoint modes and sources.
- **Read · article or guide:** [Flink: DataStream training](https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/overview/) — Work through keyed state and time examples.
- **Read · article or guide:** [Flink: Monitoring back pressure](https://nightlies.apache.org/flink/flink-docs-stable/docs/ops/monitoring/back_pressure/) — Interpret backpressure signals.
- **Watch · YouTube:** [Flink Forward: Rundown of checkpoints](https://www.youtube.com/watch?v=hoLeQjoGBkQ) — Follow checkpoint consistency.
- **Watch · YouTube:** [Flink Forward: Efficient checkpointing](https://www.youtube.com/watch?v=dWQ24wERItM) — Consider state costs.

## Practice

- Sketch a keyed counter pipeline with late events and deduplication.
- Simulate failure after a checkpoint; trace source replay, state restoration and sink effects.
- Compare low-latency streaming with scheduled batch and defend a workload choice.

## Readiness check

Explain recovery of an unbounded pipeline with keyed state, including what exactly-once does and does not cover.

## Related topics

- [Stream processing](/technical-foundations/distributed-systems/stream-processing/)
- [Event time, windows, watermarks, and late data](/technical-foundations/distributed-systems/event-time-and-watermarks/)
- [Delivery semantics](/technical-foundations/distributed-systems/delivery-semantics/)
- [Duplicate processing and external side effects](/technical-foundations/distributed-systems/kafka-external-effects/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
