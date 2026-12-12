---
title: "Sharding"
description: "A field guide to Sharding."
sidebar:
  order: 12
---

## Definition

Sharding distributes data across independently operated storage partitions, usually using a shard key. It expands capacity beyond one node but introduces routing, placement, and cross-shard coordination. Hashing, ranges, and directories make different tradeoffs for locality, rebalancing, and hotspot control.

The key determines which operations remain local. Global uniqueness, joins, transactions, and ordered pagination become harder when records span shards. Adding capacity requires moving data while reads and writes continue, preserving ownership and handling retries. A small number of overloaded keys can dominate load even when total storage is evenly distributed.

## Why it matters

Sharding trades operational simplicity for capacity and failure isolation; choosing it prematurely adds lasting complexity.

## What to know

- [ ] Hash/range/directory routing; shard keys and tenant locality
- [ ] Hot keys, skew, scatter-gather, and cross-shard operations
- [ ] Global identifiers, uniqueness, transactions, and secondary indexes
- [ ] Rebalancing, resharding, ownership transitions, and migration correctness
- [ ] Per-shard capacity, recovery, failure domains, and operational overhead

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Partitioning; replication; transactions.

Everyone should explain the model and tradeoffs; take it to the stated depth when your role uses this kind of platform.
## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Introduction to Distributed Databases](https://www.youtube.com/watch?v=o7bjRUcDMx0) — University video · Select partitioning, routing, and failure boundaries. Full lecture is optional.
- [CMU Database Group: Distributed OLTP Database Systems](https://www.youtube.com/watch?v=3wNmpE6DsSs) — University video · Select transactions, replication, and coordination tradeoffs. Full lecture is optional.

### Read and practice

- **Start here:** [Microsoft: Sharding pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding) — Illustrated pattern · Compare routing choices, hot partitions, and cross-shard work.
- **Explore:** [MongoDB: Shard keys](https://www.mongodb.com/docs/manual/core/sharding-shard-key/) — Focused guide · Evaluate cardinality, frequency, monotonicity, and routing.
- **Explore:** [MongoDB: Balancer](https://www.mongodb.com/docs/manual/core/sharding-balancer-administration/) — Operational guide · Trace chunk movement and balancing costs.
- **Explore:** [DynamoDB: Best practices for partition keys](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html) — Worked guide · Identify uneven access and hot-key risks.
- **Explore:** [Apache Cassandra: Data modeling](https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html) — Concept guide · Start from queries and distinguish partition from clustering keys.
- **Explore:** [DynamoDB: Data modeling building blocks](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/data-modeling-blocks.html) — Worked examples · Select composite sort keys, sparse indexes, and multitenancy.

### Further reading and reference

- **Reference:** [MongoDB: Sharding](https://www.mongodb.com/docs/manual/sharding/) — A concrete example of shard keys, routing, distribution, and balancing; MongoDB details are not universal sharding guarantees. <a class="resource-details" href="/start-here/resource-catalog/#db-sharding-doc" aria-label="Resource details for MongoDB: Sharding">Resource details</a>

## Practice

- Choose a shard key for a SaaS database with uneven tenants. Evaluate local transactions, tenant growth, and large-customer isolation.
- Design a shard move with ongoing writes. Define copy, catch-up, routing cutover, ownership, and rollback.
- Investigate one hot customer on an otherwise balanced cluster. Compare key splitting, caching, and workload isolation.

## Readiness check

Defend the need for sharding and explain routing, rebalancing, and cross-shard correctness under failure.

## Related topics

[Partitioning](/technical-foundations/databases-and-storage/partitioning/) · [Replication](/technical-foundations/databases-and-storage/replication/) · [SQL versus NoSQL](/technical-foundations/databases-and-storage/sql-versus-nosql/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

