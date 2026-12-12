---
title: "Indexes"
description: "A field guide to Indexes."
sidebar:
  order: 4
---

## Definition

An index is an auxiliary access structure that helps locate records or satisfy an ordering without scanning all stored data. B-tree indexes support many equality and range workloads; other index families serve different access patterns. Indexes consume storage and add work to writes, maintenance, and replication.

Composite indexes depend on column order and the predicates and sort order used by a query. Selectivity alone does not determine usefulness: data distribution, correlation, result size, and visibility rules matter too. An index-only or covering access path can reduce table reads, but its conditions are engine-specific. An index should be justified by measured plans and workload costs.

## Why it matters

Good indexing balances read latency against write amplification, storage, and operational maintenance.

## What to know

- [ ] B-tree versus hash, inverted, spatial, and specialized indexes
- [ ] Composite key order; equality/range predicates and sorting
- [ ] Selectivity, cardinality, skew, expression and partial indexes
- [ ] Covering/index-only scans; clustered versus secondary layouts
- [ ] Write amplification, uniqueness, unused indexes, and safe index creation

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** SQL; basic complexity analysis.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Indexes & Filters I](https://www.youtube.com/watch?v=scUtG_6M_lU) — University video · Select B+ tree operations and access-pattern examples. Full lecture is optional.
- [CMU Database Group: Indexes & Filters II](https://www.youtube.com/watch?v=foMMYyycRgk) — University video · Select index tradeoffs and filters; detailed implementation is optional. Full lecture is optional.

### Read and practice

- **Start here:** [Use The Index, Luke: Anatomy of an index](https://use-the-index-luke.com/sql/anatomy) — Open book chapter · Build an intuitive model of B-tree traversal.
- **Explore:** [Use The Index, Luke: The WHERE clause](https://use-the-index-luke.com/sql/where-clause) — Open book chapter · Study equality, ranges, and multicolumn index order.
- **Explore:** [PostgreSQL: Multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html) — Focused guide · Test column order against equality and range predicates.
- **Explore:** [PostgreSQL: Partial indexes](https://www.postgresql.org/docs/current/indexes-partial.html) — Focused guide · Match predicates and understand when a partial index can be used.
- **Explore:** [PostgreSQL: Index-only scans and covering indexes](https://www.postgresql.org/docs/current/indexes-index-only-scans.html) — Focused guide · Compare heap visibility and INCLUDE columns.
- **Explore:** [PostgreSQL: Index types](https://www.postgresql.org/docs/current/indexes-types.html) — Short guide · Compare B-tree, hash, GiST, GIN, and BRIN by workload.

### Further reading and reference

- **Reference:** [PostgreSQL: Indexes](https://www.postgresql.org/docs/current/indexes.html) — Select index types, multicolumn, expression, partial, and index-only sections; do not assume all engines share the same physical layout. <a class="resource-details" href="/start-here/resource-catalog/#db-indexes-doc" aria-label="Resource details for PostgreSQL: Indexes">Resource details</a>

## Practice

- Create a composite index for tenant-scoped order history with status and date filters. Compare alternative column orders with actual plans.
- Measure insert throughput and index size before and after adding several indexes to a disposable database.
- Evaluate a low-selectivity filter at different table sizes and distributions. Explain why a sequential scan can be the correct choice.

## Readiness check

Recommend an index from measured access patterns and defend its read benefit, write cost, and deployment plan.

## Related topics

[Query plans](/technical-foundations/databases-and-storage/query-plans/) · [Partitioning](/technical-foundations/databases-and-storage/partitioning/) · [Search indexes](/technical-foundations/databases-and-storage/search-indexes/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

