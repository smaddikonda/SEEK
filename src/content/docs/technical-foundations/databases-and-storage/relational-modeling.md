---
title: "Relational modeling"
description: "A field guide to Relational modeling."
sidebar:
  order: 1
---

## Definition

Relational modeling represents data as relations with attributes, keys, and integrity rules. In a SQL database these are usually expressed as tables, columns, and constraints. A useful model starts with the meaning and identity of entities, their relationships, and the operations that must remain correct.

Normalization reduces redundancy and update anomalies by organizing dependencies. Deliberate denormalization can simplify reads, but creates synchronization and ownership work. Logical modeling and physical choices such as indexes should be reasoned about separately: a well-shaped schema can still have a slow access path.

## Why it matters

Modeling decisions determine which states are representable and how easily a system can evolve.

## What to know

- [ ] Entity identity; candidate, primary, natural, and surrogate keys
- [ ] One-to-one, one-to-many, and many-to-many relationships
- [ ] Functional dependencies; 1NF, 2NF, 3NF, and BCNF
- [ ] Insert/update/delete anomalies; normalization versus denormalization
- [ ] Nullability, ownership, temporal data, and access patterns

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic data structures.


## Learn

- **Primary:** [PostgreSQL: Data Definition](https://www.postgresql.org/docs/current/ddl.html) — Tables, keys, relationships, and integrity in a concrete SQL engine; complement with normalization material. <a class="resource-details" href="/start-here/resource-catalog/#db-relational" aria-label="Resource details for PostgreSQL: Data Definition">Resource details</a>
- **Complementary:** [freeCodeCamp.org: Relational Database Design — Full Course](https://www.youtube.com/watch?v=26ls5lNiijk) — Study entity relationships, functional dependencies, normalization, and design; select the relevant chapters rather than treating the full course as required. <a class="resource-details" href="/start-here/resource-catalog/#db-design-video" aria-label="Resource details for freeCodeCamp.org: Relational Database Design — Full Course">Resource details</a>

## Practice

- Model customers, orders, line items, and products. State each table's grain, keys, and cardinalities.
- Normalize a spreadsheet with repeated customer addresses. Identify which changes need history rather than simple replacement.
- Introduce a denormalized order total. Define who updates it, how concurrent changes behave, and how to detect drift.

## Readiness check

Defend a schema against duplicate identity, orphan records, and a new reporting requirement.

## Related topics

[Constraints](/technical-foundations/databases-and-storage/constraints/) · [SQL](/technical-foundations/databases-and-storage/sql/) · [Fact tables, dimensions, and slowly changing dimensions](/technical-foundations/databases-and-storage/dimensional-modeling/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
