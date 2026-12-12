---
title: "Lakehouses and transactional table formats"
description: "A field guide to Lakehouses and transactional table formats."
sidebar:
  order: 32
---

## Definition

A lakehouse combines lake-style shared storage with table-management features used in analytical databases. Formats such as Apache Iceberg, Delta Lake, and Apache Hudi coordinate table metadata, data files, snapshots or timeline state, and changes. Their capabilities and interoperability depend on format and engine versions.

A table format is distinct from a file format: a table can use Parquet files while metadata defines which files form its current state. Atomic commits and concurrency controls avoid exposing partial table updates under supported conditions. They do not automatically create transactions across arbitrary tables, engines, or external systems. Operational maintenance remains necessary.

## Why it matters

Transactional metadata makes shared-file tables more dependable, but product names do not establish identical guarantees.

## What to know

- [ ] File formats versus table formats; lakehouse scope and transaction boundaries
- [ ] Iceberg snapshots/manifests/catalogs; Delta log; Hudi timeline and table services
- [ ] Optimistic concurrency, conflict detection, atomic publication, and readers
- [ ] Schema/partition evolution, upserts/deletes, history, and engine support
- [ ] Compatibility matrices, maintenance, metadata growth, and governance

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Data lakes; file formats; transactions.

Everyone should explain the model and tradeoffs; take it to the stated depth when your role uses this kind of platform.
## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [Apache Hudi: Understanding the basics of the table format](https://www.youtube.com/watch?v=tUmQi6FKUfw) — Video · Focus on timeline, metadata, and data-file relationships.
- [Confluent: Iceberg table maintenance](https://www.youtube.com/watch?v=DrqhimHIs08) — Video · Focus on compaction, metadata cleanup, and maintenance automation; Tableflow setup is optional.

### Read and practice

- **Start here:** [Delta Lake: Introduction](https://docs.delta.io/) — Concept guide · Compare transaction-log guarantees with plain Parquet files.
- **Explore:** [Apache Hudi: Concepts](https://hudi.apache.org/docs/concepts/) — Illustrated guide · Compare timeline, copy-on-write, merge-on-read, and table services.
- **Explore:** [Apache Iceberg: Reliability](https://iceberg.apache.org/docs/latest/reliability/) — Concept guide · Trace optimistic commits, retries, and concurrent writers.
- **Explore:** [Apache Iceberg: Evolution](https://iceberg.apache.org/docs/latest/evolution/) — Worked guide · Trace field identity and partition evolution.
- **Explore:** [Apache Iceberg: Catalog configuration](https://github.com/apache/iceberg/blob/main/docs/docs/spark-configuration.md) — Source documentation · Select catalog configuration and identify who owns atomic table metadata commits.
- **Explore:** [Apache Iceberg: Maintenance](https://iceberg.apache.org/docs/latest/maintenance/) — Practical guide · Select snapshot expiry, orphan cleanup, and compaction safety.
- **Explore:** [Apache Parquet: Overview](https://parquet.apache.org/docs/overview/) — Short guide · Connect column chunks, compression, and analytical reads.

### Further reading and reference

- **Reference:** [Apache Iceberg: Introduction](https://iceberg.apache.org/docs/latest/) — Read reliability, schema/partition evolution, and engine integrations; check the exact engine and format compatibility. <a class="resource-details" href="/start-here/resource-catalog/#db-iceberg-doc" aria-label="Resource details for Apache Iceberg: Introduction">Resource details</a>
- **Reference:** [Delta Lake: Introduction](https://docs.delta.io/latest/delta-intro.html) — Study transaction log, batch/streaming use, schema behavior, and table updates; verify protocol and reader/writer compatibility. <a class="resource-details" href="/start-here/resource-catalog/#db-delta-doc" aria-label="Resource details for Delta Lake: Introduction">Resource details</a>
- **Reference:** [Apache Hudi: Overview](https://hudi.apache.org/docs/overview/) — Study timeline, table types, indexing, incremental queries, and table services; capabilities depend on engine and version. <a class="resource-details" href="/start-here/resource-catalog/#db-hudi-doc" aria-label="Resource details for Apache Hudi: Overview">Resource details</a>

## Practice

- Compare Iceberg, Delta Lake, and Hudi for a workload with upserts, two query engines, and historical reads. Verify actual version support.
- Demonstrate a concurrent-write conflict in a disposable table. Explain what is committed, retried, or rejected.
- Design a multi-table reporting publication. Identify why individual table commits do not guarantee a consistent cross-table release.

## Readiness check

Defend a table format using specific engine compatibility, transaction boundaries, mutation patterns, and maintenance requirements.

## Related topics

[Snapshots, schema evolution, and table maintenance](/technical-foundations/databases-and-storage/table-maintenance/) · [File formats: Parquet, ORC, and Avro](/technical-foundations/databases-and-storage/file-formats/) · [Catalogs, schemas, and metadata management](/technical-foundations/databases-and-storage/data-catalogs/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

