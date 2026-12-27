---
title: "Schema evolution"
description: "Safe evolution avoids incidents caused by deployment skew, blocked writes, or irreversible data transformations."
sidebar:
  order: 18
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [Confluent: Partitioning and partition evolution](https://www.youtube.com/watch?v=KPI3YsmNzzg) — Video · Trace changed partition specifications and pruning; Tableflow provisioning is optional.
- [Confluent: Iceberg updates and deletes](https://www.youtube.com/watch?v=64NKr3kBm-8) — Video · Compare copy-on-write, merge-on-read, delete files, and rewrite cost.

### Read and practice

- **Start with this:** [Martin Fowler: Parallel Change](https://martinfowler.com/bliki/ParallelChange.html) — Short original article · Apply expand, migrate, and contract to mixed-version deployments.
- **Explore:** [Martin Fowler: Evolutionary Database Design](https://martinfowler.com/articles/evodb.html) — Original article · Read the migration, transition, and automated-test sections.
- **Explore:** [Confluent: Schema evolution and compatibility](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html) — Guide · Compare backward/forward compatibility and mixed-version consumers.
- **Explore:** [Apache Iceberg: Evolution](https://iceberg.apache.org/docs/latest/evolution/) — Worked guide · Trace field identity and partition evolution.
- **Explore:** [dbt: Model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) — Guide · Distinguish schema contracts from semantic quality guarantees.
- **Explore:** [dbt: Incremental models](https://docs.getdbt.com/docs/build/incremental-models) — Tutorial · Focus on unique keys, filtering, and full-refresh recovery.
- **Explore:** [Apache Avro: Getting started with Java](https://avro.apache.org/docs/current/getting-started-java/) — Tutorial · Write and read records; focus on writer/reader schema resolution.

### Further reading and reference

- **Reference:** [PostgreSQL: ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html) — Study lock levels, validation, rewrites, and compatible staged changes; rehearse the exact engine/version migration. <a class="resource-details" href="/start-here/resource-catalog/#db-alter-doc" aria-label="Resource details for PostgreSQL: ALTER TABLE">Resource details</a>

## Practice

- Split a full-name column into fields without breaking older application versions. State how concurrent writes and ambiguous names are handled.
- Add a required column to a large table in staged steps. Measure locks and verify the backfill before enforcement.
- Change a numeric type or enum contract used by analytics jobs. Identify consumers, test compatibility, and document irreversible cases.

## Readiness check

Present a staged migration with measurable gates, bounded load, and an honest rollback strategy.

## Related topics

- [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/)
- [Constraints](/technical-foundations/databases-and-storage/constraints/)
- [Snapshots, schema evolution, and table maintenance](/technical-foundations/databases-and-storage/table-maintenance/)
- [CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)
