---
title: "Separation of storage and compute"
description: "A field guide to Separation of storage and compute."
sidebar:
  order: 27
---

## Definition

Separating storage and compute allows persistent data to outlive independently allocated query or processing workers. Multiple compute groups can share a dataset while scaling or pausing independently. This is an architectural pattern used by many warehouses and lake platforms, not a promise that all resources scale without limits.

Shared storage still has throughput, request, and metadata costs. Worker caches affect cold-start behavior, and concurrent engines need consistent table metadata and compatible access policies. Resource isolation, locality, network transfer, and workload governance determine whether independent compute actually improves cost and reliability.

## Why it matters

Independent scaling creates useful isolation options but can hide shared bottlenecks and duplicated work.

## What to know

- [ ] Durable shared storage, ephemeral workers, and metadata/control planes
- [ ] Independent scaling, autosuspension, concurrency, and workload isolation
- [ ] Local caches, cold starts, locality, network transfer, and scan cost
- [ ] Shared storage/metadata bottlenecks and multi-engine coordination
- [ ] Compute quotas, cost attribution, access control, and failure boundaries

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Object storage; data warehouses.

Everyone should explain the model and tradeoffs; take it to the stated depth when your role uses this kind of platform.
## Learn

- **Primary:** [Snowflake: Architecture](https://docs.snowflake.com/en/user-guide/intro-key-concepts) — Study independent storage, compute, and cloud services; caching and resource behavior are product-specific. <a class="resource-details" href="/start-here/resource-catalog/#db-separation-doc" aria-label="Resource details for Snowflake: Architecture">Resource details</a>

## Practice

- Design separate compute for dashboards, transformations, and ad hoc analysis over shared data. Identify shared failure points.
- Compare warm and cold query runs after scaling workers. Separate cache effects from additional capacity.
- Estimate the cost of repeated full scans by three teams and evaluate materialization, pruning, and quotas.

## Readiness check

Defend independent scaling and isolation while identifying the storage, metadata, and network limits that remain shared.

## Related topics

[Object storage](/technical-foundations/databases-and-storage/object-storage/) · [Data warehouses](/technical-foundations/databases-and-storage/data-warehouses/) · [Freshness, completeness, and cost](/technical-foundations/databases-and-storage/data-platform-operations/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
