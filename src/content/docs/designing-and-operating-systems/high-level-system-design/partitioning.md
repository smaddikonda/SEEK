---
title: "Partitioning"
description: "A field guide to Partitioning."
sidebar:
  order: 9
---

## Definition

Partitioning divides data or work according to an ownership rule so subsets can scale or fail independently. Range, hash, directory, tenant, and geographic schemes trade locality against balance and operational complexity. Table partitioning, application sharding, and stream partitions have different scopes.

The key determines which queries, transactions, and ordered operations remain local. Resizing and moving partitions require routing, catch-up, ownership transfer, and rollback. Uniform storage does not imply uniform request load, and a single hot entity can exceed one partition's capacity. Start with access and failure requirements, then specify the migration protocol.

## Why it matters

Partition boundaries define both scaling ceilings and the cross-boundary work a design must handle.

## What to know

- [ ] Partition key, range/hash/directory schemes, and locality
- [ ] Data size versus traffic skew; hot tenants and single-key limits
- [ ] Cross-partition queries, transactions, ordering, and identifiers
- [ ] Routing, placement, rebalancing, ownership, and resharding
- [ ] Recovery granularity, blast radius, capacity, and operational overhead

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Data models; replication; sharding fundamentals.

## Learn

- **Primary:** [Microsoft: Sharding pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding) — Study shard keys, routing, skew, movement, and query boundaries; partitioning scope depends on the store. <a class="resource-details" href="/start-here/resource-catalog/#hro-sharding-pattern" aria-label="Resource details for Microsoft: Sharding pattern">Resource details</a>

## Practice

- Choose a partition key for a tenant service with one customer responsible for half the traffic.
- Design a partition move with ongoing writes, a routing cutover, and a rollback boundary.
- Compare time and entity partitioning for an event service that needs both ordered writes and time-range queries.

## Readiness check

Defend a key and ownership scheme through skew, growth, failure, and rebalancing.

## Related topics

[Hot spots](/designing-and-operating-systems/high-level-system-design/hot-spots/) · [Multi-tenancy](/designing-and-operating-systems/high-level-system-design/multi-tenancy/) · [Geographic distribution](/designing-and-operating-systems/high-level-system-design/geographic-distribution/) · [Sharding](/technical-foundations/databases-and-storage/sharding/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._
