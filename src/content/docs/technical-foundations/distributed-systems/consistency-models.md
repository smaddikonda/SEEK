---
title: "Consistency models"
description: "A field guide to Consistency models."
sidebar:
  order: 3
---

## Definition

A consistency model defines which histories of reads and writes a system permits. Linearizability makes each operation appear to take effect atomically between invocation and response. Serializability concerns equivalence to a serial transaction order; it does not alone require real-time ordering. Session guarantees and eventual consistency describe different, usually weaker, promises.

A guarantee has a scope: key, partition, transaction, replica, or API. During a network partition, CAP constrains combining linearizable behavior with availability as formally defined; it is not a general instruction to choose any two product features. Outside partitions, latency and coordination tradeoffs still matter.

## Why it matters

Designs need specific observable guarantees rather than vague labels such as strong or eventually consistent.

## What to know

- [ ] Linearizability, serializability, strict serializability, and their scopes
- [ ] Read-your-writes, monotonic reads, causal consistency, and eventual convergence
- [ ] Stale reads, lost updates, conflict resolution, and read/write histories
- [ ] CAP under partitions; availability definitions; latency tradeoffs including PACELC
- [ ] Client/session routing, invariant requirements, and testing allowed histories

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Transactions; clocks and ordering.

## Learn

- **Primary:** [Jepsen: Consistency Models](https://jepsen.io/consistency) — Compare model definitions and allowed histories; use the linked model pages for precise guarantees. <a class="resource-details" href="/start-here/resource-catalog/#ds-consistency" aria-label="Resource details for Jepsen: Consistency Models">Resource details</a>
- **Complementary:** [ByteByteGo: CAP Theorem Simplified](https://www.youtube.com/watch?v=BHqjEjzAicA) — A visual introduction; pair with precise model definitions rather than treating CAP as a general choose-two product label. <a class="resource-details" href="/start-here/resource-catalog/#ds-cap-video" aria-label="Resource details for ByteByteGo: CAP Theorem Simplified">Resource details</a>

## Practice

- Write histories that distinguish a stale read, a serializable execution, and a linearizability violation.
- Choose guarantees for profile edits, inventory reservation, and a like counter. Explain partition-time behavior for each.
- Review an API advertised as strongly consistent. Identify the exact operation scope, transaction behavior, and exceptions.

## Readiness check

Defend the minimum consistency needed for an invariant and explain what clients may observe under failure.

## Related topics

[Quorums](/technical-foundations/distributed-systems/quorums/) · [Replication](/technical-foundations/distributed-systems/replication/) · [Consensus fundamentals](/technical-foundations/distributed-systems/consensus-fundamentals/) · [Transaction isolation](/technical-foundations/databases-and-storage/isolation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
