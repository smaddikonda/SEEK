---
title: "ETL versus ELT"
description: "A field guide to ETL versus ELT."
sidebar:
  order: 34
---

## Definition

Extract-transform-load transforms data before publishing it into a destination. Extract-load-transform lands data first and transforms it using destination-side compute. These labels describe placement and ordering of transformation boundaries; real platforms often mix both approaches.

Early transformation can reduce sensitive or unnecessary data before it lands. Loading raw inputs enables replay and flexible transformations but broadens storage, access, and retention responsibilities. In either design, contracts, idempotent writes, validation, and failure recovery matter more than the acronym. A reliable pipeline records which source inputs and code version produced each published result.

## Why it matters

Transformation placement changes privacy boundaries, recovery options, source load, and compute ownership.

## What to know

- [ ] Extraction boundaries, raw landing, staging, transformations, and publication
- [ ] Source impact, sensitive-data minimization, and validation placement
- [ ] Replayability, versioned inputs/code, deterministic transforms, and idempotency
- [ ] Pushdown, destination compute, schema drift, and transformation ownership
- [ ] Partial failures, quarantine, checkpoints, and atomic publication

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** SQL; data lifecycle; object storage.


## Learn

- **Primary:** [AWS: What is ETL?](https://aws.amazon.com/what-is/etl/) — Compare extraction, transformation, loading, and ELT; adapt boundaries to privacy and replay requirements. <a class="resource-details" href="/start-here/resource-catalog/#db-etl-doc" aria-label="Resource details for AWS: What is ETL?">Resource details</a>

## Practice

- Compare ETL and ELT for customer data containing sensitive fields. State where filtering, encryption, and authorization occur.
- Design a transformation failure after half the output is written. Ensure rerunning cannot publish duplicates or partial results.
- Rebuild a monthly metric after a rule changes. Identify retained inputs, code versions, and consumer cutover steps.

## Readiness check

Choose transformation boundaries and demonstrate a replay-safe path from source inputs to a validated published dataset.

## Related topics

[Batch versus streaming pipelines](/technical-foundations/databases-and-storage/batch-and-streaming-pipelines/) · [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/) · [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
