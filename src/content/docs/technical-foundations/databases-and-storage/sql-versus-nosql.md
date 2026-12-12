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

- **Primary:** [AWS: Choosing an AWS database service](https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html) — Use workload and decision criteria; treat product recommendations as AWS-specific and validate service limits and costs separately. <a class="resource-details" href="/start-here/resource-catalog/#db-selection-doc" aria-label="Resource details for AWS: Choosing an AWS database service">Resource details</a>
- **Complementary:** [Microsoft: Understand data store models](https://learn.microsoft.com/en-us/azure/architecture/data-guide/technology-choices/understand-data-store-models) — Compare relational, key-value, document, wide-column, and graph models; conceptual criteria are broader than the Azure product examples. <a class="resource-details" href="/start-here/resource-catalog/#db-models-doc" aria-label="Resource details for Microsoft: Understand data store models">Resource details</a>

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
