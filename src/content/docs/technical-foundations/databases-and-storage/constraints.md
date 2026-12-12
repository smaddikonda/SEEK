---
title: "Constraints"
description: "A field guide to Constraints."
sidebar:
  order: 9
---

## Definition

Constraints declare rules a database enforces on stored data. Primary keys, unique constraints, foreign keys, NOT NULL, and checks protect different aspects of identity and integrity. They complement application validation by enforcing rules across all writers and concurrent operations.

An application-side check followed by an insert can race. A database constraint or atomic operation can close that gap, but not every business rule fits a simple row-level constraint. NULL behavior, deferred checking, foreign-key actions, and online validation differ between engines. Adding a constraint to existing data requires understanding violations and the locks or scans needed to validate it.

## Why it matters

Constraints make data integrity durable across code paths, imports, migrations, and concurrency.

## What to know

- [ ] Primary/unique/foreign keys, NOT NULL, and CHECK constraints
- [ ] NULL and uniqueness semantics; immediate versus deferred checks
- [ ] Referential actions, cascade scope, and deletion policy
- [ ] Check-then-act races; atomic conditional writes and error handling
- [ ] Adding and validating constraints on existing data; cross-row limitations

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Relational modeling; SQL.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Relational Model & Algebra](https://www.youtube.com/watch?v=APqWIjtzNGE) — University video · Watch the relation, key, and algebra sections; pause to draw an example schema. Full lecture is optional.
- [CMU Database Group: Modern SQL](https://www.youtube.com/watch?v=MzigBKf84aY) — University video · Watch the sections matching joins, grouping, and windows; use a local SQL shell. Full lecture is optional.

### Read and practice

- **Start here:** [PostgreSQL: Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html) — Short tutorial · Try BEGIN, COMMIT, ROLLBACK, and savepoints.
- **Explore:** [PostgreSQL: Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) — Guide · Compare anomalies and retry behavior using two concurrent sessions.
- **Explore:** [PostgreSQL: Data definition](https://www.postgresql.org/docs/current/ddl.html) — Tutorial · Focus on tables, relationships, and ownership; skip unrelated syntax.
- **Explore:** [dbt: Data tests](https://docs.getdbt.com/docs/build/data-tests) — Tutorial · Add uniqueness, not-null, relationships, and custom invariant tests.
- **Explore:** [Martin Kleppmann: Hermitage](https://github.com/ept/hermitage) — Executable examples · Run isolation anomaly tests in a disposable database.

### Further reading and reference

- **Reference:** [PostgreSQL: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — Study check, not-null, unique, primary-key, and foreign-key behavior, including NULL and referential actions. <a class="resource-details" href="/start-here/resource-catalog/#db-constraints-doc" aria-label="Resource details for PostgreSQL: Constraints">Resource details</a>

## Practice

- Define integrity rules for order lines, including valid quantity, product reference, and per-order uniqueness. Test invalid writes.
- Race two requests creating the same user identity. Compare application pre-checks with a unique constraint and map conflicts to a stable response.
- Add a foreign key to a dataset with orphan rows. Plan detection, cleanup, validation, and deployment with bounded locking.

## Readiness check

Show that an invariant holds under concurrent writers and explain which remaining rules need transactional application logic.

## Related topics

[Relational modeling](/technical-foundations/databases-and-storage/relational-modeling/) · [Transactions](/technical-foundations/databases-and-storage/transactions/) · [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

