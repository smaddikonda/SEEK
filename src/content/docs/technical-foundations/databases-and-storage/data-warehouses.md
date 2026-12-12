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

- **Primary:** [Microsoft Fabric: What is Fabric Data Warehouse?](https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing) — A concrete warehouse architecture with analytical SQL and shared storage; distinguish general warehouse concepts from Fabric-specific capabilities. <a class="resource-details" href="/start-here/resource-catalog/#db-warehouse-doc" aria-label="Resource details for Microsoft Fabric: What is Fabric Data Warehouse?">Resource details</a>
- **Complementary:** [Kimball Group: Dimensional Modeling Techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) — Select grain, fact-table types, dimensions, additive facts, and slowly changing dimension techniques; work through a single business process. <a class="resource-details" href="/start-here/resource-catalog/#db-dimensional-doc" aria-label="Resource details for Kimball Group: Dimensional Modeling Techniques">Resource details</a>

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
