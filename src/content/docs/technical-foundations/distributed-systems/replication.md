---
title: "Replication"
description: "Copies improve some failure outcomes only when acknowledgement, conflict, and failover rules are explicit."
sidebar:
  order: 4
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube lecture:** [Martin Kleppmann: Replication](https://www.youtube.com/watch?v=mBUCF1WGI_I) — Watch the remote-state examples and compare idempotent versus non-idempotent operations.
- **YouTube lecture:** [Martin Kleppmann: Quorums](https://www.youtube.com/watch?v=uNxl3BFcKSA) — Work through quorum intersection and stale-read examples.
- **University notes, selected sections:** [Cambridge: Replication and quorums](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=48) — Read section 5 and work through the remote-state and quorum examples.
- **Author engineering article:** [Werner Vogels: Eventually Consistent](https://www.allthingsdistributed.com/2008/12/eventually_consistent.html) — Compare client-centric consistency guarantees, inconsistency windows, and availability tradeoffs through the original production perspective.
- **Scoped design guide:** [Confluent: Kafka replication](https://docs.confluent.io/kafka/design/replication.html) — Read leaders, followers, ISR, high watermarks, and failure cases.
- **Short model guide:** [Jepsen: Linearizability](https://jepsen.io/consistency/models/linearizable) — Check real-time ordering and examples of allowed and disallowed histories.
- **Short model guide:** [Jepsen: Causal Consistency](https://jepsen.io/consistency/models/causal) — Trace causally related operations and concurrent updates.
- **Scoped guide:** [etcd: API guarantees](https://etcd.io/docs/v3.6/learning/api_guarantees/) — Read ordering, consistency, durability, and watch guarantees separately.

## Practice

- Draw a write acknowledged before a follower receives it, then fail the leader. State which recovery policies may lose it.
- Compare a deterministic replicated counter with one that reads wall time during application. Explain the divergence risk.
- Design conflicting offline edits in a multi-writer system. Define detection, merge policy, and user-visible outcomes.

## Readiness check

Explain the guarantees of a replicated write through failure, promotion, and subsequent reads.

## Related topics

- [Quorums](/technical-foundations/distributed-systems/quorums/)
- [Split-brain behavior](/technical-foundations/distributed-systems/split-brain-behavior/)
- [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)
- [Database replication](/technical-foundations/databases-and-storage/replication/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
