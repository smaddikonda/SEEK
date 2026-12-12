---
title: "Distributed coordination"
description: "A field guide to Distributed coordination."
sidebar:
  order: 8
---

## Definition

Distributed coordination manages shared decisions such as ownership, configuration, membership, and work assignment across processes. Systems such as etcd provide primitives including compare-and-swap transactions, leases, and watches backed by a replicated state machine.

A distributed lock coordinates participants that respect its protocol. It does not automatically protect an external database, filesystem, or API from an expired owner. Watch streams can disconnect or require resynchronization after retained history is compacted. Coordination should have a narrow, explicit responsibility: adding it to every operation can create latency, availability, and contention dependencies.

## Why it matters

Coordination is powerful when its authority and failure behavior align with the resource being protected.

## What to know

- [ ] Compare-and-swap, revisions, leases, locks, elections, and watches
- [ ] Fencing, ownership identity, lost sessions, and stale clients
- [ ] Watch gaps, compaction, snapshots, and resubscription
- [ ] Coarse versus fine-grained coordination; contention and control/data-plane separation
- [ ] Coordination outages, failure domains, operational dependencies, and simpler alternatives

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Consensus; leader election.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lecture:** [Martin Kleppmann: Consensus](https://www.youtube.com/watch?v=rN6ma561tak) — Separate agreement, validity, safety, and progress under failure.
- **YouTube research talk:** [USENIX: In Search of an Understandable Consensus Algorithm](https://www.youtube.com/watch?v=no5Im1daS-o) — Watch elections and replicated logs; the talk is historical, while protocol safety remains relevant.
- **Author engineering article:** [Martin Kleppmann: How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) — Follow paused-client and fencing-token examples; distinguish efficiency locks from correctness locks.
- **Engineering article:** [AWS Builders' Library: Leader election in distributed systems](https://aws.amazon.com/builders-library/leader-election-in-distributed-systems/) — Study lease assumptions, stale leaders, testing, and the cost of adding a leader.
- **Hands-on guide:** [etcd: Interacting with etcd](https://etcd.io/docs/v3.6/dev-guide/interacting_v3/) — Run local transactions, revisions, watches, leases, and compaction examples.
- **Scoped guide:** [etcd: API guarantees](https://etcd.io/docs/v3.6/learning/api_guarantees/) — Read ordering, consistency, durability, and watch guarantees separately.
- **Scoped reference:** [etcd: Concurrency API](https://etcd.io/docs/v3.6/dev-guide/api_concurrency_reference_v3/) — Read lock/election ownership keys and leases; downstream fencing still needs enforcement.
- **Design tutorial:** [Redis: Distributed Locks](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/) — Compare single-node and multi-node locking assumptions with the fencing critique.

## Practice

- Implement a worker claim with compare-and-swap and a lease. Define what happens after the worker pauses beyond expiry.
- Consume configuration through a watch, disconnect, and recover from a compacted revision using a new snapshot.
- Remove a global lock from a design using partitioned ownership or conditional writes where possible. Explain remaining conflicts.

## Readiness check

Define the exact state a coordination service protects and show recovery from ownership loss and missed updates.

## Related topics

[Leader election](/technical-foundations/distributed-systems/leader-election/) · [Idempotency](/technical-foundations/distributed-systems/idempotency/) · [Split-brain behavior](/technical-foundations/distributed-systems/split-brain-behavior/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

