---
title: "Sagas"
description: "Sagas make intermediate and recovery behavior explicit when a shared transaction cannot cover the business process."
sidebar:
  order: 13
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Short pattern article:** [Chris Richardson: Saga](https://microservices.io/patterns/data/saga.html) — Compare choreography and orchestration with local transactions and compensation.
- **YouTube author talk:** [Chris Richardson: Managing data consistency using Sagas (microXchg 2018)](https://www.youtube.com/watch?v=7dy5WPSv2DQ) — Follow a multi-service business transaction, compensation, and orchestration/choreography choices; examples use the author's framework.
- **YouTube author talk:** [Chris Richardson: Not Just Events, Developing Asynchronous Microservices](https://www.youtube.com/watch?v=kyNL7yCvQQc) — Focus on the saga and CQRS case studies, separating transaction steps from query projections.
- **Illustrated guide:** [Microsoft: Saga distributed transactions pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga) — Study compensable, pivot, and retryable transactions and recovery tradeoffs.
- **Illustrated guide:** [Microsoft: Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) — Design resumable, idempotent compensation that can fail or require manual repair.
- **Short pattern article:** [Chris Richardson: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Trace local atomic publication intent, relay crashes, ordering, and duplicate delivery.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.
- **Engineering article:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study stable caller intent, concurrent duplicates, atomic result tracking, and late requests.

## Practice

- Design a travel booking saga with reservation expiry and a payment that succeeds after the caller times out.
- Fail a compensation twice and recover after process restart. Define durable states and escalation rather than looping forever.
- Run two competing inventory sagas and explain which reservation or conditional-write rule protects stock.

## Readiness check

Describe every intermediate and terminal workflow state, including a failed compensation and an irreversible effect.

## Related topics

- [Distributed transactions](/technical-foundations/distributed-systems/distributed-transactions/)
- [Idempotency](/technical-foundations/distributed-systems/idempotency/)
- [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
