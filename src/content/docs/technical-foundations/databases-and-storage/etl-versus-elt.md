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

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [AWS: Data warehouses and data lakes](https://www.youtube.com/watch?v=oFLa5Z4D0yE) — Video · Compare raw and curated data, analytical serving, and workload fit.
- [Confluent: Debezium in action](https://www.youtube.com/watch?v=lkrOllX73ok) — Video · Watch inserts, updates, deletes, and replayable change events in the PostgreSQL demonstration.

### Read and practice

- **Start here:** [Microsoft: Extract, transform, and load](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl) — Concept guide · Compare ETL and ELT placement, processing, and source impact.
- **Explore:** [Kimball Group: ETL architecture's 34 subsystems](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/etl-architecture-34-subsystems/) — Original architecture guide · Select extraction, cleansing, conforming, and delivery responsibilities.
- **Explore:** [dbt: Incremental models](https://docs.getdbt.com/docs/build/incremental-models) — Tutorial · Focus on unique keys, filtering, and full-refresh recovery.
- **Explore:** [dbt: Data tests](https://docs.getdbt.com/docs/build/data-tests) — Tutorial · Add uniqueness, not-null, relationships, and custom invariant tests.
- **Explore:** [Apache Airflow: Best practices](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html) — Practical guide · Select transaction-like tasks, partitions, and repeatable output.
- **Explore:** [Microsoft: Data lakes](https://learn.microsoft.com/en-us/azure/architecture/data-guide/scenarios/data-lake) — Concept guide · Focus on raw data, discovery, file organization, and governance.
- **Explore:** [Tyler Akidau: The world beyond batch: Streaming 101](https://www.oreilly.com/radar/the-world-beyond-batch-streaming-101/) — Original illustrated article · Work through bounded/unbounded data and processing-time diagrams.
- **Explore:** [Debezium: Tutorial](https://debezium.io/documentation/reference/stable/kc-tutorial.html) — Hands-on tutorial · Capture inserts, updates, and deletes; inspect offsets and event envelopes.

### Further reading and reference

- **Reference:** [AWS: What is ETL?](https://aws.amazon.com/what-is/etl/) — Compare extraction, transformation, loading, and ELT; adapt boundaries to privacy and replay requirements. <a class="resource-details" href="/start-here/resource-catalog/#db-etl-doc" aria-label="Resource details for AWS: What is ETL?">Resource details</a>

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

