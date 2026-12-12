---
title: "Freshness, completeness, and cost"
description: "A field guide to Freshness, completeness, and cost."
sidebar:
  order: 41
---

## Definition

Data-platform operations measure whether datasets arrive on time, contain the expected information, and consume acceptable resources. Job success, event arrival, and query success are partial signals. Freshness can be measured from event time, source commit time, or publication time, and those choices answer different questions.

Useful service objectives connect dataset behavior to consumer needs. Monitoring should distinguish missing input, stalled processing, growing lag, failed publication, and naturally quiet sources. Cost requires attribution across scans, compute, requests, storage, and maintenance. Recovery and backfills can produce large spending spikes even while restoring correctness.

## Why it matters

Reliable data products need observable output guarantees and cost controls, not only green task dashboards.

## What to know

- [ ] Event/source/ingest/publish timestamps; lag and freshness definitions
- [ ] Completeness signals, volume expectations, reconciliation, and quiet-source handling
- [ ] Dataset SLOs, dependency-aware alerts, ownership, and runbooks
- [ ] Compute/scan/request/storage/transfer costs; budgets and attribution
- [ ] Backfills, maintenance, skew, autoscaling, overload, and recovery verification

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Pipeline orchestration; data quality; analytical storage.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [Confluent: Checkpoints and recovery](https://www.youtube.com/watch?v=zkWa2ZDjwb4) — Video · Trace state snapshots, restart, and sink/source recovery boundaries.
- [DataHub: Investigating data quality issues](https://www.youtube.com/watch?v=i1HqnMmXzBQ) — Video · Watch the ownership, context, and investigation workflow; this is a product-specific operational example.

### Read and practice

- **Start here:** [dbt: Source freshness](https://docs.getdbt.com/docs/deploy/source-freshness) — Tutorial · Choose freshness thresholds and understand their measurement boundary.
- **Explore:** [dbt: Data tests](https://docs.getdbt.com/docs/build/data-tests) — Tutorial · Add uniqueness, not-null, relationships, and custom invariant tests.
- **Explore:** [Apache Airflow: Best practices](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html) — Practical guide · Select transaction-like tasks, partitions, and repeatable output.
- **Explore:** [Apache Airflow: DAG runs](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html) — Focused guide · Trace data intervals, catchup, and reprocessing.
- **Explore:** [Snowflake: Understanding compute cost](https://docs.snowflake.com/en/user-guide/cost-understanding-compute) — Practical guide · Trace warehouse billing and attribution.
- **Explore:** [Google SRE: Data integrity](https://sre.google/sre-book/data-integrity/) — Open book chapter · Focus on recovery, restore tests, and corruption detection.
- **Explore:** [Apache Flink: Stateful stream processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/) — Concept tutorial · Follow checkpoints, state, and recovery boundaries.

### Further reading and reference

- **Reference:** [Google SRE Workbook: Data Processing Pipelines](https://sre.google/workbook/data-processing/) — Study correctness, freshness, monitoring, and operational tradeoffs for data pipelines; adapt objectives to consumers. <a class="resource-details" href="/start-here/resource-catalog/#db-data-slo-doc" aria-label="Resource details for Google SRE Workbook: Data Processing Pipelines">Resource details</a>
- **Reference:** [BigQuery: Estimate and control query costs](https://cloud.google.com/bigquery/docs/best-practices-costs) — Concrete examples of scan estimates, query limits, and cost controls; pricing and billing modes are product-specific. <a class="resource-details" href="/start-here/resource-catalog/#db-cost-doc" aria-label="Resource details for BigQuery: Estimate and control query costs">Resource details</a>

## Practice

- Define freshness and completeness objectives for a business dashboard, including quiet periods and late source data.
- Diagnose a green pipeline whose output is stale. Add signals that distinguish source silence, consumer lag, and publication failure.
- Estimate and cap a historical backfill's scan, compute, and storage costs. Define stop conditions and validate recovery afterward.

## Readiness check

Present dataset-level objectives, actionable alerts, a recovery runbook, and a cost model tied to actual workload drivers.

## Related topics

[Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/) · [Pipeline orchestration, dependencies, and backfills](/technical-foundations/databases-and-storage/pipeline-orchestration/) · [Separation of storage and compute](/technical-foundations/databases-and-storage/storage-compute-separation/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

