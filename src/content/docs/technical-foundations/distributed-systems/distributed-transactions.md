---
title: "Distributed transactions"
description: "A field guide to Distributed transactions."
sidebar:
  order: 12
---

## Definition

A distributed transaction coordinates changes across multiple resource managers. Two-phase commit separates preparation from a final decision so participants can agree to commit or abort under the protocol. Prepared participants may retain locks and require recovery when the coordinator fails.

Atomic commitment and consensus solve related but distinct problems. A transaction protocol also needs isolation, durable recovery records, participant behavior, and supported resources. Arbitrary HTTP calls or physical actions are rarely participants in a database transaction. When global atomicity is unavailable or too costly, workflows may use local transactions, sagas, and reconciliation with explicitly weaker visibility.

## Why it matters

Cross-resource invariants require a real protocol or a business recovery model, not an assumed shared rollback.

## What to know

- [ ] Atomic commitment versus consensus and isolation
- [ ] Two-phase commit: prepare, durable decision, commit/abort, and recovery
- [ ] In-doubt participants, blocking, locks, coordinator failure, and timeouts
- [ ] Supported resource managers, transaction scope, latency, and availability
- [ ] Local transactions, outbox, sagas, and application-visible intermediate states

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Transactions; consensus; partial failure.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube author talk:** [Chris Richardson: Managing data consistency using Sagas (microXchg 2018)](https://www.youtube.com/watch?v=7dy5WPSv2DQ) — Follow a multi-service business transaction, compensation, and orchestration/choreography choices; examples use the author's framework.
- **YouTube lecture:** [Martin Kleppmann: Consensus](https://www.youtube.com/watch?v=rN6ma561tak) — Separate agreement, validity, safety, and progress under failure.
- **University notes, selected section:** [Cambridge: Two-phase commit](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=67) — Read section 7.1 only; trace the durable prepare/decision records and blocking cases.
- **Short implementation guide:** [PostgreSQL: Two-Phase Transactions](https://www.postgresql.org/docs/current/two-phase.html) — Learn prepared transaction scope and the external transaction manager's recovery duty.
- **Short pattern article:** [Chris Richardson: Saga](https://microservices.io/patterns/data/saga.html) — Compare choreography and orchestration with local transactions and compensation.
- **Illustrated guide:** [Microsoft: Saga distributed transactions pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga) — Study compensable, pivot, and retryable transactions and recovery tradeoffs.
- **Illustrated guide:** [Microsoft: Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) — Design resumable, idempotent compensation that can fail or require manual repair.
- **Example-led guide:** [PostgreSQL: Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) — Trace concurrent-update anomalies and isolation boundaries with two local sessions.

For precise details after the introductions:

- **Optional reference:** [Google Research: Spanner — Google's Globally-Distributed Database](https://research.google/pubs/spanner-googles-globally-distributed-database/) — Select replication and transaction sections; distinguish this system's time and transaction assumptions from general databases. <a class="resource-details" href="/start-here/resource-catalog/#ds-spanner" aria-label="Resource details for Google Research: Spanner — Google's Globally-Distributed Database">Resource details</a>

## Practice

- Trace a two-phase commit where the coordinator crashes after participants prepare. List what each participant knows and may safely do.
- Decide whether inventory and payment must be globally atomic or can expose a pending business state.
- Compare a distributed transaction and a saga against the same invariant, including latency, unavailable participants, and recovery.

## Readiness check

Defend a cross-resource consistency strategy and describe the in-doubt state without assuming a timeout means abort.

## Related topics

[Sagas](/technical-foundations/distributed-systems/sagas/) · [Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/) · [Consensus fundamentals](/technical-foundations/distributed-systems/consensus-fundamentals/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

