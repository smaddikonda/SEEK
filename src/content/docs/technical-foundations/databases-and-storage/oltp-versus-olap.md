---
title: "OLTP versus OLAP workloads"
description: "A field guide to OLTP versus OLAP workloads."
sidebar:
  order: 23
---

## Definition

Online transaction processing handles operational requests such as creating orders or updating balances, usually with short, selective operations and concurrency requirements. Online analytical processing explores many records to calculate aggregates, trends, and comparisons. The distinction describes workload behavior, not a rule that a product belongs permanently to one category.

Scan-heavy analytics can compete with operational traffic for CPU, memory, I/O, and locks. Separate analytical systems reduce contention but introduce data movement, freshness, governance, and reconciliation work. Hybrid systems can support both patterns, yet still need workload isolation and capacity evidence.

## Why it matters

Workload classification helps choose layouts, freshness targets, and isolation without weakening operational reliability.

## What to know

- [ ] Point lookups/short writes versus scans/aggregates; latency and throughput
- [ ] Concurrency, transaction size, update patterns, and resource contention
- [ ] Operational reporting, HTAP, materialized views, and read replicas
- [ ] Data movement, staleness budgets, reconciliation, and source impact
- [ ] Workload isolation, capacity, cost, and end-user expectations

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** SQL; transactions.


## Learn

- **Primary:** [Microsoft: OLAP in Azure](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/online-analytical-processing) — Compare analytical workload traits and architecture; service choices and product guidance are Azure-specific. <a class="resource-details" href="/start-here/resource-catalog/#db-olap-doc" aria-label="Resource details for Microsoft: OLAP in Azure">Resource details</a>

## Practice

- Classify checkout, fraud checks, daily revenue, and exploratory cohort analysis by access pattern and freshness requirement.
- Compare running a large report on the primary, a replica, and an analytical store. Account for contention and consistency.
- Design a reporting feed with a five-minute freshness target and explain behavior when ingestion falls behind.

## Readiness check

Choose a workload boundary and justify its latency, freshness, correctness, and isolation tradeoffs.

## Related topics

[Row-oriented versus columnar storage](/technical-foundations/databases-and-storage/row-and-columnar-storage/) · [Data warehouses](/technical-foundations/databases-and-storage/data-warehouses/) · [ETL versus ELT](/technical-foundations/databases-and-storage/etl-versus-elt/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
