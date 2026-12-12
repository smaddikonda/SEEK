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


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [ByteByteGo: Consistent Hashing](https://www.youtube.com/watch?v=UF9Iqmg94tk) — Use the ring and virtual-node examples to reason about placement and skew.
- **Video:** [ByteByteGo: Scalability Simply Explained in 10 Minutes](https://www.youtube.com/watch?v=EWS_CIxttVw) — Connect bottlenecks, workload growth, caching, and partitioning.

- **Focused guide:** [DynamoDB: Designing partition keys](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html) — Use the key-distribution examples to diagnose skew.
- **Short guide:** [DynamoDB: Write sharding](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html) — Compare random and calculated suffixes and their query cost.
- **Guide:** [MongoDB: Choose a shard key](https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/) — Compare cardinality, frequency, monotonicity, and query targeting.
- **Tutorial documentation:** [PostgreSQL: Table partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html) — Read the declarative partitioning example and pruning section; local partitions are not distributed shards.
- **Optional paper:** [DynamoDB paper](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) — Read sections 4.1–4.3 for consistent hashing, placement, and replication.
- **Engineering article:** [AWS Builders’ Library: Workload isolation using shuffle-sharding](https://aws.amazon.com/builders-library/workload-isolation-using-shuffle-sharding/) — Use the diagrams to reason about tenant blast radius.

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

