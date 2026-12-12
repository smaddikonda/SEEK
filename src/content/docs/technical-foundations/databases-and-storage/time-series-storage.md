---
title: "Time-series storage"
description: "A field guide to Time-series storage."
sidebar:
  order: 17
---

## Definition

Time-series storage organizes measurements or events around time and associated dimensions. Typical workloads ingest continuously and query recent windows, aggregates, or trends. Event time describes when something happened; ingest time describes when the platform received it.

Time-based partitioning, compression, retention, and rollups can reduce cost. High-cardinality dimensions, out-of-order events, duplicate measurements, and mutable history complicate both storage and queries. Downsampling changes which questions can be answered later: an average without count or sum may not be safely reaggregated. Metric semantics such as counters, gauges, and resets belong in the model.

## Why it matters

Telemetry and event platforms need predictable ingestion costs and correct time-based analysis.

## What to know

- [ ] Event versus ingest time; timestamps, precision, and time zones
- [ ] Dimensions, label cardinality, series counts, and partitioning
- [ ] Late/out-of-order data, deduplication, and corrections
- [ ] Counters/gauges, reset handling, rollups, and weighted aggregates
- [ ] Retention, compression, query windows, and write/read cost

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** SQL aggregation; partitioning.

Everyone should explain the model and tradeoffs; take it to the stated depth when your role uses this kind of platform.
## Learn

- **Primary:** [Timescale: Hypertables](https://docs.timescale.com/use-timescale/latest/hypertables/) — A concrete example of time-based partitioning, ingestion, and series layout; verify edition and version before using features. <a class="resource-details" href="/start-here/resource-catalog/#db-timeseries-doc" aria-label="Resource details for Timescale: Hypertables">Resource details</a>

## Practice

- Model service latency and request-count measurements. Bound dimension cardinality and identify labels that would explode series counts.
- Design hourly rollups that preserve enough state for daily averages and rates. Explain why averaging averages can be wrong.
- Insert duplicate and late events into a test dataset. Define update windows, deduplication keys, and expected corrected results.

## Readiness check

Choose a time-series layout and retention policy while defending late-data, cardinality, and reaggregation behavior.

## Related topics

[Retention](/technical-foundations/databases-and-storage/retention/) · [Batch versus streaming pipelines](/technical-foundations/databases-and-storage/batch-and-streaming-pipelines/) · [Fact tables, dimensions, and slowly changing dimensions](/technical-foundations/databases-and-storage/dimensional-modeling/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
