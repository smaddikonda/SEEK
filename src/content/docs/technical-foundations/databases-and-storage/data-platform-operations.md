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

- **Primary:** [Google SRE Workbook: Data Processing Pipelines](https://sre.google/workbook/data-processing/) — Study correctness, freshness, monitoring, and operational tradeoffs for data pipelines; adapt objectives to consumers. <a class="resource-details" href="/start-here/resource-catalog/#db-data-slo-doc" aria-label="Resource details for Google SRE Workbook: Data Processing Pipelines">Resource details</a>
- **Complementary:** [BigQuery: Estimate and control query costs](https://cloud.google.com/bigquery/docs/best-practices-costs) — Concrete examples of scan estimates, query limits, and cost controls; pricing and billing modes are product-specific. <a class="resource-details" href="/start-here/resource-catalog/#db-cost-doc" aria-label="Resource details for BigQuery: Estimate and control query costs">Resource details</a>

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
