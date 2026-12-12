---
title: "Change-data capture (CDC)"
description: "A field guide to Change-data capture (CDC)."
sidebar:
  order: 19
---

## Definition

Change-data capture exposes changes from an operational data source for downstream use. Log-based CDC reads committed changes from database logs; alternatives include polling updated rows or explicit application events. A row change describes storage mutation and may not express a meaningful business event.

A connector often combines an initial snapshot with ongoing log consumption. Correctness depends on where the snapshot meets the log, how offsets persist, and what happens after restart. Duplicate delivery, delete representation, schema changes, and retained source logs must be handled. Ordering guarantees usually have a defined scope rather than a universal global order.

## Why it matters

CDC powers replication and derived views while introducing lag, replay, and source-log operational responsibilities.

## What to know

- [ ] Log-based capture versus polling and business events
- [ ] Initial snapshots, source positions, offsets, and restart behavior
- [ ] Insert/update/delete envelopes, transaction boundaries, and ordering scope
- [ ] Duplicates, tombstones, schema changes, and idempotent consumers
- [ ] Replication slots/log retention, source impact, lag, and recovery

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Transactions; replication.


## Learn

- **Primary:** [Debezium: PostgreSQL connector](https://debezium.io/documentation/reference/stable/connectors/postgresql.html) — Study snapshots, replication slots, change events, offsets, schema behavior, and recovery limitations. <a class="resource-details" href="/start-here/resource-catalog/#db-cdc-doc" aria-label="Resource details for Debezium: PostgreSQL connector">Resource details</a>

## Practice

- Design a snapshot-plus-stream feed for a changing table. Explain how changes during the snapshot are represented.
- Restart a test consumer after applying a change but before saving its offset. Make the repeated application safe.
- Pause capture long enough to threaten log retention. Define alerts, capacity limits, and the path to a new snapshot if history is lost.

## Readiness check

Explain CDC recovery from a crash, including duplicates, deletes, source positions, and the snapshot boundary.

## Related topics

[CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/) · [Replication](/technical-foundations/databases-and-storage/replication/) · [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
