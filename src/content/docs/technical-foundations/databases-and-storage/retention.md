---
title: "Retention"
description: "A field guide to Retention."
sidebar:
  order: 21
---

## Definition

Retention defines how long different classes of data remain available and when they become eligible for archival or deletion. It applies to operational tables, events, derived datasets, logs, snapshots, and backups. Business needs, privacy obligations, incident response, and cost can require different policies for each class.

A TTL or expiry marker is not always an immediate physical deletion guarantee. Copies may remain in caches, replicas, versioned objects, or backups until separate policies act. Legal holds and recovery requirements can override ordinary expiry. Retention therefore needs an ownership model and evidence of how deletion propagates.

## Why it matters

Unclear retention creates unnecessary cost, privacy exposure, and surprising gaps in investigation or recovery.

## What to know

- [ ] Data classification, policy ownership, minimum/maximum retention, and holds
- [ ] TTL versus physical deletion; soft deletion and tombstones
- [ ] Time partition expiry, object versions, replicas, caches, and backups
- [ ] Archive/retrieval needs, deletion evidence, and policy exceptions
- [ ] Cost, late-arriving data, event time versus processing time, and auditability

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Data storage basics; backups.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [AWS: Understanding Amazon S3 lifecycle management policies](https://www.youtube.com/watch?v=c5PKWc_n2Kc) — Video · Follow transition and expiration rules; distinguish storage cleanup from application-level deletion.
- [Confluent: Iceberg table maintenance](https://www.youtube.com/watch?v=DrqhimHIs08) — Video · Focus on compaction, metadata cleanup, and maintenance automation; Tableflow setup is optional.

### Read and practice

- **Start here:** [Amazon S3: Using versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html) — Guide · Trace version IDs, delete markers, and recovery.
- **Explore:** [Amazon S3: Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html) — Concept guide · Compare retention, legal holds, and deletion restrictions.
- **Explore:** [Apache Iceberg: Maintenance](https://iceberg.apache.org/docs/latest/maintenance/) — Practical guide · Select snapshot expiry, orphan cleanup, and compaction safety.
- **Explore:** [PostgreSQL: Table partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html) — Guide · Try range partitions, pruning, and partition maintenance.
- **Explore:** [Google SRE: Data integrity](https://sre.google/sre-book/data-integrity/) — Open book chapter · Focus on recovery, restore tests, and corruption detection.
- **Explore:** [OpenLineage: Object model](https://openlineage.io/docs/spec/object-model/) — Illustrated guide · Trace identifiers, facets, runs, and input/output datasets.
- **Explore:** [Prometheus: Storage](https://prometheus.io/docs/prometheus/latest/storage/) — Concept guide · Study local time-series blocks, retention, and disk planning.

### Further reading and reference

- **Reference:** [Amazon S3: Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) — Study transition and expiration rules, object versions, and operational limitations; general retention also needs application and backup policies. <a class="resource-details" href="/start-here/resource-catalog/#db-lifecycle-doc" aria-label="Resource details for Amazon S3: Managing your storage lifecycle">Resource details</a>

## Practice

- Define retention for raw events, aggregates, user records, and recovery backups. Document why the durations differ.
- Trace deletion of one user's data through operational and analytical copies, including a backup restore.
- Design partition expiry with late events and a legal hold. Verify the expiry job cannot remove held data.

## Readiness check

Explain when a record disappears from each relevant copy and which evidence demonstrates policy execution.

## Related topics

[Data lifecycle](/technical-foundations/databases-and-storage/data-lifecycle/) · [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/) · [Backups](/technical-foundations/databases-and-storage/backups/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

