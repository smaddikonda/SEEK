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

- **Primary:** [PostgreSQL: Two-Phase Transactions](https://www.postgresql.org/docs/current/two-phase.html) — A concrete prepared-transaction mechanism for external transaction managers; not a recommendation to use prepared transactions for every workflow. <a class="resource-details" href="/start-here/resource-catalog/#ds-postgres-2pc" aria-label="Resource details for PostgreSQL: Two-Phase Transactions">Resource details</a>
- **Complementary:** [Google Research: Spanner — Google's Globally-Distributed Database](https://research.google/pubs/spanner-googles-globally-distributed-database/) — Select replication and transaction sections; distinguish this system's time and transaction assumptions from general databases. <a class="resource-details" href="/start-here/resource-catalog/#ds-spanner" aria-label="Resource details for Google Research: Spanner — Google's Globally-Distributed Database">Resource details</a>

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
