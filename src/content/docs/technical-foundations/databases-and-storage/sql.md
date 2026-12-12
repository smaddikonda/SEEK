---
title: "SQL"
description: "A field guide to SQL."
sidebar:
  order: 2
---

## Definition

SQL is a declarative language for defining, querying, and modifying data in relational systems. A query describes the required result; the engine chooses a physical execution plan. Correctness depends on set and bag behavior, three-valued logic with NULL, grouping, and an explicit definition of which rows belong in the result.

Query syntax is not an execution schedule. Logical processing rules help explain alias visibility, filtering before or after aggregation, and why ordering needs an explicit ORDER BY. Dialects differ in date functions, upsert syntax, types, and pagination. Use parameter binding for values rather than constructing SQL from untrusted strings.

## Why it matters

SQL fluency turns business questions into correct, inspectable data operations and avoids common boundary-case bugs.

## What to know

- [ ] SELECT, WHERE, ORDER BY, DISTINCT, LIMIT/OFFSET, and keyset pagination
- [ ] NULL and three-valued logic; CASE, COALESCE, and aggregate behavior
- [ ] GROUP BY, HAVING, subqueries, EXISTS/NOT EXISTS, CTEs, and set operations
- [ ] INSERT, UPDATE, DELETE, upserts, DDL, and parameterized values
- [ ] Duplicates, empty inputs, ties, date boundaries, dialect differences, and SQL injection

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Relational modeling.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Modern SQL](https://www.youtube.com/watch?v=MzigBKf84aY) — University video · Watch the sections matching joins, grouping, and windows; use a local SQL shell. Full lecture is optional.
- [CMU Database Group: Relational Model & Algebra](https://www.youtube.com/watch?v=APqWIjtzNGE) — University video · Watch the relation, key, and algebra sections; pause to draw an example schema. Full lecture is optional.

### Read and practice

- **Start here:** [SQLBolt: Interactive SQL lessons](https://sqlbolt.com/) — Interactive tutorial · Use the query, NULL, join, and aggregate exercises relevant to this checklist.
- **Explore:** [SQLZoo: SELECT within SELECT](https://sqlzoo.net/wiki/SELECT_within_SELECT_Tutorial) — Interactive tutorial · Practice subqueries and compare them with joins.
- **Explore:** [PostgreSQL: Comparison functions and operators](https://www.postgresql.org/docs/current/functions-comparison.html) — Focused guide · Test NULL, IS DISTINCT FROM, and three-valued comparisons.
- **Explore:** [PostgreSQL: WITH queries](https://www.postgresql.org/docs/current/queries-with.html) — Tutorial · Practice CTEs and understand materialization choices.
- **Explore:** [Use The Index, Luke: Partial results](https://use-the-index-luke.com/sql/partial-results) — Open book chapter · Compare OFFSET and keyset pagination.
- **Explore:** [PostgreSQL: Table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html) — Guide · Focus on JOIN predicates, WHERE, grouping, and output grain.

### Further reading and reference

- **Reference:** [PostgreSQL: The SQL Language tutorial](https://www.postgresql.org/docs/current/tutorial-sql.html) — Work through querying and modifying tables; syntax and types are PostgreSQL-specific. <a class="resource-details" href="/start-here/resource-catalog/#db-sql-doc" aria-label="Resource details for PostgreSQL: The SQL Language tutorial">Resource details</a>
- **Reference:** [freeCodeCamp.org: SQL Tutorial — Full Database Course for Beginners](https://www.youtube.com/watch?v=HXV3zeQKqGY) — A structured SQL refresher; follow query and join chapters and account for dialect/version differences in an older course. <a class="resource-details" href="/start-here/resource-catalog/#db-sql-video" aria-label="Resource details for freeCodeCamp.org: SQL Tutorial — Full Database Course for Beginners">Resource details</a>

## Practice

- Query an orders dataset for monthly revenue and repeat customers. Define cancelled orders, refunds, empty months, and time zones.
- Write equivalent anti-joins with NOT EXISTS and an outer join. Show how NULL changes a NOT IN expression.
- Implement keyset pagination with a deterministic tie-breaker. Compare it with offset pagination while rows are inserted.

### LeetCode SQL practice

These are query exercises, not substitutes for transaction, schema-design, or operational practice. Use a supported SQL dialect, then explain result grain, NULL behavior, duplicates, ties, and boundary cases. Problem statements are publicly readable; submission requires an account and some supporting features may require Premium.

**Easy (3)**

- <a href="https://leetcode.com/problems/recyclable-and-low-fat-products/" target="_blank" rel="noopener noreferrer">1757. Recyclable and Low Fat Products</a> — Filtering and Boolean predicates.
- <a href="https://leetcode.com/problems/duplicate-emails/" target="_blank" rel="noopener noreferrer">182. Duplicate Emails</a> — Grouping and HAVING.
- <a href="https://leetcode.com/problems/customers-who-never-order/" target="_blank" rel="noopener noreferrer">183. Customers Who Never Order</a> — Anti-joins and existence tests.

**Medium (2)**

- <a href="https://leetcode.com/problems/second-highest-salary/" target="_blank" rel="noopener noreferrer">176. Second Highest Salary</a> — Distinct values, missing results, and NULL.
- <a href="https://leetcode.com/problems/monthly-transactions-i/" target="_blank" rel="noopener noreferrer">1193. Monthly Transactions I</a> — Date grouping and conditional aggregation.

**Hard (1)**

- <a href="https://leetcode.com/problems/trips-and-users/" target="_blank" rel="noopener noreferrer">262. Trips and Users</a> — Multi-table filtering and conditional rates.

## Readiness check

Produce a correct query for an unfamiliar schema, explain edge cases, and keep untrusted input out of SQL syntax.

## Related topics

[Joins and window functions](/technical-foundations/databases-and-storage/joins-and-window-functions/) · [Query plans](/technical-foundations/databases-and-storage/query-plans/) · [Constraints](/technical-foundations/databases-and-storage/constraints/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

