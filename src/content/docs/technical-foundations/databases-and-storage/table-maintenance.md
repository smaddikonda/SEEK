---
title: "Snapshots, schema evolution, and table maintenance"
description: "A field guide to Snapshots, schema evolution, and table maintenance."
sidebar:
  order: 33
---

## Definition

A transactional table snapshot identifies a coherent table state through metadata and referenced files. Readers can often continue using an older snapshot while new commits publish changes. Historical reads remain possible only while the required metadata and data files are retained.

Table maintenance manages snapshots, manifests, data layout, delete files, and unreferenced objects. Expiring history and deleting orphan files are different actions, each with safety conditions. Aggressive cleanup can break long-running readers, recovery, or concurrent writers. Schema evolution also requires every engine to interpret fields and types compatibly; metadata acceptance alone is not enough.

## Why it matters

Without maintenance, table metadata and file counts grow; unsafe cleanup can destroy recoverable history or active data.

## What to know

- [ ] Snapshot references, branches/tags where supported, and time-travel limits
- [ ] Schema/partition evolution, field identity, and reader compatibility
- [ ] Snapshot expiry, orphan cleanup, manifests, data/delete-file rewrites
- [ ] Retention safety windows, in-flight writers/readers, and concurrent maintenance
- [ ] Rollback, recovery, storage reclamation, and maintenance observability

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Lakehouse table formats; retention.

Everyone should explain the model and tradeoffs; take it to the stated depth when your role uses this kind of platform.
## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [Confluent: Iceberg table maintenance](https://www.youtube.com/watch?v=DrqhimHIs08) — Video · Focus on compaction, metadata cleanup, and maintenance automation; Tableflow setup is optional.
- [Confluent: Iceberg updates and deletes](https://www.youtube.com/watch?v=64NKr3kBm-8) — Video · Compare copy-on-write, merge-on-read, delete files, and rewrite cost.

### Read and practice

- **Start here:** [Apache Iceberg: Spark procedure examples](https://github.com/apache/iceberg/blob/main/docs/docs/spark-procedures.md) — Source documentation · Select rewrite-data-files, snapshot expiry, and orphan cleanup; align examples with the installed version.
- **Explore:** [Apache Iceberg: Reliability](https://iceberg.apache.org/docs/latest/reliability/) — Concept guide · Trace optimistic commits, retries, and concurrent writers.
- **Explore:** [Apache Iceberg: Performance](https://iceberg.apache.org/docs/latest/performance/) — Focused guide · Study metadata pruning and hidden partitioning.
- **Explore:** [Delta Lake: Optimizations](https://docs.delta.io/optimizations-oss/) — Practical guide · Select compaction, data skipping, and clustering tradeoffs.
- **Explore:** [Apache Hudi: Concepts](https://hudi.apache.org/docs/concepts/) — Illustrated guide · Compare timeline, copy-on-write, merge-on-read, and table services.
- **Explore:** [Apache Parquet: File format](https://parquet.apache.org/docs/file-format/) — Illustrated guide · Study row groups, column chunks, pages, and metadata.

### Further reading and reference

- **Reference:** [Apache Iceberg: Maintenance](https://iceberg.apache.org/docs/latest/maintenance/) — Study snapshot expiry, orphan-file cleanup, and file/manifest rewrites with their safety assumptions. <a class="resource-details" href="/start-here/resource-catalog/#db-maintenance-doc" aria-label="Resource details for Apache Iceberg: Maintenance">Resource details</a>
- **Reference:** [Apache Iceberg: Evolution](https://iceberg.apache.org/docs/latest/evolution/) — Study field identity, schema changes, and partition evolution; validate every reader's support. <a class="resource-details" href="/start-here/resource-catalog/#db-evolution-doc" aria-label="Resource details for Apache Iceberg: Evolution">Resource details</a>

## Practice

- Create snapshots around an update and query both states. Expire test history and verify which reads remain possible.
- Plan orphan cleanup while a long-running writer is uploading files. Choose a safety window based on actual operation durations.
- Evolve a column and partition strategy, then test every supported reader and run bounded compaction.

## Readiness check

Define maintenance that bounds storage growth without deleting files needed by active operations, retained history, or recovery.

## Related topics

[Lakehouses and transactional table formats](/technical-foundations/databases-and-storage/lakehouse-table-formats/) · [Retention](/technical-foundations/databases-and-storage/retention/) · [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

