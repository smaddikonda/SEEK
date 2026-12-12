---
title: "Data models"
description: "A field guide to Data models."
sidebar:
  order: 5
---

## Definition

A design-level data model identifies authoritative entities, relationships, access patterns, invariants, and lifecycle rules. It should state what a record means, how it is identified, and which component may change it. Physical storage choices follow those requirements rather than replace them.

Derived views, caches, and analytical copies have different authority and freshness. Denormalization adds synchronization and deletion work, while normalized relationships may add joins or coordination. A useful design traces each important query and write through its access path, transaction boundary, partition key, and history requirements. Diagrams alone do not establish those guarantees.

## Why it matters

Clear authority and invariants prevent incompatible stores, unsafe dual writes, and expensive access paths.

## What to know

- [ ] Entities, identity, relationships, grain, and cardinality
- [ ] Business invariants, transactions, ownership, and source of truth
- [ ] Access patterns, keys, indexes, partitioning, and scale bounds
- [ ] Derived copies, denormalization, CDC/outbox, and reconciliation
- [ ] Schema evolution, history, privacy, retention, and deletion

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Relational and nonrelational modeling basics.

## Learn

- **Primary:** [Microsoft: Domain analysis for microservices](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) — Study domains, bounded contexts, and responsibility boundaries; these modeling ideas can also inform a modular monolith. <a class="resource-details" href="/start-here/resource-catalog/#hro-domain" aria-label="Resource details for Microsoft: Domain analysis for microservices">Resource details</a>
- **Complementary:** [AWS: Choosing an AWS database service](https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html) — Use access patterns and correctness requirements to compare models; treat product limits and pricing as implementation-specific. <a class="resource-details" href="/start-here/resource-catalog/#db-selection-doc" aria-label="Resource details for AWS: Choosing an AWS database service">Resource details</a>

## Practice

- Model orders, inventory reservations, and payments. State which invariants are local and which cross service boundaries.
- Trace the top five reads and writes through proposed keys and indexes, including one administrative query.
- Add search and analytics copies and specify ownership, freshness, deletion propagation, and rebuild behavior.

## Readiness check

Show that the model supports critical access patterns and protects invariants under concurrent changes and failures.

## Related topics

[Partitioning](/designing-and-operating-systems/high-level-system-design/partitioning/) · [Architecture decomposition](/designing-and-operating-systems/high-level-system-design/architecture-decomposition/) · [Migration planning](/designing-and-operating-systems/high-level-system-design/migration-planning/) · [Relational modeling](/technical-foundations/databases-and-storage/relational-modeling/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._
