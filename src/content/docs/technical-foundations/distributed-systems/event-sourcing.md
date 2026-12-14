---
title: "Event sourcing"
description: "Event history enables reconstruction and auditability while making evolution and replay long-term responsibilities."
sidebar:
  order: 15
---

## What it is

Event sourcing stores an authoritative sequence of domain events from which application state is derived. Events describe accepted changes in business meaning rather than merely copies of current rows. Projections serve read models, and snapshots can reduce replay work.

An event-sourced system needs a concurrency rule for appending to an aggregate, event-version compatibility, and a strategy for rebuilding projections. Replaying history must not resend external side effects unless explicitly intended. Retaining events also complicates privacy, corrections, and deletion: immutability is a design convention with operational and policy obligations, not permission to keep every datum forever.

## Why it matters

Event history enables reconstruction and auditability while making evolution and replay long-term responsibilities.

## What to know

- [ ] Domain events, aggregate streams, expected versions, and append concurrency
- [ ] State reconstruction, projection checkpoints, and snapshots
- [ ] Event schema evolution, upcasting, corrections, and historical interpretation
- [ ] Replay-safe projections versus external side effects
- [ ] Retention, privacy, deletion, audit needs, and when CRUD is simpler

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Transactions; ordering; schema evolution.

Understand the tradeoffs broadly; go to the stated depth when your application uses this pattern.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Author tutorial:** [Martin Fowler: Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) — Read reconstruction, temporal queries, external queries, and replay side effects.
- **YouTube author talk:** [Martin Fowler: Event Sourcing](https://www.youtube.com/watch?v=ck7t592bvBg) — Follow reconstruction, branching history, and handling external systems; examples illustrate the pattern rather than a current framework.
- **YouTube author talk:** [Greg Young: CQRS and Event Sourcing](https://www.youtube.com/watch?v=JHGkaShoyNs) — Compare command/query models and event history; watch the CQRS introduction before implementation detail.
- **Illustrated guide:** [Microsoft: Event Sourcing pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing) — Study snapshots, schema changes, eventual consistency, and storage tradeoffs.
- **Short author article:** [Martin Fowler: What do you mean by Event-Driven?](https://martinfowler.com/articles/201701-event-driven.html) — Separate notification, event-carried state transfer, event sourcing, and CQRS.
- **Illustrated guide:** [Microsoft: CQRS pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs) — Study independent read/write models, synchronization, lag, and access control.
- **Short pattern article:** [Chris Richardson: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Trace local atomic publication intent, relay crashes, ordering, and duplicate delivery.
- **Example-led guide:** [Confluent: Schema Evolution and Compatibility](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html) — Compare backward/forward/full and transitive compatibility with field changes.

## Practice

- Model an account as events and replay its balance. Protect concurrent appends using expected versions.
- Add a new event shape while older history remains. Rebuild a projection and verify equivalent business interpretation.
- Replay all events without resending emails or charging cards. Define separate identities and authorization for deliberate reprocessing.

## Readiness check

Defend event sourcing against a simpler state model and demonstrate safe, version-aware replay.

## Related topics

- [CQRS](/technical-foundations/distributed-systems/cqrs/)
- [Ordering guarantees](/technical-foundations/distributed-systems/ordering-guarantees/)
- [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
