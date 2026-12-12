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

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Relational Model & Algebra](https://www.youtube.com/watch?v=APqWIjtzNGE) — University video · Watch the relation, key, and algebra sections; pause to draw an example schema. Full lecture is optional.
- [CMU Database Group: Modern SQL](https://www.youtube.com/watch?v=MzigBKf84aY) — University video · Watch the sections matching joins, grouping, and windows; use a local SQL shell. Full lecture is optional.

### Read and practice

- **Start here:** [PostgreSQL: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — Guide · Work through key, check, nullability, and referential-action examples.
- **Explore:** [Kimball Group: Grain](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/) — Short original explanation · Declare what one fact row represents before choosing measures.
- **Explore:** [PostgreSQL: Table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html) — Guide · Focus on JOIN predicates, WHERE, grouping, and output grain.
- **Explore:** [Martin Fowler: Evolutionary Database Design](https://martinfowler.com/articles/evodb.html) — Original article · Read the migration, transition, and automated-test sections.
- **Explore:** [dbt: Model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) — Guide · Distinguish schema contracts from semantic quality guarantees.

### Further reading and reference

- **Reference:** [PostgreSQL: Data Definition](https://www.postgresql.org/docs/current/ddl.html) — Tables, keys, relationships, and integrity in a concrete SQL engine; complement with normalization material. <a class="resource-details" href="/start-here/resource-catalog/#db-relational" aria-label="Resource details for PostgreSQL: Data Definition">Resource details</a>
- **Reference:** [freeCodeCamp.org: Relational Database Design — Full Course](https://www.youtube.com/watch?v=26ls5lNiijk) — Study entity relationships, functional dependencies, normalization, and design; select the relevant chapters rather than treating the full course as required. <a class="resource-details" href="/start-here/resource-catalog/#db-design-video" aria-label="Resource details for freeCodeCamp.org: Relational Database Design — Full Course">Resource details</a>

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

