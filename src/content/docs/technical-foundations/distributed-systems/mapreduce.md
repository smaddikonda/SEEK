---
title: "MapReduce and distributed aggregation"
description: "MapReduce makes data movement, grouping and recovery explicit in batch computation."
sidebar:
  order: 37
---

## What it is

MapReduce partitions bounded input, maps records to intermediate keys and values, shuffles matching keys to reducers, then writes results. Combiners can reduce transferred data when the operation permits partial aggregation. Parallelism depends on partitions and key distribution. Durable materialization allows task retry but adds I/O and latency; chained jobs motivate richer execution graphs.

## Why it matters

MapReduce makes data movement, grouping and recovery explicit in batch computation.

## What to know

- [ ] Input splits, map, partition, shuffle, reduce and output
- [ ] Combiners and associative/commutative aggregation
- [ ] Data locality, serialization and shuffle cost
- [ ] Task retries, speculative execution and side-effect constraints
- [ ] Hot keys, multi-stage jobs and limits of the model

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Partitioning, hashing and partial failure.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google: MapReduce paper](https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/) — Read the programming model and execution overview.
- **Read · article or guide:** [Hadoop: MapReduce tutorial](https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html) — Trace map, shuffle, reduce and failure.
- **Read · article or guide:** [Spark: RDD programming guide](https://spark.apache.org/docs/latest/rdd-programming-guide.html) — Select transformations, actions and shuffle sections.
- **Read · article or guide:** [Zaharia et al.: Resilient distributed datasets](https://www.usenix.org/conference/nsdi12/technical-sessions/presentation/zaharia) — Read lineage and recovery sections.
- **Read · article or guide:** [Beam: Programming guide](https://beam.apache.org/documentation/programming-guide/) — Select pipeline graph, grouping and windows.
- **Read · article or guide:** [Spark: SQL performance tuning](https://spark.apache.org/docs/latest/sql-performance-tuning.html) — Read joins, shuffle partitions and adaptive execution.
- **Watch · YouTube:** [Lindsey Kuper: MapReduce types and fault tolerance](https://www.youtube.com/watch?v=sB9uiD-IUI0) — Study the computation model and recovery.
- **Watch · YouTube:** [Lindsey Kuper: MapReduce lecture](https://www.youtube.com/watch?v=sGuGBkH79iI) — Study computation and shuffle.

## Practice

- Map and reduce word counts across three partitions, tracing intermediate records.
- Compare bytes shuffled with and without safe local pre-aggregation.
- Simulate one task retry and verify final counts are not duplicated.

## Readiness check

Trace a batch aggregation, explain where network and disk costs arise, and identify when MapReduce is a poor fit.

## Related topics

- [Distributed execution and DAGs](/technical-foundations/distributed-systems/distributed-execution-dags/)
- [Partitioning](/technical-foundations/databases-and-storage/partitioning/)
- [Data skew and compute partitioning](/technical-foundations/distributed-systems/data-skew-and-partitioning/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
