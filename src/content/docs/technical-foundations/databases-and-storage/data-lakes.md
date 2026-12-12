---
title: "Data lakes"
description: "A field guide to Data lakes."
sidebar:
  order: 28
---

## Definition

A data lake stores datasets, often in object storage, for use by multiple analytical and processing tools. It can hold raw source data alongside validated and curated representations. Files alone do not establish a usable table contract: schemas, metadata, access controls, ownership, and quality checks make the data dependable.

Keeping raw data enables replay and new transformations, but increases privacy, retention, and discovery responsibilities. Directory conventions and partitioned files provide organization without necessarily providing atomic table changes. Transactional table formats can add coordinated metadata and snapshots. A lake's value depends on reliable dataset contracts rather than the volume accumulated.

## Why it matters

Lakes offer flexible, shared storage while requiring deliberate governance and publication protocols.

## What to know

- [ ] Raw/validated/curated zones and source-preserving ingestion
- [ ] Object naming, formats, partitions, manifests, and publication
- [ ] Schemas, catalogs, ownership, discovery, and data contracts
- [ ] Replay, late corrections, lifecycle, access boundaries, and cost
- [ ] Plain files versus transactional table formats; multi-engine compatibility

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Object storage; file formats.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [AWS: Data warehouses and data lakes](https://www.youtube.com/watch?v=oFLa5Z4D0yE) — Video · Compare raw and curated data, analytical serving, and workload fit.
- [Apache Hudi: Understanding the basics of the table format](https://www.youtube.com/watch?v=tUmQi6FKUfw) — Video · Focus on timeline, metadata, and data-file relationships.

### Read and practice

- **Start here:** [Microsoft: Data lakes](https://learn.microsoft.com/en-us/azure/architecture/data-guide/scenarios/data-lake) — Concept guide · Focus on raw data, discovery, file organization, and governance.
- **Explore:** [Microsoft: Extract, transform, and load](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl) — Concept guide · Compare ETL and ELT placement, processing, and source impact.
- **Explore:** [Apache Parquet: Overview](https://parquet.apache.org/docs/overview/) — Short guide · Connect column chunks, compression, and analytical reads.
- **Explore:** [Apache Iceberg: Introduction](https://iceberg.apache.org/docs/latest/) — Short overview · Identify the table abstraction above object files.
- **Explore:** [Delta Lake: Introduction](https://docs.delta.io/) — Concept guide · Compare transaction-log guarantees with plain Parquet files.
- **Explore:** [Apache Hudi: Concepts](https://hudi.apache.org/docs/concepts/) — Illustrated guide · Compare timeline, copy-on-write, merge-on-read, and table services.
- **Explore:** [AWS Glue: Data Catalog](https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html) — Concept guide · Trace metadata, crawlers, ownership, and discovery.
- **Explore:** [Amazon S3: Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) — Guide · Select expiration, storage transitions, and versioned-object behavior.

### Further reading and reference

- **Reference:** [AWS: What is a data lake?](https://aws.amazon.com/what-is/data-lake/) — A conceptual introduction to lakes, ingestion, analytics, and governance; vendor framing is not an implementation contract. <a class="resource-details" href="/start-here/resource-catalog/#db-lake-doc" aria-label="Resource details for AWS: What is a data lake?">Resource details</a>

## Practice

- Design raw and curated datasets for business events. Specify immutable source capture, schema contracts, and access restrictions.
- Publish a partitioned dataset while readers continue querying. Explain partial visibility with plain files and an alternative commit protocol.
- Plan a replay after discovering a transformation bug. Verify retained source data, code versions, permissions, and downstream invalidation.

## Readiness check

Explain how readers find a trustworthy dataset and how it can be rebuilt, secured, and deleted.

## Related topics

[Lakehouses and transactional table formats](/technical-foundations/databases-and-storage/lakehouse-table-formats/) · [Catalogs, schemas, and metadata management](/technical-foundations/databases-and-storage/data-catalogs/) · [Data lifecycle](/technical-foundations/databases-and-storage/data-lifecycle/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

