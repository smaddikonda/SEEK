---
title: "Storage efficiency"
description: "A field guide to Storage efficiency."
sidebar:
  order: 15
---

## Definition

Storage efficiency measures the space, I/O, transfer, and maintenance required to preserve and retrieve useful data. Logical payload size differs from physical demand once indexes, replicas, versions, metadata, fragmentation, backups, and temporary rewrites are included.

Compression, encoding, compaction, file sizing, partition pruning, and lifecycle tiers trade CPU, latency, write amplification, and recovery flexibility. A smaller representation can increase query or restore time. Retention and deletion must preserve policy and recovery obligations. Evaluate read/write patterns, scan bytes, maintenance peaks, and restore behavior alongside the stored-byte total.

## Why it matters

Storage savings are useful only when correctness, access latency, and recoverability remain acceptable.

## What to know

- [ ] Logical versus physical bytes; indexes, replicas, versions, metadata, and backups
- [ ] Compression/encoding, CPU tradeoffs, and workload-specific formats
- [ ] Read/write amplification, compaction, fragmentation, and temporary capacity
- [ ] File sizing, pruning, tiering, retention, and retrieval behavior
- [ ] I/O/transfer/request costs, maintenance, recovery, and verification

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Storage models; retention; query plans.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [ByteByteGo: Why is Kafka fast?](https://www.youtube.com/watch?v=UNUz1-msbOM) — A brief illustration of sequential I/O and batching.
- **Video:** [Databricks: The Parquet Format and Performance Optimization Opportunities](https://www.youtube.com/watch?v=1j8SdS7s_NY) — Focus on column chunks, encodings, and reading only the data needed; use this as the file-layout example rather than a full storage-system model.

- **Illustrated guide:** [RocksDB: Compaction](https://github.com/facebook/rocksdb/wiki/Compaction) — Compare read, write, and space amplification and compaction strategies.
- **Hands-on guide:** [Apache Iceberg: Maintenance](https://iceberg.apache.org/docs/latest/maintenance/) — Study snapshot expiry, small-file compaction, and orphan-file cleanup.
- **Focused guide:** [Amazon S3: Lifecycle transition considerations](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html) — Check minimum durations, object sizes, retrieval behavior, and transition costs.
- **Worked tutorial:** [PostgreSQL: Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) — Compare estimated versus actual rows and buffer/I/O evidence.

- **Primary:** [Apache Iceberg: Performance](https://iceberg.apache.org/docs/latest/performance/) — Study planning, pruning, and file layout as an analytical example; results depend on the query engine and workload. <a class="resource-details" href="/start-here/resource-catalog/#db-layout-doc" aria-label="Resource details for Apache Iceberg: Performance">Resource details</a>
- **Complementary:** [Apache Parquet: Overview](https://parquet.apache.org/docs/overview/) — Study columnar files, metadata, encodings, and linked format details; storage savings and scan performance require measurement. <a class="resource-details" href="/start-here/resource-catalog/#db-parquet-doc" aria-label="Resource details for Apache Parquet: Overview">Resource details</a>
- **Complementary:** [Amazon S3: Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) — Study object transition, expiration, and version behavior; application copies, backups, and policy obligations need separate handling. <a class="resource-details" href="/start-here/resource-catalog/#db-lifecycle-doc" aria-label="Resource details for Amazon S3: Managing your storage lifecycle">Resource details</a>

## Practice

- Account for physical demand from one logical dataset, including indexes, replication, backups, and rewrite headroom.
- Compare two encodings or compression settings using representative reads, writes, CPU, and stored bytes.
- Move cold data to a different tier and measure the effect on queries, replay, and recovery objectives.

## Readiness check

Defend a storage optimization using space, I/O, CPU, lifecycle, and recovery evidence.

## Related topics

[Performance-versus-cost tradeoffs](/designing-and-operating-systems/performance-and-efficiency/performance-versus-cost-tradeoffs/) · [Batching](/designing-and-operating-systems/performance-and-efficiency/batching/) · [Bottleneck analysis](/designing-and-operating-systems/performance-and-efficiency/bottleneck-analysis/) · [File formats](/technical-foundations/databases-and-storage/file-formats/)

[Back to Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)

_Resources reviewed: December 12, 2026._

