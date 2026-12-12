---
title: "SQL versus NoSQL"
description: "A field guide to SQL versus NoSQL."
sidebar:
  order: 13
---

## Definition

SQL describes a language; NoSQL is an umbrella for several database families rather than one consistency or transaction model. The practical comparison is between concrete systems and their supported access patterns, guarantees, limits, and operational costs.

Relational systems emphasize relations, joins, and declarative constraints. Key-value, document, wide-column, and graph systems optimize different representations and operations. Both categories can offer replication, transactions, or flexible data, with different scopes. Schema flexibility moves validation and evolution work rather than removing it. Start with invariants and queries, then evaluate measured workload behavior, failure recovery, and team capability.

## Why it matters

Database choice should follow required behavior instead of slogans about scale or schema flexibility.

## What to know

- [ ] Access patterns, data shape, query flexibility, and integrity requirements
- [ ] Transaction and consistency scope in specific products
- [ ] Secondary indexes, joins, hot keys, and item/document limits
- [ ] Scaling, cost, backup/restore, migration, and operational ownership
- [ ] Polyglot persistence, duplicated data, and cross-store synchronization

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Relational modeling; transactions; database model families.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Relational Model & Algebra](https://www.youtube.com/watch?v=APqWIjtzNGE) — University video · Watch the relation, key, and algebra sections; pause to draw an example schema. Full lecture is optional.
- [CMU Database Group: Introduction to Distributed Databases](https://www.youtube.com/watch?v=o7bjRUcDMx0) — University video · Select partitioning, routing, and failure boundaries. Full lecture is optional.

### Read and practice

- **Start here:** [Martin Fowler: Polyglot Persistence](https://martinfowler.com/bliki/PolyglotPersistence.html) — Short original article · Weigh multiple storage models against synchronization cost.
- **Explore:** [MongoDB: Embedded data models](https://www.mongodb.com/docs/manual/data-modeling/concepts/embedding-vs-references/) — Worked guide · Compare embedding and references using update and query patterns.
- **Explore:** [DynamoDB: Data modeling building blocks](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/data-modeling-blocks.html) — Worked examples · Select composite sort keys, sparse indexes, and multitenancy.
- **Explore:** [Apache Cassandra: Data modeling](https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html) — Concept guide · Start from queries and distinguish partition from clustering keys.
- **Explore:** [Neo4j: Graph database concepts](https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/) — Illustrated tutorial · Model nodes, relationships, properties, and traversals.

### Further reading and reference

- **Reference:** [AWS: Choosing an AWS database service](https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html) — Use workload and decision criteria; treat product recommendations as AWS-specific and validate service limits and costs separately. <a class="resource-details" href="/start-here/resource-catalog/#db-selection-doc" aria-label="Resource details for AWS: Choosing an AWS database service">Resource details</a>
- **Reference:** [Microsoft: Understand data store models](https://learn.microsoft.com/en-us/azure/architecture/data-guide/technology-choices/understand-data-store-models) — Compare relational, key-value, document, wide-column, and graph models; conceptual criteria are broader than the Azure product examples. <a class="resource-details" href="/start-here/resource-catalog/#db-models-doc" aria-label="Resource details for Microsoft: Understand data store models">Resource details</a>

## Practice

- Compare a relational store and a key-value store for orders, including a new administrative query and a cross-record invariant.
- Write a decision record with expected traffic, latency, growth, recovery targets, and team constraints; include a simple baseline.
- Evaluate adding a second database for search. Define the source of truth, synchronization lag, reconciliation, and outage behavior.

## Readiness check

Choose a concrete database using access patterns and correctness requirements, and explain what evidence could change the decision.

## Related topics

[Key-value, document, wide-column, and graph models](/technical-foundations/databases-and-storage/database-models/) · [Relational modeling](/technical-foundations/databases-and-storage/relational-modeling/) · [Search indexes](/technical-foundations/databases-and-storage/search-indexes/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

