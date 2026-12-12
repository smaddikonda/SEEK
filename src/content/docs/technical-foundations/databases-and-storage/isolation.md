---
title: "Isolation"
description: "A field guide to Isolation."
sidebar:
  order: 7
---

## Definition

Isolation defines which effects concurrent transactions may observe and which interleavings are allowed. Names such as Read Committed, Repeatable Read, and Serializable describe guarantees whose details vary between engines. Serializable aims to make committed execution equivalent to some serial order; applications may still need to retry aborted transactions.

Anomalies include dirty reads, nonrepeatable reads, phantoms, lost updates, and write skew. Snapshot-based reads provide a stable view under specified rules, but a snapshot alone does not guarantee serializability. The right policy follows from the invariant: different rows can still participate in one rule. Stronger guarantees have coordination and contention costs.

## Why it matters

Concurrency bugs can pass sequential tests while violating inventory, quota, or financial rules in production.

## What to know

- [ ] Isolation levels and engine-specific guarantees
- [ ] Dirty/nonrepeatable reads, phantoms, lost updates, and write skew
- [ ] Snapshot isolation versus serializability; read and write dependencies
- [ ] Predicate protection, optimistic checks, and explicit locking
- [ ] Serialization failures, bounded whole-transaction retries, and invariant testing

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Transactions; concurrent execution.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [CMU Database Group: Concurrency Control Theory](https://www.youtube.com/watch?v=4y656idl8ZU) — University video · Select anomalies, schedules, and serializability. Full lecture is optional.
- [CMU Database Group: Multi-Version Concurrency Control](https://www.youtube.com/watch?v=niLwbfE3V9Q) — University video · Select version visibility, snapshots, and garbage collection. Full lecture is optional.

- [CMU Database Group: Two-Phase Locking](https://www.youtube.com/watch?v=bXpkEt5P_Js) — University video · Select lock modes, deadlocks, and transaction scheduling. Full lecture is optional.

### Read and practice

- **Start here:** [Martin Kleppmann: Hermitage](https://github.com/ept/hermitage) — Executable examples · Run isolation anomaly tests in a disposable database.
- **Explore:** [PostgreSQL: Explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html) — Guide · Focus on row locks, deadlocks, and SELECT FOR UPDATE.
- **Explore:** [PostgreSQL: Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html) — Short tutorial · Try BEGIN, COMMIT, ROLLBACK, and savepoints.
- **Explore:** [PostgreSQL: Multiversion concurrency control](https://www.postgresql.org/docs/current/mvcc-intro.html) — Short guide · Start with snapshot visibility before studying implementation details.

### Further reading and reference

- **Reference:** [PostgreSQL: Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) — Compare actual isolation guarantees and reproduce anomalies with two sessions; other databases can interpret level names differently. <a class="resource-details" href="/start-here/resource-catalog/#db-isolation-doc" aria-label="Resource details for PostgreSQL: Transaction Isolation">Resource details</a>

## Practice

- Run two concurrent stock-decrement transactions. Reproduce an oversell, then fix it with a conditional update or suitable isolation.
- Model an on-call roster rule spanning two rows. Demonstrate write skew under a snapshot-based policy.
- Run a serializable workload that aborts under contention. Retry the entire transaction with bounded attempts and verify external effects are not duplicated.

## Readiness check

Choose an isolation policy from an explicit invariant and demonstrate the anomaly it prevents using two sessions.

## Related topics

[Transactions](/technical-foundations/databases-and-storage/transactions/) · [Locking and MVCC](/technical-foundations/databases-and-storage/locking-and-mvcc/) · [Constraints](/technical-foundations/databases-and-storage/constraints/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

