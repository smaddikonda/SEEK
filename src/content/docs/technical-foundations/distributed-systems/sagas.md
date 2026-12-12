---
title: "Sagas"
description: "A field guide to Sagas."
sidebar:
  order: 13
---

## Definition

A saga implements a long-running workflow as a sequence of local transactions with business-defined recovery actions. Orchestration centralizes workflow decisions; choreography distributes reactions among participants. Neither approach automatically supplies isolation across the workflow.

Compensation is a new business action, not a rewind of history. Refunding a payment does not erase fees, notifications, or everything another participant observed. Steps and compensations can fail, repeat, or arrive late. Durable workflow state, idempotent actions, timeouts, and reconciliation are needed, along with clear states for work that requires human or asynchronous recovery.

## Why it matters

Sagas make intermediate and recovery behavior explicit when a shared transaction cannot cover the business process.

## What to know

- [ ] Orchestration versus choreography; state machines and local transactions
- [ ] Forward recovery, compensation, irreversible actions, and semantic locks
- [ ] Step identity, idempotency, retries, timeouts, and durable progress
- [ ] Concurrent sagas, isolation anomalies, pending states, and reservations
- [ ] Failed compensation, reconciliation, auditability, and manual intervention

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Distributed transactions; idempotency.

## Learn

- **Primary:** [Microsoft: Saga distributed transactions pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga) — Compare orchestration/choreography, compensations, and tradeoffs; adapt product examples to business semantics. <a class="resource-details" href="/start-here/resource-catalog/#ds-saga" aria-label="Resource details for Microsoft: Saga distributed transactions pattern">Resource details</a>

## Practice

- Design a travel booking saga with reservation expiry and a payment that succeeds after the caller times out.
- Fail a compensation twice and recover after process restart. Define durable states and escalation rather than looping forever.
- Run two competing inventory sagas and explain which reservation or conditional-write rule protects stock.

## Readiness check

Describe every intermediate and terminal workflow state, including a failed compensation and an irreversible effect.

## Related topics

[Distributed transactions](/technical-foundations/distributed-systems/distributed-transactions/) · [Idempotency](/technical-foundations/distributed-systems/idempotency/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
