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

- **Primary:** [PostgreSQL: Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) — Compare actual isolation guarantees and reproduce anomalies with two sessions; other databases can interpret level names differently. <a class="resource-details" href="/start-here/resource-catalog/#db-isolation-doc" aria-label="Resource details for PostgreSQL: Transaction Isolation">Resource details</a>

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
