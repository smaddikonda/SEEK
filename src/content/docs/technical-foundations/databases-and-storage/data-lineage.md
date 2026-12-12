---
title: "Data lineage, provenance, and discoverability"
description: "A field guide to Data lineage, provenance, and discoverability."
sidebar:
  order: 39
---

## Definition

Lineage records how datasets and fields depend on sources and transformations. Provenance adds evidence about how a particular result was produced, including input versions, parameters, code, and execution. Discoverability helps people find a dataset and understand its purpose, owner, and limitations.

A static diagram is useful but may miss dynamic SQL, external exports, or manual processes. Runtime lineage can improve visibility while still needing semantic ownership and completeness checks. Reproducibility requires retained inputs and compatible execution, not just a job name. Lineage metadata can itself expose sensitive names or query text and needs access controls.

## Why it matters

Reliable lineage supports incident impact analysis, metric explanations, schema changes, and deletion planning.

## What to know

- [ ] Dataset/table/column lineage; static versus runtime capture
- [ ] Job/run/dataset identifiers, input/output versions, and transformation metadata
- [ ] Business definitions, owners, contracts, search, and documentation
- [ ] Impact analysis, reproducibility, unknown dependencies, and manual exports
- [ ] Metadata security, retention, completeness, and lineage verification

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Data catalogs; pipeline orchestration.


## Learn

- **Primary:** [OpenLineage: Object Model](https://openlineage.io/docs/spec/object-model/) — Study job, run, dataset, and facet relationships; capture does not guarantee complete dependency discovery. <a class="resource-details" href="/start-here/resource-catalog/#db-lineage-doc" aria-label="Resource details for OpenLineage: Object Model">Resource details</a>
- **Complementary:** [OpenMetadata: Documentation](https://docs.open-metadata.org/) — Select discovery, ownership, data contracts, and lineage guides; a discovery system is distinct from an engine's transactional table catalog. <a class="resource-details" href="/start-here/resource-catalog/#db-openmetadata-doc" aria-label="Resource details for OpenMetadata: Documentation">Resource details</a>

## Practice

- Trace a dashboard metric to source columns, joins, filters, and a particular pipeline run. Identify missing evidence.
- Assess a column removal using known consumers and a search for undeclared exports or dynamic queries.
- Reproduce a historical report using versioned inputs, transformation code, and parameters. Document what retained lineage cannot recover.

## Readiness check

Explain where a result came from and identify affected consumers of a change without treating incomplete lineage as exhaustive.

## Related topics

[Catalogs, schemas, and metadata management](/technical-foundations/databases-and-storage/data-catalogs/) · [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/) · [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
