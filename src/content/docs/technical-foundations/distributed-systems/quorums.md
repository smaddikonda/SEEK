---
title: "Quorums"
description: "A field guide to Quorums."
sidebar:
  order: 5
---

## Definition

A quorum is a set of participants whose responses satisfy a protocol's decision rule. Intersecting quorums can ensure that relevant read, write, or election decisions share participants. Majority quorums are one common construction, not the only possible one.

For N fixed replicas, R plus W greater than N gives read/write-set intersection under the assumed membership. It does not alone establish linearizability: version selection, concurrent writes, failed operations, durable acknowledgement, and membership rules still matter. Sloppy quorums and dynamic placement can invalidate simple overlap reasoning. Quorum intersection is an ingredient in a protocol, not its complete correctness proof.

## Why it matters

Quorum arithmetic is useful only alongside the protocol and failure assumptions that make the responses meaningful.

## What to know

- [ ] Read/write/election quorums; intersection and fault tolerance
- [ ] N, R, W; fixed membership assumptions and concurrent writes
- [ ] Version selection, durable responses, partially completed writes, and repair
- [ ] Sloppy quorums, hinted handoff, dynamic membership, and topology
- [ ] Latency/availability tradeoffs; majority loss versus data loss

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Replication; consistency models.

## Learn

- **Primary:** [Amazon: Dynamo — A Highly Available Key-value Store](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) — Select replication, versioning, quorums, and failure handling; historical Dynamo is distinct from present-day DynamoDB. <a class="resource-details" href="/start-here/resource-catalog/#ds-dynamo" aria-label="Resource details for Amazon: Dynamo — A Highly Available Key-value Store">Resource details</a>
- **Complementary:** [Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf) — Read terms, election, replication, safety, and membership changes; implementing the full protocol is optional. <a class="resource-details" href="/start-here/resource-catalog/#ds-raft" aria-label="Resource details for Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm">Resource details</a>

## Practice

- Enumerate read and write sets for five replicas and test their intersections under one or two failures.
- Construct a history showing why intersecting response sets alone do not define the value a read must return.
- Compare a quorum unavailable during a partition with an available but potentially conflicting write path. State the reconciliation policy.

## Readiness check

Defend quorum choices with membership, durability, concurrency, and read-selection assumptions included.

## Related topics

[Consensus fundamentals](/technical-foundations/distributed-systems/consensus-fundamentals/) · [Replication](/technical-foundations/distributed-systems/replication/) · [Consistency models](/technical-foundations/distributed-systems/consistency-models/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
