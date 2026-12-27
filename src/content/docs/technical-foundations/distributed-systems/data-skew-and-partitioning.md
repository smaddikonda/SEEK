---
title: "Data skew and compute partitioning"
description: "Uneven work means the slowest partition can dictate the entire stage latency."
sidebar:
  order: 40
---

## What it is

Data skew occurs when partitions receive unequal bytes, records or computation. Hot keys, uneven file sizes and expensive records can cause stragglers, spill or queue buildup. Mitigation depends on cause: range/hash choice, salting with a correct re-aggregation, splitting large partitions, pre-aggregation, broadcast or adaptive execution. More partitions alone cannot split a single dominant key.

## Why it matters

Uneven work means the slowest partition can dictate the entire stage latency.

## What to know

- [ ] Partition count, key distribution and task granularity
- [ ] Hot keys, stragglers and tail latency
- [ ] Shuffle metrics, partition sizes, spills and task durations
- [ ] Salting, two-stage aggregation, splitting and adaptive execution
- [ ] Correctness, ordering, overhead and repartitioning costs

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Partitioning and distributed joins.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Spark: SQL performance tuning](https://spark.apache.org/docs/latest/sql-performance-tuning.html) — Read joins, shuffle partitions and adaptive execution.
- **Read · article or guide:** [Spark: Web UI](https://spark.apache.org/docs/latest/web-ui.html) — Interpret stages, tasks and shuffle metrics.
- **Read · article or guide:** [Spark: Tuning guide](https://spark.apache.org/docs/latest/tuning.html) — Compare serialization, memory and parallelism.
- **Read · article or guide:** [Spark: RDD programming guide](https://spark.apache.org/docs/latest/rdd-programming-guide.html) — Select transformations, actions and shuffle sections.
- **Read · article or guide:** [Hadoop: MapReduce tutorial](https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html) — Trace map, shuffle, reduce and failure.
- **Read · article or guide:** [Google: MapReduce paper](https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/) — Read the programming model and execution overview.
- **Watch · YouTube:** [Philipp Brunenberg: Spark performance problem](https://www.youtube.com/watch?v=UyzOyifQx5s) — Find skew from runtime evidence.
- **Watch · YouTube:** [Harsha Guggilla: Shuffle, skew and broadcast](https://www.youtube.com/watch?v=ZpWa2JRf8Mw) — Compare mitigation choices.

## Practice

- Build a synthetic distribution where one key owns most rows; estimate partition loads.
- Design a salted aggregation and prove it preserves the unsalted totals.
- Compare mitigation for large files, hot keys and CPU-heavy records.

## Readiness check

Identify skew from a task-duration distribution and defend a mitigation that preserves result semantics.

## Related topics

- [Partitioning](/technical-foundations/databases-and-storage/partitioning/)
- [Partition pruning, file sizing, and compaction](/technical-foundations/databases-and-storage/file-layout-and-compaction/)
- [Distributed joins and shuffling](/technical-foundations/distributed-systems/distributed-joins-and-shuffling/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
