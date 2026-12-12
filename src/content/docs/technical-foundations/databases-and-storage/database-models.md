---
title: "Key-value, document, wide-column, and graph models"
description: "A field guide to Key-value, document, wide-column, and graph models."
sidebar:
  order: 14
---

## Definition

Database models organize data and make particular operations natural. Key-value stores retrieve by key; document stores group structured fields in documents; wide-column stores commonly organize query-oriented rows by partition and clustering keys; graph stores represent entities and relationships for traversal.

The model is not a guarantee of one storage engine, consistency level, or scaling behavior. A document may contain repeated data that is expensive to update, and a graph query can still explore an unbounded neighborhood. Good modeling follows concrete queries, cardinalities, mutation patterns, and integrity boundaries. Denormalization requires a plan to keep copies coherent.

## Why it matters

Understanding model families helps engineers predict access-path limitations before committing to a product.

## What to know

- [ ] Key design, item bounds, conditional operations, and hot keys
- [ ] Document embedding versus references; update and index behavior
- [ ] Wide-column partition/clustering keys and query-first modeling
- [ ] Graph adjacency, traversal depth, relationship properties, and fan-out
- [ ] Integrity boundaries, denormalization, query limits, and schema evolution

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic data modeling.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Relational Model & Algebra](https://www.youtube.com/watch?v=APqWIjtzNGE) — University video · Watch the relation, key, and algebra sections; pause to draw an example schema. Full lecture is optional.
- [CMU Database Group: Introduction to Distributed Databases](https://www.youtube.com/watch?v=o7bjRUcDMx0) — University video · Select partitioning, routing, and failure boundaries. Full lecture is optional.

### Read and practice

- **Start here:** [DynamoDB: Data modeling building blocks](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/data-modeling-blocks.html) — Worked examples · Select composite sort keys, sparse indexes, and multitenancy.
- **Explore:** [DynamoDB: Best practices for partition keys](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html) — Worked guide · Identify uneven access and hot-key risks.
- **Explore:** [MongoDB: Embedded data models](https://www.mongodb.com/docs/manual/data-modeling/concepts/embedding-vs-references/) — Worked guide · Compare embedding and references using update and query patterns.

### Further reading and reference

- **Reference:** [Microsoft: Understand data store models](https://learn.microsoft.com/en-us/azure/architecture/data-guide/technology-choices/understand-data-store-models) — Compare relational, key-value, document, wide-column, and graph models; conceptual criteria are broader than the Azure product examples. <a class="resource-details" href="/start-here/resource-catalog/#db-models-doc" aria-label="Resource details for Microsoft: Understand data store models">Resource details</a>
- **Reference:** [Apache Cassandra: Data Modeling Introduction](https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html) — Study query-first modeling, denormalization, partitions, and clustering; wide-column is different from analytical columnar files. <a class="resource-details" href="/start-here/resource-catalog/#db-wide-column-doc" aria-label="Resource details for Apache Cassandra: Data Modeling Introduction">Resource details</a>
- **Reference:** [Neo4j: Graph Database Concepts](https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/) — Learn nodes, relationships, labels, and properties; product query and transaction details need separate verification. <a class="resource-details" href="/start-here/resource-catalog/#db-graph-doc" aria-label="Resource details for Neo4j: Graph Database Concepts">Resource details</a>

## Practice

- Model a shopping cart in a key-value and a document store. Specify atomic changes, size limits, and conflict handling.
- Design a wide-column table for device events by time. Bound partition size and explain why an unrelated query needs another access path.
- Represent a dependency graph and design a traversal with cycle detection, depth limits, and a bound on explored nodes.

## Readiness check

Match each model family to a workload and identify one query or invariant it handles poorly.

## Related topics

[SQL versus NoSQL](/technical-foundations/databases-and-storage/sql-versus-nosql/) · [Sharding](/technical-foundations/databases-and-storage/sharding/) · [Relational modeling](/technical-foundations/databases-and-storage/relational-modeling/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

