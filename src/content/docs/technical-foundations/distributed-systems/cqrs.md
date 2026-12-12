---
title: "CQRS"
description: "A field guide to CQRS."
sidebar:
  order: 16
---

## Definition

Command-query responsibility segregation separates the model used to accept changes from the model used to answer reads. Separation can be logical within one application and database or physical across independently updated stores. CQRS does not require event sourcing, asynchronous messaging, or microservices.

A derived read model can optimize queries but may lag accepted commands. The application must explain pending state, read-after-write behavior, rebuilds, and authorization in both paths. Separate stores also introduce duplicate delivery, deletion propagation, and reconciliation work. The pattern is useful when read and write needs differ enough to justify that complexity.

## Why it matters

Read optimization creates correctness and user-experience obligations when derived state is delayed or unavailable.

## What to know

- [ ] Commands versus queries; separate models versus separate infrastructure
- [ ] Validation and invariants on the write side; denormalized projections
- [ ] Projection lag, read-your-writes, pending states, and consistency tokens
- [ ] Rebuild, backfill, deduplication, access control, and deletion propagation
- [ ] CQRS without event sourcing; simpler alternatives and complexity cost

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Data modeling; delivery semantics.

Understand the tradeoffs broadly; go to the stated depth when your application uses this pattern.

## Learn

- **Primary:** [Microsoft: CQRS pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs) — Study separate read/write models, synchronization, and complexity; CQRS does not require physically separate stores. <a class="resource-details" href="/start-here/resource-catalog/#ds-cqrs" aria-label="Resource details for Microsoft: CQRS pattern">Resource details</a>

## Practice

- Design a command model and a search-oriented read model for orders. Define what a user sees immediately after an update.
- Rebuild the read model while updates continue. Specify snapshot, catch-up, cutover, and rollback.
- Compare a single database with separate query objects against two stores. Identify the requirement that justifies physical separation.

## Readiness check

Explain command acceptance separately from read-model visibility and demonstrate a recoverable projection design.

## Related topics

[Event sourcing](/technical-foundations/distributed-systems/event-sourcing/) · [Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
