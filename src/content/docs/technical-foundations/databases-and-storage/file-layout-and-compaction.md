---
title: "Partition pruning, file sizing, and compaction"
description: "A field guide to Partition pruning, file sizing, and compaction."
sidebar:
  order: 30
---

## Definition

Analytical layout determines which files a query must inspect and how much useful work each read performs. Partition pruning excludes partitions from metadata and predicates; statistics can skip additional files or row groups. Layout must match common filters without creating an unmanageable number of tiny partitions.

Small files increase listing, planning, open-request, and scheduling overhead. Compaction rewrites data into more suitable files, potentially improving locality and compression. It consumes compute and I/O and must coordinate with readers and concurrent writes. Sorting, clustering, and partitioning are related but distinct ways to reduce scanned work.

## Why it matters

Good layout controls both query latency and the cost of maintaining an ingest-heavy dataset.

## What to know

- [ ] Partition pruning versus file/row-group skipping and predicate pushdown
- [ ] Partition cardinality, skew, late data, and partition evolution
- [ ] File-size targets as workload-specific choices; small-file overhead
- [ ] Compaction, sorting/clustering, rewrite cost, and concurrent readers
- [ ] Maintenance cadence, scan metrics, metadata growth, and delete files

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Partitioning; file formats; object storage.


## Learn

- **Primary:** [Apache Iceberg: Performance](https://iceberg.apache.org/docs/latest/performance/) — Study pruning, metadata planning, and layout benefits; verify behavior in the query engine actually used. <a class="resource-details" href="/start-here/resource-catalog/#db-layout-doc" aria-label="Resource details for Apache Iceberg: Performance">Resource details</a>
- **Complementary:** [Apache Parquet: Overview](https://parquet.apache.org/docs/overview/) — Study columnar representation, row groups, metadata, and encoding through linked format documentation. <a class="resource-details" href="/start-here/resource-catalog/#db-parquet-doc" aria-label="Resource details for Apache Parquet: Overview">Resource details</a>

## Practice

- Compare date-partitioned queries with and without usable date predicates. Record planned files and scanned bytes.
- Write a test dataset as many small files and then compact it. Measure planning time, scan throughput, and rewrite cost.
- Design compaction during continuous ingest. Specify snapshot safety, conflict handling, and limits that protect interactive queries.

## Readiness check

Diagnose a scan-heavy or small-file workload and justify a measured layout and maintenance change.

## Related topics

[Partitioning](/technical-foundations/databases-and-storage/partitioning/) · [Snapshots, schema evolution, and table maintenance](/technical-foundations/databases-and-storage/table-maintenance/) · [Freshness, completeness, and cost](/technical-foundations/databases-and-storage/data-platform-operations/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
