---
title: "Split-brain behavior"
description: "A field guide to Split-brain behavior."
sidebar:
  order: 20
---

## Definition

Split brain occurs when multiple participants act as authoritative owners for a scope that should have one. Network partitions, stale leases, pauses, or unsafe manual failover can create conflicting writers. Observing one healthy leader from each side does not mean ownership is safe globally.

A design must prevent conflicting effects or define how to merge them. Majority-based authority can stop progress without a quorum, while resource-enforced fencing rejects obsolete owners. Systems that intentionally accept concurrent writers need explicit conflict handling and should not be described as providing a single-writer guarantee. Recovery includes examining divergent state before resuming normal operation.

## Why it matters

Incorrect ownership can cause corruption that survives after connectivity is restored.

## What to know

- [ ] Competing authority, partitions, process pauses, and unsafe promotion
- [ ] Quorum authority, lease assumptions, epochs, and resource-side fencing
- [ ] Failover/failback, old-owner isolation, and manual overrides
- [ ] Conflicting writes, divergence, merge policies, and data loss
- [ ] Detection, containment, recovery evidence, and safety versus availability

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Leader election; quorums; replication.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube research talk:** [USENIX: In Search of an Understandable Consensus Algorithm](https://www.youtube.com/watch?v=no5Im1daS-o) — Watch elections and replicated logs; the talk is historical, while protocol safety remains relevant.
- **YouTube lecture:** [Martin Kleppmann: Quorums](https://www.youtube.com/watch?v=uNxl3BFcKSA) — Work through quorum intersection and stale-read examples.
- **Engineering article:** [AWS Builders' Library: Leader election in distributed systems](https://aws.amazon.com/builders-library/leader-election-in-distributed-systems/) — Study lease assumptions, stale leaders, testing, and the cost of adding a leader.
- **Author engineering article:** [Martin Kleppmann: How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) — Follow paused-client and fencing-token examples; distinguish efficiency locks from correctness locks.
- **Design tutorial:** [Redis: Distributed Locks](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/) — Compare single-node and multi-node locking assumptions with the fencing critique.
- **Interactive tutorial:** [The Secret Lives of Data: Raft](https://thesecretlivesofdata.com/raft/) — Step through leader election, log replication, and a network partition.
- **Scoped guide:** [etcd: API guarantees](https://etcd.io/docs/v3.6/learning/api_guarantees/) — Read ordering, consistency, durability, and watch guarantees separately.
- **University notes, selected sections:** [Cambridge: Replication and quorums](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=48) — Read section 5 and work through the remote-state and quorum examples.

For precise details after the introductions:

- **Optional reference:** [Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf) — Read terms, election, replication, safety, and membership changes; implementing the full protocol is optional. <a class="resource-details" href="/start-here/resource-catalog/#ds-raft" aria-label="Resource details for Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm">Resource details</a>

## Practice

- Partition a three-node model and state which side can accept authoritative writes and why.
- Resume an old leader after replacement. Verify that the downstream resource rejects its stale token.
- Write a failback runbook that compares divergent writes and fences obsolete owners before restoring traffic.

## Readiness check

Show how conflicting writers are prevented at the effect boundary and explain recovery if that protection failed.

## Related topics

[Leader election](/technical-foundations/distributed-systems/leader-election/) · [Distributed coordination](/technical-foundations/distributed-systems/distributed-coordination/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

