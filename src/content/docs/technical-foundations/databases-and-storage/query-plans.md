---
title: "Query plans"
description: "A field guide to Query plans."
sidebar:
  order: 5
---

## Definition

A query plan describes the operators an engine uses to produce a result: scans, joins, filters, sorts, aggregates, and data movement. An optimizer estimates costs from statistics and chooses among legal plans. Estimates can be wrong when data is skewed, correlated, stale, or poorly represented by statistics.

EXPLAIN exposes a plan; EXPLAIN ANALYZE in many engines executes it and adds runtime evidence. Actual rows, loop counts, buffer activity, spills, and timing help locate work. Timings are not always additive across nested or parallel operators. An analysis command that executes a mutation must be treated as a real write.

## Why it matters

Plan literacy replaces speculative tuning with evidence about where work and estimation errors occur.

## What to know

- [ ] Estimated versus actual cardinality, cost units, and statistics
- [ ] Sequential/index/bitmap scans; nested-loop, hash, and merge joins
- [ ] Sorts, aggregates, memory limits, spills, and parallelism
- [ ] Sargability, predicate pushdown, join order, and N+1 query patterns
- [ ] EXPLAIN versus execution; buffers, loops, parameter-sensitive plans, and safe measurement

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** SQL; indexes.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Query Planning & Optimization](https://www.youtube.com/watch?v=X8EHO8VLeG0) — University video · Select cardinality estimation, cost models, and plan search. Full lecture is optional.
- [CMU Database Group: Query Execution I](https://www.youtube.com/watch?v=HNtlew7mCc4) — University video · Select iterator pipelines and operator execution. Full lecture is optional.

- [CMU Database Group: Join Algorithms](https://www.youtube.com/watch?v=MFazkaZKs1s) — University video · Select nested-loop, hash, and sort-merge examples. Full lecture is optional.

### Read and practice

- **Start here:** [PostgreSQL: Statistics used by the planner](https://www.postgresql.org/docs/current/planner-stats.html) — Guide · Focus on selectivity, skew, and extended statistics.
- **Explore:** [Use The Index, Luke: The WHERE clause](https://use-the-index-luke.com/sql/where-clause) — Open book chapter · Study equality, ranges, and multicolumn index order.
- **Explore:** [Use The Index, Luke: Join operations](https://use-the-index-luke.com/sql/join) — Open book chapter · Relate SQL joins to index access and execution.
- **Explore:** [Use The Index, Luke: Sorting and grouping](https://use-the-index-luke.com/sql/sorting-grouping) — Open book chapter · Connect index order, ORDER BY, and GROUP BY.

### Further reading and reference

- **Reference:** [PostgreSQL: Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) — Interpret scans, joins, estimates, and actual execution; EXPLAIN ANALYZE executes the statement. <a class="resource-details" href="/start-here/resource-catalog/#db-plans-doc" aria-label="Resource details for PostgreSQL: Using EXPLAIN">Resource details</a>

## Practice

- Explain and measure the same query before and after an index. Compare row estimates, buffers, and elapsed time.
- Construct skewed tenant data and inspect a plan that misestimates a selective filter. Refresh statistics and compare results.
- Find a sort or hash operation that spills in a disposable environment. Compare reducing work, adding an access path, and changing memory settings.

## Readiness check

Identify the dominant work in a plan, form a testable tuning hypothesis, and verify correctness alongside performance.

## Related topics

[Indexes](/technical-foundations/databases-and-storage/indexes/) · [SQL](/technical-foundations/databases-and-storage/sql/) · [Row-oriented versus columnar storage](/technical-foundations/databases-and-storage/row-and-columnar-storage/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

