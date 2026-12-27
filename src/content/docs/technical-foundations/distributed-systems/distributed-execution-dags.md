---
title: "Distributed execution and DAGs"
description: "Execution graphs reveal parallelism, materialization, failure recovery and scheduling costs."
sidebar:
  order: 38
---

## What it is

A directed acyclic graph represents computations and dependencies. Engines compile logical transformations into physical operators, divide them into stages and execute partition-level tasks. Narrow dependencies can pipeline locally; wide dependencies often require repartitioning and materialization. Lineage or checkpoints enable recovery with recomputation or restored data. An orchestration DAG coordinates jobs, whereas an execution DAG plans work inside a job.

## Why it matters

Execution graphs reveal parallelism, materialization, failure recovery and scheduling costs.

## What to know

- [ ] Logical versus physical plan; jobs, stages and tasks
- [ ] Narrow versus wide dependencies and stage boundaries
- [ ] Lazy evaluation, pipelining and materialization
- [ ] Lineage, checkpointing, retry and speculative work
- [ ] Resource scheduling and orchestration DAG versus execution DAG

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** MapReduce and dependency graphs.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Spark: RDD programming guide](https://spark.apache.org/docs/latest/rdd-programming-guide.html) — Select transformations, actions and shuffle sections.
- **Read · article or guide:** [Spark: Cluster mode overview](https://spark.apache.org/docs/latest/cluster-overview.html) — Trace driver, executors and tasks.
- **Read · article or guide:** [Spark: Job scheduling](https://spark.apache.org/docs/latest/job-scheduling.html) — Review scheduling and resource sharing.
- **Read · article or guide:** [Zaharia et al.: Resilient distributed datasets](https://www.usenix.org/conference/nsdi12/technical-sessions/presentation/zaharia) — Read lineage and recovery sections.
- **Read · article or guide:** [Spark: Web UI](https://spark.apache.org/docs/latest/web-ui.html) — Interpret stages, tasks and shuffle metrics.
- **Read · article or guide:** [Airflow: DAGs](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html) — Contrast orchestration DAGs and execution graphs.
- **Watch · YouTube:** [Spark architecture explained](https://www.youtube.com/watch?v=P2GNeQfOpvo) — Distinguish driver and executors.
- **Watch · YouTube:** [Spark code execution flow and DAG stages](https://www.youtube.com/watch?v=d9iygGzKP1E) — Trace stage boundaries.

## Practice

- Draw an execution graph for filter, join and grouped aggregation; label wide dependencies.
- Simulate executor loss and decide what must be recomputed.
- Compare the graph with an orchestration DAG containing ingestion and publication jobs.

## Readiness check

Explain stage boundaries and recovery for a distributed query, including its critical path and resource bottleneck.

## Related topics

- [MapReduce and distributed aggregation](/technical-foundations/distributed-systems/mapreduce/)
- [Distributed joins and shuffling](/technical-foundations/distributed-systems/distributed-joins-and-shuffling/)
- [Pipeline orchestration, dependencies, and backfills](/technical-foundations/databases-and-storage/pipeline-orchestration/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
