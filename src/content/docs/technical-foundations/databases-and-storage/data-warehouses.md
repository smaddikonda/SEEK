---
title: "Data warehouses"
description: "A field guide to Data warehouses."
sidebar:
  order: 25
---

## Definition

A data warehouse organizes integrated data for analytical queries and reporting. It commonly combines ingestion, durable storage, compute, modeling, security, and workload management. Curated definitions for entities and metrics help different teams ask consistent questions across source systems.

Loading data into one platform does not make it correct or coherent. Source grain, history, joins, late corrections, and metric ownership need explicit contracts. Warehouses often use dimensional models and columnar execution, but designs vary. Separating raw ingestion, transformations, and serving models makes lineage and recovery easier to reason about while adding operational responsibilities.

## Why it matters

Warehouses support shared analytics only when data contracts, resource isolation, and metric semantics are clear.

## What to know

- [ ] Staging, integration, marts, semantic definitions, and metric ownership
- [ ] Dimensional modeling, grain, history, and conformed dimensions
- [ ] Ingestion/transform cadence, late corrections, and reconciliation
- [ ] Workload management, scan cost, materialization, and concurrency
- [ ] Access boundaries, discovery, quality, lineage, and recovery

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** SQL; OLTP versus OLAP; dimensional modeling.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Distributed OLAP Database Systems](https://www.youtube.com/watch?v=L6E75IyBgpk) — University video · Select distributed scans, shuffles, and analytical execution. Full lecture is optional.
- [CMU Database Group: Storage Models & Compression](https://www.youtube.com/watch?v=nhlpwmOBEiE) — University video · Select row/column layout and compression sections. Full lecture is optional.

### Read and practice

- **Start here:** [Microsoft: Dimensional modeling in a data warehouse](https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-overview) — Concept guide · Trace facts, dimensions, history, and warehouse design decisions.
- **Explore:** [Kimball Group: Grain](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/) — Short original explanation · Declare what one fact row represents before choosing measures.
- **Explore:** [dbt: Snapshots](https://docs.getdbt.com/docs/build/snapshots) — Tutorial · Trace historical versions and slowly changing dimensions.
- **Explore:** [Microsoft: Extract, transform, and load](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl) — Concept guide · Compare ETL and ELT placement, processing, and source impact.
- **Explore:** [Snowflake: Virtual warehouses](https://docs.snowflake.com/en/user-guide/warehouses) — Guide · Select workload isolation, sizing, and lifecycle behavior.

### Further reading and reference

- **Reference:** [Microsoft Fabric: What is Fabric Data Warehouse?](https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing) — A concrete warehouse architecture with analytical SQL and shared storage; distinguish general warehouse concepts from Fabric-specific capabilities. <a class="resource-details" href="/start-here/resource-catalog/#db-warehouse-doc" aria-label="Resource details for Microsoft Fabric: What is Fabric Data Warehouse?">Resource details</a>
- **Reference:** [Kimball Group: Dimensional Modeling Techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) — Select grain, fact-table types, dimensions, additive facts, and slowly changing dimension techniques; work through a single business process. <a class="resource-details" href="/start-here/resource-catalog/#db-dimensional-doc" aria-label="Resource details for Kimball Group: Dimensional Modeling Techniques">Resource details</a>

## Practice

- Design an orders warehouse with raw landing, transformations, and revenue marts. Define data grain and metric ownership.
- Reconcile daily totals to the operational source while handling refunds, late records, and differing time zones.
- Isolate a dashboard workload from exploratory scans and backfills. Define freshness, concurrency, and cost limits.

## Readiness check

Describe an analytical platform that produces consistent metrics and can recover a failed transformation without losing source traceability.

## Related topics

[Fact tables, dimensions, and slowly changing dimensions](/technical-foundations/databases-and-storage/dimensional-modeling/) · [Separation of storage and compute](/technical-foundations/databases-and-storage/storage-compute-separation/) · [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

