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

- **Primary:** [AWS: What is a data lake?](https://aws.amazon.com/what-is/data-lake/) — A conceptual introduction to lakes, ingestion, analytics, and governance; vendor framing is not an implementation contract. <a class="resource-details" href="/start-here/resource-catalog/#db-lake-doc" aria-label="Resource details for AWS: What is a data lake?">Resource details</a>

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
