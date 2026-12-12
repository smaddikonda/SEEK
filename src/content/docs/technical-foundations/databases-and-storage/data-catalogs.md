---
title: "Catalogs, schemas, and metadata management"
description: "A field guide to Catalogs, schemas, and metadata management."
sidebar:
  order: 31
---

## Definition

A data catalog helps users and engines discover and interpret datasets. Technical metadata can include names, locations, schemas, owners, partitions, and table snapshots. Business metadata adds definitions, sensitivity, and intended use. Different platforms use catalog and schema to describe different namespace levels.

A transactional table catalog may also coordinate atomic metadata-pointer updates; that role differs from a searchable inventory. Discovery does not grant access, and schema discovery does not prove compatibility or quality. Metadata needs lifecycle ownership so deleted, renamed, or replaced datasets do not leave misleading entries or unsafe permissions.

## Why it matters

Reliable metadata is necessary for multi-engine queries, understandable datasets, and safe discovery.

## What to know

- [ ] Catalog versus database/schema/namespace; business versus technical metadata
- [ ] Table registration, location, schema versions, partitions, and statistics
- [ ] Transactional catalog commits versus discovery/search functions
- [ ] Ownership, descriptions, sensitivity, permissions, and stale entries
- [ ] Metastore interoperability, caching, consistency, and metadata availability

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Data lakes; schemas and access control.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [DataHub: Lineage 101](https://www.youtube.com/watch?v=rONGpsndzRw) — Video · Trace upstream/downstream dependencies and impact analysis; compare captured lineage with missing external copies.
- [DataHub: Ingestion transformers](https://www.youtube.com/watch?v=V3Oz8SoK5hU) — Video · Watch the metadata enrichment demonstration: tags, browse paths, and transformation ownership.

### Read and practice

- **Start here:** [AWS Glue: Data Catalog](https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html) — Concept guide · Trace metadata, crawlers, ownership, and discovery.
- **Explore:** [Apache Iceberg: Catalog configuration](https://github.com/apache/iceberg/blob/main/docs/docs/spark-configuration.md) — Source documentation · Select catalog configuration and identify who owns atomic table metadata commits.
- **Explore:** [DataHub: Architecture](https://docs.datahub.com/docs/architecture/architecture) — Illustrated guide · Separate metadata ingestion, search, and serving.
- **Explore:** [OpenLineage: Object model](https://openlineage.io/docs/spec/object-model/) — Illustrated guide · Trace identifiers, facets, runs, and input/output datasets.
- **Explore:** [OpenLineage: Facets](https://openlineage.io/docs/spec/facets/) — Focused guide · Select schema, ownership, quality, and version metadata.
- **Explore:** [dbt: Model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) — Guide · Distinguish schema contracts from semantic quality guarantees.
- **Explore:** [Apache Iceberg: Reliability](https://iceberg.apache.org/docs/latest/reliability/) — Concept guide · Trace optimistic commits, retries, and concurrent writers.
- **Explore:** [Amazon S3: Data consistency model](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#ConsistencyModel) — Focused section · Identify the object-level consistency boundary.

### Further reading and reference

- **Reference:** [Apache Iceberg: Configuration and catalogs](https://iceberg.apache.org/docs/latest/configuration/) — Understand catalog responsibilities and implementation options for locating and committing table metadata. <a class="resource-details" href="/start-here/resource-catalog/#db-catalog-doc" aria-label="Resource details for Apache Iceberg: Configuration and catalogs">Resource details</a>
- **Reference:** [OpenMetadata: Documentation](https://docs.open-metadata.org/) — Select discovery, ownership, data contracts, and lineage guides; a discovery system is distinct from an engine's transactional table catalog. <a class="resource-details" href="/start-here/resource-catalog/#db-openmetadata-doc" aria-label="Resource details for OpenMetadata: Documentation">Resource details</a>

## Practice

- Register a curated dataset with owner, grain, freshness, sensitivity, and location. Verify a new consumer can interpret it.
- Distinguish a table catalog's commit responsibilities from an organization's discovery portal and identity policies.
- Rename or retire a dataset used by two engines. Plan compatibility, cached metadata, dependent jobs, and catalog cleanup.

## Readiness check

Explain how an engine resolves a table and how a person discovers its meaning, owner, access policy, and current status.

## Related topics

[Lakehouses and transactional table formats](/technical-foundations/databases-and-storage/lakehouse-table-formats/) · [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/) · [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

