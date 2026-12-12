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

- **Primary:** [Martin Kleppmann: How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) — Study paused clients, stale owners, and fencing; distinguish a safety argument from product-specific configuration advice. <a class="resource-details" href="/start-here/resource-catalog/#ds-fencing" aria-label="Resource details for Martin Kleppmann: How to do distributed locking">Resource details</a>
- **Complementary:** [Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf) — Read terms, election, replication, safety, and membership changes; implementing the full protocol is optional. <a class="resource-details" href="/start-here/resource-catalog/#ds-raft" aria-label="Resource details for Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm">Resource details</a>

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
