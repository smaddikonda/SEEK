---
title: "Distributed joins and shuffling"
description: "Distributed joins trade network, memory and sorting cost for co-location of matching rows."
sidebar:
  order: 39
---

## What it is

A shuffle redistributes records across workers by key or range. Partitioned hash and sort-merge joins move both sides when needed; a broadcast join replicates a sufficiently small side; colocated joins avoid redistribution when layouts agree. The planner estimates cardinalities and sizes, but runtime skew or memory limits can change the best plan. Join semantics still determine correctness and output size.

## Why it matters

Distributed joins trade network, memory and sorting cost for co-location of matching rows.

## What to know

- [ ] Shuffle partitioning, network transfer, serialization and spill
- [ ] Broadcast, partitioned hash and sort-merge joins
- [ ] Co-partitioning, filtering, projection and pre-aggregation
- [ ] Cardinality estimates, build side, memory and output explosion
- [ ] Adaptive plans and interpretation of runtime metrics

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Joins, partitioning and execution DAGs.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Spark: SQL performance tuning](https://spark.apache.org/docs/latest/sql-performance-tuning.html) — Read joins, shuffle partitions and adaptive execution.
- **Read · article or guide:** [Spark: Web UI](https://spark.apache.org/docs/latest/web-ui.html) — Interpret stages, tasks and shuffle metrics.
- **Read · article or guide:** [Spark: RDD programming guide](https://spark.apache.org/docs/latest/rdd-programming-guide.html) — Select transformations, actions and shuffle sections.
- **Read · article or guide:** [Spark: SQL getting started](https://spark.apache.org/docs/latest/sql-getting-started.html) — Explore declarative plans and actions.
- **Read · article or guide:** [Spark: Tuning guide](https://spark.apache.org/docs/latest/tuning.html) — Compare serialization, memory and parallelism.
- **Read · article or guide:** [Beam: Programming guide](https://beam.apache.org/documentation/programming-guide/) — Select pipeline graph, grouping and windows.
- **Watch · YouTube:** [Data Engineer Academy: Adaptive query execution](https://www.youtube.com/watch?v=t4RuIyaLWlA) — Compare broadcast and sort-merge joins.
- **Watch · YouTube:** [Ease With Data: Understanding shuffle](https://www.youtube.com/watch?v=PHVFDgk3lok) — Inspect shuffle costs.

## Practice

- Estimate data moved by two plans joining a large fact dataset and small dimension.
- Compare a broadcast join with a partitioned join when memory is constrained.
- Inspect a toy physical plan and explain a high shuffle or spill metric.

## Readiness check

Choose and defend a join strategy using data size, distribution, memory, selectivity and semantic correctness.

## Related topics

- [Joins and window functions](/technical-foundations/databases-and-storage/joins-and-window-functions/)
- [Query plans](/technical-foundations/databases-and-storage/query-plans/)
- [Distributed execution and DAGs](/technical-foundations/distributed-systems/distributed-execution-dags/)
- [Data skew and compute partitioning](/technical-foundations/distributed-systems/data-skew-and-partitioning/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
