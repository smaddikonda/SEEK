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

- **Primary:** [PostgreSQL: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — Study check, not-null, unique, primary-key, and foreign-key behavior, including NULL and referential actions. <a class="resource-details" href="/start-here/resource-catalog/#db-constraints-doc" aria-label="Resource details for PostgreSQL: Constraints">Resource details</a>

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
