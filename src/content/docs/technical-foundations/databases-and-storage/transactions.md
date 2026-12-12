---
title: "Transactions"
description: "A field guide to Transactions."
sidebar:
  order: 6
---

## Definition

A transaction groups database operations into a unit with defined commit and rollback behavior. ACID summarizes atomicity, consistency, isolation, and durability, but each property has a specific scope. Consistency includes application invariants and constraints; it does not mean every replica immediately has the same view.

A local transaction can atomically update multiple records supported by one database engine. It does not automatically include a payment provider, an email, or an event broker. Crashes and lost responses can leave a caller uncertain whether a commit succeeded. Transaction boundaries, idempotency, and an outbox or reconciliation process must account for those external effects.

## Why it matters

Correct transaction boundaries protect invariants while avoiding long-held resources and unreliable dual writes.

## What to know

- [ ] ACID scope; BEGIN/COMMIT/ROLLBACK and savepoints
- [ ] Write-ahead logging, crash recovery, and durability settings
- [ ] Business invariants, transaction size, and external side effects
- [ ] Commit uncertainty, idempotency keys, outbox, and reconciliation
- [ ] Connection ownership, transaction duration, rollback paths, and retry boundaries

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** SQL modifications; constraints.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Concurrency Control Theory](https://www.youtube.com/watch?v=4y656idl8ZU) — University video · Select anomalies, schedules, and serializability. Full lecture is optional.
- [CMU Database Group: Database Logging](https://www.youtube.com/watch?v=mbelzgz-97s) — University video · Select write-ahead logging and commit durability. Full lecture is optional.

### Read and practice

- **Start here:** [PostgreSQL: Write-ahead logging introduction](https://www.postgresql.org/docs/current/wal-intro.html) — Short guide · Connect log durability to crash recovery.
- **Explore:** [PostgreSQL: Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) — Guide · Compare anomalies and retry behavior using two concurrent sessions.
- **Explore:** [AWS Prescriptive Guidance: Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) — Pattern tutorial · Trace commit, publish, duplicate delivery, and consumer idempotency.
- **Explore:** [Martin Kleppmann: Hermitage](https://github.com/ept/hermitage) — Executable examples · Run isolation anomaly tests in a disposable database.

### Further reading and reference

- **Reference:** [PostgreSQL: Transactions tutorial](https://www.postgresql.org/docs/current/tutorial-transactions.html) — Study commit, rollback, and savepoints; use concurrency chapters for isolation guarantees. <a class="resource-details" href="/start-here/resource-catalog/#db-transactions-doc" aria-label="Resource details for PostgreSQL: Transactions tutorial">Resource details</a>
- **Reference:** [PostgreSQL: Write-Ahead Logging](https://www.postgresql.org/docs/current/wal.html) — Understand crash-recovery and durability principles; engine settings affect the guarantee. <a class="resource-details" href="/start-here/resource-catalog/#db-wal-doc" aria-label="Resource details for PostgreSQL: Write-Ahead Logging">Resource details</a>

## Practice

- Implement a funds transfer with two account updates and an audit record. Inject a failure between updates and verify rollback.
- Design order creation plus event publication. Explain the failure between database commit and broker acknowledgement.
- Simulate a lost commit response in a test harness. Define how a caller can discover the outcome without creating a duplicate operation.

## Readiness check

Demonstrate an invariant-preserving transaction and explain which effects remain outside its atomic boundary.

## Related topics

[Isolation](/technical-foundations/databases-and-storage/isolation/) · [Constraints](/technical-foundations/databases-and-storage/constraints/) · [Change-data capture (CDC)](/technical-foundations/databases-and-storage/cdc/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

