---
title: "Hot spots"
description: "A field guide to Hot spots."
sidebar:
  order: 10
---

## Definition

A hot spot is a disproportionately busy resource or ownership unit that limits performance despite spare capacity elsewhere. It can be a key, tenant, partition, lock, queue, cache item, metadata service, or dependency. Averages can hide it.

The remedy depends on the unit that cannot be parallelized. Caching, splitting ownership, batching, replication, admission control, and changing the workload each address different causes. Salting or repartitioning can break order, locality, uniqueness, or aggregation semantics. First identify whether the pressure is on reads, writes, coordination, or downstream capacity, then verify both performance and correctness.

## Why it matters

Adding workers cannot solve a bottleneck that all workers still share.

## What to know

- [ ] Per-key/tenant/partition distribution; averages versus tail behavior
- [ ] Read versus write hot spots; locks, metadata, and coordination limits
- [ ] Caching, read replication, batching, coalescing, and single-flight
- [ ] Key splitting/salting, locality, ordering, and aggregation tradeoffs
- [ ] Fairness, quotas, admission, skew metrics, and bottleneck validation

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Partitioning; capacity estimation.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [ByteByteGo: Caching Pitfalls Every Developer Should Know](https://www.youtube.com/watch?v=wh98s0XhMmQ) — Start with stampedes, misses, and freshness pitfalls.
- **Video:** [ByteByteGo: Consistent Hashing](https://www.youtube.com/watch?v=UF9Iqmg94tk) — Use the ring and virtual-node examples to reason about placement and skew.

- **Focused guide:** [DynamoDB: Designing partition keys](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html) — Use the key-distribution examples to diagnose skew.
- **Short guide:** [DynamoDB: Write sharding](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html) — Compare random and calculated suffixes and their query cost.
- **Focused guide:** [DynamoDB: Adaptive capacity](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html) — Read burst and hot-partition limits rather than assuming infinite per-key capacity.
- **Guide:** [MongoDB: Choose a shard key](https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/) — Compare cardinality, frequency, monotonicity, and query targeting.
- **API example:** [Go: singleflight](https://pkg.go.dev/golang.org/x/sync/singleflight) — Read the example for suppressing duplicate in-flight loads.

- **Primary:** [Microsoft: Sharding pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding) — Study shard keys, routing, skew, movement, and query boundaries; partitioning scope depends on the store. <a class="resource-details" href="/start-here/resource-catalog/#hro-sharding-pattern" aria-label="Resource details for Microsoft: Sharding pattern">Resource details</a>
- **Complementary:** [Google SRE Workbook: Managing Load](https://sre.google/workbook/managing-load/) — Study capacity, load balancing, overload, and handling constrained resources; verify safe limits under a realistic workload. <a class="resource-details" href="/start-here/resource-catalog/#hro-load-management" aria-label="Resource details for Google SRE Workbook: Managing Load">Resource details</a>

## Practice

- Diagnose one overloaded partition while others remain idle. Identify whether the key can be split safely.
- Compare caching a popular read with splitting a popular counter's writes, including merge semantics.
- Protect small tenants from a large tenant and verify that per-tenant limits do not overload a shared dependency.

## Readiness check

Identify the constrained ownership unit and propose a remedy with explicit effects on ordering, locality, and fairness.

## Related topics

[Partitioning](/designing-and-operating-systems/high-level-system-design/partitioning/) · [Caching](/designing-and-operating-systems/high-level-system-design/caching/) · [Multi-tenancy](/designing-and-operating-systems/high-level-system-design/multi-tenancy/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._

