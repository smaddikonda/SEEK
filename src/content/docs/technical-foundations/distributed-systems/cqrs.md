---
title: "CQRS"
description: "Read optimization creates correctness and user-experience obligations when derived state is delayed or unavailable."
sidebar:
  order: 16
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Short author article:** [Martin Fowler: CQRS](https://martinfowler.com/bliki/CQRS.html) — Compare separate read/write models with simpler CRUD and examine the complexity warning.
- **YouTube author talk:** [Chris Richardson: Not Just Events, Developing Asynchronous Microservices](https://www.youtube.com/watch?v=kyNL7yCvQQc) — Focus on the saga and CQRS case studies, separating transaction steps from query projections.
- **YouTube author talk:** [Greg Young: CQRS and Event Sourcing](https://www.youtube.com/watch?v=JHGkaShoyNs) — Compare command/query models and event history; watch the CQRS introduction before implementation detail.
- **Illustrated guide:** [Microsoft: CQRS pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs) — Study independent read/write models, synchronization, lag, and access control.
- **Short author article:** [Martin Fowler: What do you mean by Event-Driven?](https://martinfowler.com/articles/201701-event-driven.html) — Separate notification, event-carried state transfer, event sourcing, and CQRS.
- **Author tutorial:** [Martin Fowler: Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) — Read reconstruction, temporal queries, external queries, and replay side effects.
- **Short pattern article:** [Chris Richardson: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Trace local atomic publication intent, relay crashes, ordering, and duplicate delivery.
- **Example-led guide:** [PostgreSQL: Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) — Trace concurrent-update anomalies and isolation boundaries with two local sessions.

## Practice

- Design a command model and a search-oriented read model for orders. Define what a user sees immediately after an update.
- Rebuild the read model while updates continue. Specify snapshot, catch-up, cutover, and rollback.
- Compare a single database with separate query objects against two stores. Identify the requirement that justifies physical separation.

## Readiness check

Explain command acceptance separately from read-model visibility and demonstrate a recoverable projection design.

## Related topics

- [Event sourcing](/technical-foundations/distributed-systems/event-sourcing/)
- [Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/)
- [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
