---
title: "Event sourcing"
description: "A field guide to Event sourcing."
sidebar:
  order: 15
---

## Definition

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

- **Primary:** [Microsoft: Event Sourcing pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing) — Study authoritative events, reconstruction, snapshots, evolution, and tradeoffs; compare with ordinary state storage. <a class="resource-details" href="/start-here/resource-catalog/#ds-event-sourcing" aria-label="Resource details for Microsoft: Event Sourcing pattern">Resource details</a>

## Practice

- Model an account as events and replay its balance. Protect concurrent appends using expected versions.
- Add a new event shape while older history remains. Rebuild a projection and verify equivalent business interpretation.
- Replay all events without resending emails or charging cards. Define separate identities and authorization for deliberate reprocessing.

## Readiness check

Defend event sourcing against a simpler state model and demonstrate safe, version-aware replay.

## Related topics

[CQRS](/technical-foundations/distributed-systems/cqrs/) · [Ordering guarantees](/technical-foundations/distributed-systems/ordering-guarantees/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
