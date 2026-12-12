---
title: "Data lifecycle"
description: "A field guide to Data lifecycle."
sidebar:
  order: 22
---

## Definition

The data lifecycle follows information from collection through validation, use, transformation, archival, and deletion. It joins technical storage states with ownership and purpose. One source record can create many copies whose security and deletion requirements survive the transformation.

Lifecycle design considers creation contracts, discoverability, quality, access, recovery, and disposal together. Tiering data changes retrieval latency and cost; rebuilding derived datasets depends on retained inputs and transformation versions. A lifecycle policy is incomplete if nobody owns failed transitions, orphaned datasets, or restored data that should already have been deleted.

## Why it matters

End-to-end ownership prevents stale copies, ungoverned exports, and lifecycle automation that breaks recovery.

## What to know

- [ ] Collection purpose, dataset ownership, classification, and contracts
- [ ] Raw/curated/serving states; archival and storage tiers
- [ ] Derived copies, replayability, lineage, and dependency-aware deletion
- [ ] Recovery, restored deletions, legal holds, and policy conflicts
- [ ] Lifecycle automation, failures, inventories, evidence, and cost attribution

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Object storage; retention; backups.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [AWS: Understanding Amazon S3 lifecycle management policies](https://www.youtube.com/watch?v=c5PKWc_n2Kc) — Video · Follow transition and expiration rules; distinguish storage cleanup from application-level deletion.
- [Confluent: Iceberg table maintenance](https://www.youtube.com/watch?v=DrqhimHIs08) — Video · Focus on compaction, metadata cleanup, and maintenance automation; Tableflow setup is optional.

### Read and practice

- **Start here:** [Kimball Group: ETL architecture's 34 subsystems](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/etl-architecture-34-subsystems/) — Original architecture guide · Select extraction, cleansing, conforming, and delivery responsibilities.
- **Explore:** [Amazon S3: Using versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html) — Guide · Trace version IDs, delete markers, and recovery.
- **Explore:** [Amazon S3: Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html) — Concept guide · Compare retention, legal holds, and deletion restrictions.
- **Explore:** [OpenLineage: Object model](https://openlineage.io/docs/spec/object-model/) — Illustrated guide · Trace identifiers, facets, runs, and input/output datasets.
- **Explore:** [Apache Iceberg: Maintenance](https://iceberg.apache.org/docs/latest/maintenance/) — Practical guide · Select snapshot expiry, orphan cleanup, and compaction safety.
- **Explore:** [Google SRE: Data integrity](https://sre.google/sre-book/data-integrity/) — Open book chapter · Focus on recovery, restore tests, and corruption detection.
- **Explore:** [dbt: Model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) — Guide · Distinguish schema contracts from semantic quality guarantees.

### Further reading and reference

- **Reference:** [Amazon S3: Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) — Study transition and expiration rules, object versions, and operational limitations; general retention also needs application and backup policies. <a class="resource-details" href="/start-here/resource-catalog/#db-lifecycle-doc" aria-label="Resource details for Amazon S3: Managing your storage lifecycle">Resource details</a>
- **Reference:** [AWS Lake Formation: What is Lake Formation?](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html) — A concrete governance model for cataloged lake data; follow permission and access-control chapters and inspect direct-storage access paths. <a class="resource-details" href="/start-here/resource-catalog/#db-governance-doc" aria-label="Resource details for AWS Lake Formation: What is Lake Formation?">Resource details</a>

## Practice

- Draw the lifecycle of an uploaded document and its extracted text, search index, analytics, and backups. Assign owners and transition rules.
- Move cold data to an archive tier. Specify retrieval time, restore procedure, and which queries or rebuilds become unavailable.
- Audit a retired pipeline for orphaned exports, permissions, schedules, and retained copies. Define a verifiable decommission plan.

## Readiness check

Describe a dataset from creation to disposal, including failures, derived copies, recovery, and accountable owners.

## Related topics

[Retention](/technical-foundations/databases-and-storage/retention/) · [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/) · [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

