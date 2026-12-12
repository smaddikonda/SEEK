---
title: "Joins and window functions"
description: "A field guide to Joins and window functions."
sidebar:
  order: 3
---

## Definition

Joins combine rows according to a relationship or predicate. Inner joins keep matches; outer joins preserve unmatched rows from one or both inputs. Many-to-many matches can multiply rows, so correctness depends on the intended output grain and the cardinality of each input.

Window functions calculate values across related rows without collapsing those rows into grouped aggregates. PARTITION BY defines groups, ORDER BY defines order, and a frame defines which rows contribute to frame-sensitive calculations. Ranking, running totals, and comparisons with adjacent rows have different tie and boundary behavior. A deterministic order and an explicit frame often make that behavior clearer.

## Why it matters

Many reporting mistakes come from duplicated joins, lost unmatched rows, or windows with unintended frames.

## What to know

- [ ] Inner/left/right/full/cross/self joins; semi-joins and anti-joins
- [ ] Join cardinality, output grain, fan-out, and aggregate double counting
- [ ] Predicate placement in ON versus WHERE for outer joins
- [ ] ROW_NUMBER, RANK, DENSE_RANK, LAG/LEAD, and partitioning
- [ ] ROWS versus RANGE frames; running totals, ties, and gaps-and-islands

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** SQL aggregation, NULL, and ordering.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Modern SQL](https://www.youtube.com/watch?v=MzigBKf84aY) — University video · Watch the sections matching joins, grouping, and windows; use a local SQL shell. Full lecture is optional.
- [CMU Database Group: Join Algorithms](https://www.youtube.com/watch?v=MFazkaZKs1s) — University video · Select nested-loop, hash, and sort-merge examples. Full lecture is optional.

### Read and practice

- **Start here:** [SQLBolt: Interactive SQL lessons](https://sqlbolt.com/) — Interactive tutorial · Use the query, NULL, join, and aggregate exercises relevant to this checklist.
- **Explore:** [PostgreSQL: Joins between tables](https://www.postgresql.org/docs/current/tutorial-join.html) — Short tutorial · Work through inner and outer joins before optimizer internals.
- **Explore:** [Use The Index, Luke: Join operations](https://use-the-index-luke.com/sql/join) — Open book chapter · Relate SQL joins to index access and execution.
- **Explore:** [Use The Index, Luke: Sorting and grouping](https://use-the-index-luke.com/sql/sorting-grouping) — Open book chapter · Connect index order, ORDER BY, and GROUP BY.

### Further reading and reference

- **Reference:** [PostgreSQL: Table Expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html) — Study joins, filtering, grouping, and derived tables; reason about cardinality and outer-join semantics. <a class="resource-details" href="/start-here/resource-catalog/#db-joins-doc" aria-label="Resource details for PostgreSQL: Table Expressions">Resource details</a>
- **Reference:** [PostgreSQL: Window Functions tutorial](https://www.postgresql.org/docs/current/tutorial-window.html) — Study partitioning, ordering, and frames; follow links to window-function syntax and functions. <a class="resource-details" href="/start-here/resource-catalog/#db-windows-doc" aria-label="Resource details for PostgreSQL: Window Functions tutorial">Resource details</a>

## Practice

- Join customers, orders, and payments to calculate outstanding balances. Demonstrate and fix double counting when both child tables have multiple rows.
- Return the top three distinct salaries per department, including ties. Compare ranking functions and explain which rows survive.
- Compute a seven-day running metric with missing dates and duplicate timestamps. State whether the frame means rows or calendar time.

### LeetCode SQL practice

These are query exercises, not substitutes for transaction, schema-design, or operational practice. Use a supported SQL dialect, then explain result grain, NULL behavior, duplicates, ties, and boundary cases. Problem statements are publicly readable; submission requires an account and some supporting features may require Premium.

**Easy (2)**

- <a href="https://leetcode.com/problems/combine-two-tables/" target="_blank" rel="noopener noreferrer">175. Combine Two Tables</a> — Outer joins and unmatched rows.
- <a href="https://leetcode.com/problems/rising-temperature/" target="_blank" rel="noopener noreferrer">197. Rising Temperature</a> — Date comparisons and self-joins.

**Medium (3)**

- <a href="https://leetcode.com/problems/rank-scores/" target="_blank" rel="noopener noreferrer">178. Rank Scores</a> — Dense ranking and ties.
- <a href="https://leetcode.com/problems/consecutive-numbers/" target="_blank" rel="noopener noreferrer">180. Consecutive Numbers</a> — Adjacent-row comparisons.
- <a href="https://leetcode.com/problems/department-highest-salary/" target="_blank" rel="noopener noreferrer">184. Department Highest Salary</a> — Group maxima and tied results.

**Hard (2)**

- <a href="https://leetcode.com/problems/department-top-three-salaries/" target="_blank" rel="noopener noreferrer">185. Department Top Three Salaries</a> — Top distinct values per group.
- <a href="https://leetcode.com/problems/human-traffic-of-stadium/" target="_blank" rel="noopener noreferrer">601. Human Traffic of Stadium</a> — Consecutive groups and gaps-and-islands.

## Readiness check

Explain the output grain and expected row count of a multi-table query, then defend its tie, NULL, and window-frame behavior.

## Related topics

[SQL](/technical-foundations/databases-and-storage/sql/) · [Relational modeling](/technical-foundations/databases-and-storage/relational-modeling/) · [Fact tables, dimensions, and slowly changing dimensions](/technical-foundations/databases-and-storage/dimensional-modeling/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

