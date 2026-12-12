---
title: "Replication"
description: "A field guide to Replication."
sidebar:
  order: 4
---

## Definition

Replication maintains copies of state across nodes. A leader-based system routes updates through a leader; leaderless and multi-leader systems require other rules for coordinating or merging updates. Synchronous and asynchronous acknowledgements change latency, availability, and the data-loss window.

Replicas do not automatically agree about order, freshness, or ownership. Failover must distinguish accepted, replicated, committed, and applied work. State-machine replication also requires deterministic application of agreed operations, including careful treatment of time and randomness. This page focuses on distributed guarantees; the database track covers operational replica and restore decisions.

## Why it matters

Copies improve some failure outcomes only when acknowledgement, conflict, and failover rules are explicit.

## What to know

- [ ] Leader/follower, multi-leader, and leaderless replication
- [ ] Accepted versus committed versus applied state; lag and read routing
- [ ] Synchronous/asynchronous acknowledgements and failure assumptions
- [ ] Conflict detection/resolution, anti-entropy, and read repair
- [ ] Deterministic state machines, membership changes, fencing, and recovery

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Consistency models; database replication basics.

## Learn

- **Primary:** [etcd: API Guarantees](https://etcd.io/docs/v3.6/learning/api_guarantees/) — A concrete example of ordering, durability, and consistency scope in a replicated service; guarantees are etcd-specific. <a class="resource-details" href="/start-here/resource-catalog/#ds-replication" aria-label="Resource details for etcd: API Guarantees">Resource details</a>

## Practice

- Draw a write acknowledged before a follower receives it, then fail the leader. State which recovery policies may lose it.
- Compare a deterministic replicated counter with one that reads wall time during application. Explain the divergence risk.
- Design conflicting offline edits in a multi-writer system. Define detection, merge policy, and user-visible outcomes.

## Readiness check

Explain the guarantees of a replicated write through failure, promotion, and subsequent reads.

## Related topics

[Quorums](/technical-foundations/distributed-systems/quorums/) · [Split-brain behavior](/technical-foundations/distributed-systems/split-brain-behavior/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/) · [Database replication](/technical-foundations/databases-and-storage/replication/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
