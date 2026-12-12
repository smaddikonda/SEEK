---
title: "CDC integration and incremental processing"
description: "A field guide to CDC integration and incremental processing."
sidebar:
  order: 36
---

## Definition

Incremental processing updates results from changes instead of recomputing all source data. Input can come from CDC logs, sequence positions, timestamps, or explicit change records. Each method must represent inserts, updates, deletes, and recovery boundaries correctly.

A reliable design associates output state with durable progress and makes reapplication safe. Timestamp high-water marks can miss ties, late commits, or backdated changes unless their assumptions are valid. Aggregates may need previous values or recomputation of affected groups when records change. Initial loads, corrections, and periodic reconciliation establish whether the incremental result still matches the source.

## Why it matters

Incremental work reduces cost and latency but can accumulate silent drift without explicit change semantics.

## What to know

- [ ] Source positions versus timestamp watermarks; ties and late commits
- [ ] Upserts, deletes, tombstones, before/after values, and aggregate retractions
- [ ] Idempotency, deduplication, durable progress, and sink commit boundaries
- [ ] Snapshot-to-stream handoff, resync, retention gaps, and replay
- [ ] Reconciliation, correction windows, affected-partition recomputation, and drift

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** CDC; SQL aggregation; transactions.


## Learn

- **Primary:** [Apache Hudi: Query Types](https://hudi.apache.org/docs/sql_queries/) — Compare snapshot, incremental, and change-data-capture query semantics; distinguish latest changed records from complete change history. <a class="resource-details" href="/start-here/resource-catalog/#db-incremental-doc" aria-label="Resource details for Apache Hudi: Query Types">Resource details</a>
- **Complementary:** [Debezium: PostgreSQL connector](https://debezium.io/documentation/reference/stable/connectors/postgresql.html) — Study snapshots, replication slots, change events, offsets, schema behavior, and recovery limitations. <a class="resource-details" href="/start-here/resource-catalog/#db-cdc-doc" aria-label="Resource details for Debezium: PostgreSQL connector">Resource details</a>

## Practice

- Maintain daily totals from order inserts, updates, and deletes. Correct results when an order moves between dates.
- Restart between applying a change and advancing the cursor. Demonstrate idempotent output and durable progress.
- Compare an incremental result to a full recomputation after late data and a schema change. Repair discrepancies with a bounded backfill.

## Readiness check

Demonstrate a correct restart and reconciliation path for an incremental dataset with updates and deletes.

## Related topics

[Change-data capture (CDC)](/technical-foundations/databases-and-storage/cdc/) · [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/) · [Pipeline orchestration, dependencies, and backfills](/technical-foundations/databases-and-storage/pipeline-orchestration/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
