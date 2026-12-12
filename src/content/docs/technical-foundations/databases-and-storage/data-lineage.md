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

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [DataHub: Lineage 101](https://www.youtube.com/watch?v=rONGpsndzRw) — Video · Trace upstream/downstream dependencies and impact analysis; compare captured lineage with missing external copies.
- [DataHub: Ingestion transformers](https://www.youtube.com/watch?v=V3Oz8SoK5hU) — Video · Watch the metadata enrichment demonstration: tags, browse paths, and transformation ownership.

### Read and practice

- **Start here:** [OpenLineage: About](https://openlineage.io/docs/) — Concept guide · Start with run/job/dataset events and linked examples.
- **Explore:** [OpenLineage: Facets](https://openlineage.io/docs/spec/facets/) — Focused guide · Select schema, ownership, quality, and version metadata.
- **Explore:** [DataHub: Lineage](https://docs.datahub.com/docs/features/feature-guides/lineage/) — Practical guide · Explore upstream/downstream impact and column-level lineage.
- **Explore:** [DataHub: Architecture](https://docs.datahub.com/docs/architecture/architecture) — Illustrated guide · Separate metadata ingestion, search, and serving.
- **Explore:** [dbt: Model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) — Guide · Distinguish schema contracts from semantic quality guarantees.
- **Explore:** [dbt: Snapshots](https://docs.getdbt.com/docs/build/snapshots) — Tutorial · Trace historical versions and slowly changing dimensions.
- **Explore:** [Google SRE: Data processing pipelines](https://sre.google/workbook/data-processing/) — Open book chapter · Select pipeline SLOs, freshness, validation, and operational examples.

### Further reading and reference

- **Reference:** [OpenLineage: Object Model](https://openlineage.io/docs/spec/object-model/) — Study job, run, dataset, and facet relationships; capture does not guarantee complete dependency discovery. <a class="resource-details" href="/start-here/resource-catalog/#db-lineage-doc" aria-label="Resource details for OpenLineage: Object Model">Resource details</a>
- **Reference:** [OpenMetadata: Documentation](https://docs.open-metadata.org/) — Select discovery, ownership, data contracts, and lineage guides; a discovery system is distinct from an engine's transactional table catalog. <a class="resource-details" href="/start-here/resource-catalog/#db-openmetadata-doc" aria-label="Resource details for OpenMetadata: Documentation">Resource details</a>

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

