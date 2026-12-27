---
title: "Data quality, validation, and reconciliation"
description: "Data systems can remain operational while silently producing wrong answers; quality needs explicit evidence."
sidebar:
  order: 38
---

## What it is

Data quality measures whether a dataset is fit for its intended use. Validity, uniqueness, completeness, consistency, accuracy, and timeliness describe different properties. Passing a schema check proves structure, not whether a business metric is true.

Validation can reject, quarantine, flag, or delay publication depending on severity and the consequences of stale versus incorrect output. Reconciliation compares independently meaningful counts, sums, keys, or invariants across boundaries. Matching row counts alone can hide duplicated and missing records that cancel each other. Quality rules need ownership, versioning, exception handling, and repair paths.

## Why it matters

Data systems can remain operational while silently producing wrong answers; quality needs explicit evidence.

## What to know

- [ ] Schema/type/domain checks; key uniqueness and referential integrity
- [ ] Completeness, missing intervals, distribution drift, and freshness
- [ ] Business invariants, source-to-target reconciliation, and control totals
- [ ] Blocking versus warning, quarantine, repair, and false positives
- [ ] Versioned contracts, ownership, tests, and incident response

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** SQL; data contracts; incremental processing.


## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [DataHub: Investigating data quality issues](https://www.youtube.com/watch?v=i1HqnMmXzBQ) — Video · Watch the ownership, context, and investigation workflow; this is a product-specific operational example.
- [DataHub: Lineage 101](https://www.youtube.com/watch?v=rONGpsndzRw) — Video · Trace upstream/downstream dependencies and impact analysis; compare captured lineage with missing external copies.

### Read and practice

- **Start with this:** [dbt: Data tests](https://docs.getdbt.com/docs/build/data-tests) — Tutorial · Add uniqueness, not-null, relationships, and custom invariant tests.
- **Explore:** [dbt: Model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) — Guide · Distinguish schema contracts from semantic quality guarantees.
- **Explore:** [dbt: Source freshness](https://docs.getdbt.com/docs/deploy/source-freshness) — Tutorial · Choose freshness thresholds and understand their measurement boundary.
- **Explore:** [Google SRE: Data processing pipelines](https://sre.google/workbook/data-processing/) — Open book chapter · Select pipeline SLOs, freshness, validation, and operational examples.
- **Explore:** [PostgreSQL: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — Guide · Work through key, check, nullability, and referential-action examples.
- **Explore:** [OpenLineage: Facets](https://openlineage.io/docs/spec/facets/) — Focused guide · Select schema, ownership, quality, and version metadata.
- **Explore:** [Apache Airflow: Best practices](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html) — Practical guide · Select transaction-like tasks, partitions, and repeatable output.
- **Explore:** [Kimball Group: ETL architecture's 34 subsystems](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/etl-architecture-34-subsystems/) — Original architecture guide · Select extraction, cleansing, conforming, and delivery responsibilities.

### Further reading and reference

- **Reference:** [Great Expectations: Documentation](https://docs.greatexpectations.io/docs/) — Study expectations, validation, results, and actions; focus on quality rules before framework APIs. <a class="resource-details" href="/start-here/resource-catalog/#db-quality-doc" aria-label="Resource details for Great Expectations: Documentation">Resource details</a>

## Practice

- Validate orders with schema, uniqueness, foreign-key, and amount rules. Separate bad rows from conditions that must block publication.
- Reconcile source and target by partition using counts, monetary sums, and missing/extra keys. Detect equal-count but different-content errors.
- Introduce duplicate, late, and malformed records. Define quarantine, owner alerts, repair, and safe reprocessing.

## Readiness check

Show that a published dataset meets defined business checks and can detect and repair realistic ingestion defects.

## Related topics

- [Datasets, splitting, and data leakage](/specialization-paths/machine-learning-engineering-and-mlops/data-splits-and-leakage/)
- [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/)
- [Data observability and quality incident response](/technical-foundations/databases-and-storage/data-observability/)
- [CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/)
- [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/)
- [Freshness, completeness, and cost](/technical-foundations/databases-and-storage/data-platform-operations/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)
