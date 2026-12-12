---
title: "Locking and MVCC"
description: "A field guide to Locking and MVCC."
sidebar:
  order: 8
---

## Definition

Locks coordinate conflicting access to resources such as rows, tables, or key ranges. Multiversion concurrency control retains multiple versions so readers can observe an appropriate snapshot while writes proceed. Engines combine locking and MVCC rather than choosing one universally.

A snapshot reader may avoid waiting on a writer, but writes can still block other writes, DDL can contend, and long-running transactions can retain old versions. Deadlocks arise when transactions wait in a cycle; databases commonly abort one participant. Vacuum, garbage collection, and transaction age affect storage and performance. Exact lock modes and visibility behavior depend on the engine.

## Why it matters

Contention and retained versions explain many latency spikes, blocked migrations, and growing tables.

## What to know

- [ ] Row/table/range locks; shared/exclusive modes and lock compatibility
- [ ] Version visibility, snapshots, undo/version retention, and vacuum
- [ ] Deadlock detection, lock ordering, timeouts, and transaction retries
- [ ] SELECT FOR UPDATE, optimistic version columns, and skip-locked work queues
- [ ] Long transactions, idle-in-transaction sessions, lock graphs, and DDL contention

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Transactions; isolation.


## Learn

- **Primary:** [PostgreSQL: Concurrency Control](https://www.postgresql.org/docs/current/mvcc.html) — Read the multiversion introduction and visibility/concurrency model; follow vacuum documentation for version cleanup. <a class="resource-details" href="/start-here/resource-catalog/#db-mvcc-doc" aria-label="Resource details for PostgreSQL: Concurrency Control">Resource details</a>
- **Complementary:** [PostgreSQL: Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html) — Study lock modes, conflicts, deadlocks, and advisory locks using local experiments. <a class="resource-details" href="/start-here/resource-catalog/#db-locks-doc" aria-label="Resource details for PostgreSQL: Explicit Locking">Resource details</a>

## Practice

- Use two sessions to block an update. Inspect the blocker, wait duration, transaction age, and lock relationship.
- Create a deadlock with reversed update order in a disposable database. Fix ordering and implement a bounded retry.
- Hold an old snapshot while repeatedly updating rows. Observe retained versions or cleanup behavior and explain the operational cost.

## Readiness check

Diagnose a blocked transaction and distinguish lock contention from a slow query or retained MVCC history.

## Related topics

[Isolation](/technical-foundations/databases-and-storage/isolation/) · [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/) · [Query plans](/technical-foundations/databases-and-storage/query-plans/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
