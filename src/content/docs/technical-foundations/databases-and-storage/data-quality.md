---
title: "Data quality, validation, and reconciliation"
description: "A field guide to Data quality, validation, and reconciliation."
sidebar:
  order: 38
---

## Definition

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

- **Primary:** [Great Expectations: Documentation](https://docs.greatexpectations.io/docs/) — Study expectations, validation, results, and actions; focus on quality rules before framework APIs. <a class="resource-details" href="/start-here/resource-catalog/#db-quality-doc" aria-label="Resource details for Great Expectations: Documentation">Resource details</a>

## Practice

- Validate orders with schema, uniqueness, foreign-key, and amount rules. Separate bad rows from conditions that must block publication.
- Reconcile source and target by partition using counts, monetary sums, and missing/extra keys. Detect equal-count but different-content errors.
- Introduce duplicate, late, and malformed records. Define quarantine, owner alerts, repair, and safe reprocessing.

## Readiness check

Show that a published dataset meets defined business checks and can detect and repair realistic ingestion defects.

## Related topics

[CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/) · [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/) · [Freshness, completeness, and cost](/technical-foundations/databases-and-storage/data-platform-operations/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
