---
title: "Replication"
description: "A field guide to Replication."
sidebar:
  order: 10
---

## Definition

Replication maintains additional copies of data by transferring changes between nodes. It supports availability, read scaling, and disaster recovery, but each purpose has different requirements. Synchronous acknowledgement can reduce some data-loss windows at the cost of latency or availability; asynchronous replication permits lag.

A read replica can return older data than the writer. Failover must address which replica can become authoritative, whether committed writes were copied, and how a previous leader is prevented from continuing to write. Replication also copies mistakes: a deleted table can disappear from every replica. Independent, recoverable backups remain necessary.

## Why it matters

Replica consistency and failover assumptions directly affect user-visible correctness and recovery objectives.

## What to know

- [ ] Physical versus logical replication; leader/follower and multi-writer models
- [ ] Synchronous/asynchronous acknowledgement, lag, and durability scope
- [ ] Read-after-write routing, stale reads, and replica selection
- [ ] Promotion, fencing, split brain, failback, and resynchronization
- [ ] Replication slots/log retention, monitoring, and backups versus replicas

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Transactions; network failure basics.


## Learn

- **Primary:** [PostgreSQL: High Availability, Load Balancing, and Replication](https://www.postgresql.org/docs/current/high-availability.html) — Compare synchronous/asynchronous models, standby behavior, and failover; deployment details are PostgreSQL-specific. <a class="resource-details" href="/start-here/resource-catalog/#db-replication-doc" aria-label="Resource details for PostgreSQL: High Availability, Load Balancing, and Replication">Resource details</a>

## Practice

- Design read routing for a user who edits a profile and immediately reloads it while replicas lag.
- Walk through primary loss with asynchronous replicas. State the potential data loss and how the old primary is fenced.
- Pause a test replica and monitor lag plus retained logs. Define alerts and a safe recovery procedure.

## Readiness check

Defend a replication and failover design against stale reads, leader loss, and accidental deletion.

## Related topics

[Backups](/technical-foundations/databases-and-storage/backups/) · [Change-data capture (CDC)](/technical-foundations/databases-and-storage/cdc/) · [Sharding](/technical-foundations/databases-and-storage/sharding/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._
