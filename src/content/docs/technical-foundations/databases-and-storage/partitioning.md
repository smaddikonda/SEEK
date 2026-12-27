---
title: "Partitioning"
description: "Partition design affects query cost, ingest balance, retention, and maintenance as datasets grow."
sidebar:
  order: 11
---

## What it is

Partitioning divides a logical dataset into subsets using a key, range, list, or hash rule. Within a database, table partitions can improve pruning and lifecycle operations while remaining under one database's control. Distribution across independent nodes is a separate concern commonly called sharding.

A partition helps a query only when the engine can exclude irrelevant data or otherwise use the layout. A poor key can create hotspots, excessive partitions, or expensive cross-partition queries. Uniqueness, foreign-key support, partition attachment, and maintenance rules are engine-specific. Partitioning complements indexes rather than making them unnecessary.

## Why it matters

Partition design affects query cost, ingest balance, retention, and maintenance as datasets grow.

## What to know

- [ ] Range/list/hash keys; logical versus physical partitions
- [ ] Partition pruning, predicate form, and local indexes
- [ ] Skew, hotspots, partition count, and cross-partition queries
- [ ] Uniqueness and referential constraints across partitions
- [ ] Partition creation, attachment, archival, and dropping expired data

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Relational modeling; indexes.


## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [CMU Database Group: Introduction to Distributed Databases](https://www.youtube.com/watch?v=o7bjRUcDMx0) — University video · Select partitioning, routing, and failure boundaries. Full lecture is optional.
- [Confluent: Partitioning and partition evolution](https://www.youtube.com/watch?v=KPI3YsmNzzg) — Video · Trace changed partition specifications and pruning; Tableflow provisioning is optional.

### Read and practice

- **Start with this:** [Microsoft: Sharding pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding) — Illustrated pattern · Compare routing choices, hot partitions, and cross-shard work.
- **Explore:** [MongoDB: Shard keys](https://www.mongodb.com/docs/manual/core/sharding-shard-key/) — Focused guide · Evaluate cardinality, frequency, monotonicity, and routing.
- **Explore:** [Use The Index, Luke: The WHERE clause](https://use-the-index-luke.com/sql/where-clause) — Open book chapter · Study equality, ranges, and multicolumn index order.
- **Explore:** [Apache Iceberg: Evolution](https://iceberg.apache.org/docs/latest/evolution/) — Worked guide · Trace field identity and partition evolution.
- **Explore:** [DuckDB: File formats performance guide](https://duckdb.org/docs/stable/guides/performance/file_formats) — Practical guide · Test file sizes, row groups, parallelism, and compression.

### Further reading and reference

- **Reference:** [PostgreSQL: Table Partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html) — Study declarative partitioning, pruning, maintenance, and limitations; distinguish table partitions from independently routed shards. <a class="resource-details" href="/start-here/resource-catalog/#db-partition-doc" aria-label="Resource details for PostgreSQL: Table Partitioning">Resource details</a>

## Practice

- Partition an events table by month. Compare plans for bounded and unbounded date filters and verify pruning.
- Compare tenant, time, and hash partition keys for a multi-tenant workload with one very large customer.
- Plan monthly partition creation and retention removal while handling late-arriving events and rollback needs.

## Readiness check

Choose a partition key from access and lifecycle requirements, and verify which scans and constraints it changes.

## Related topics

- [Data skew and compute partitioning](/technical-foundations/distributed-systems/data-skew-and-partitioning/)
- [Sharding](/technical-foundations/databases-and-storage/sharding/)
- [Partition pruning, file sizing, and compaction](/technical-foundations/databases-and-storage/file-layout-and-compaction/)
- [Retention](/technical-foundations/databases-and-storage/retention/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)
