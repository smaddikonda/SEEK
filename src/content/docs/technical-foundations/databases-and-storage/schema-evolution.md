---
title: "Schema evolution"
description: "A field guide to Schema evolution."
sidebar:
  order: 18
---

## Definition

Schema evolution changes a data contract while applications, jobs, or readers may run different versions. Database migrations can add fields, alter types, strengthen constraints, or reshape relationships. Compatibility requires considering both stored data and every active producer or consumer.

An expand-and-contract rollout introduces a compatible shape, migrates data and code, verifies adoption, and only then removes the old representation. Backfills must be resumable, bounded, and safe under concurrent writes. DDL locking, table rewrites, defaults, and online index support depend on the engine and version. A syntactically reversible migration may still lose information.

## Why it matters

Safe evolution avoids incidents caused by deployment skew, blocked writes, or irreversible data transformations.

## What to know

- [ ] Backward/forward compatibility and mixed-version deployments
- [ ] Expand/migrate/contract, dual writes, cutover, and deprecation
- [ ] DDL locks, rewrites, validation scans, and online operations
- [ ] Backfill batching, checkpoints, concurrent updates, and reconciliation
- [ ] Rollback limits, data loss, contracts, and consumer discovery

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Relational modeling; transactions; locking and MVCC.


## Learn

- **Primary:** [PostgreSQL: ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html) — Study lock levels, validation, rewrites, and compatible staged changes; rehearse the exact engine/version migration. <a class="resource-details" href="/start-here/resource-catalog/#db-alter-doc" aria-label="Resource details for PostgreSQL: ALTER TABLE">Resource details</a>

## Practice

- Split a full-name column into fields without breaking older application versions. State how concurrent writes and ambiguous names are handled.
- Add a required column to a large table in staged steps. Measure locks and verify the backfill before enforcement.
- Change a numeric type or enum contract used by analytics jobs. Identify consumers, test compatibility, and document irreversible cases.

## Readiness check

Present a staged migration with measurable gates, bounded load, and an honest rollback strategy.

## Related topics

[Constraints](/technical-foundations/databases-and-storage/constraints/) · [Snapshots, schema evolution, and table maintenance](/technical-foundations/databases-and-storage/table-maintenance/) · [CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
