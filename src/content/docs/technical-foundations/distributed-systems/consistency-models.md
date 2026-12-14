---
title: "Consistency models"
description: "Designs need specific observable guarantees rather than vague labels such as strong or eventually consistent."
sidebar:
  order: 3
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Illustrated model guide:** [Jepsen: Consistency Models](https://jepsen.io/consistency) — Compare the hierarchy and follow only the models required by your invariant.
- **YouTube lecture:** [Martin Kleppmann: Linearizability](https://www.youtube.com/watch?v=noUNH3jDLC0) — Trace operation histories and the real-time constraint.
- **YouTube lecture:** [Martin Kleppmann: Quorums](https://www.youtube.com/watch?v=uNxl3BFcKSA) — Work through quorum intersection and stale-read examples.
- **Short model guide:** [Jepsen: Linearizability](https://jepsen.io/consistency/models/linearizable) — Check real-time ordering and examples of allowed and disallowed histories.
- **Short model guide:** [Jepsen: Serializability](https://jepsen.io/consistency/models/serializable) — Compare transaction histories with a serial execution, without assuming real-time order.
- **Short model guide:** [Jepsen: Strict Serializability](https://jepsen.io/consistency/models/strict-serializable) — Combine transaction serial order with the real-time constraint.
- **Short model guide:** [Jepsen: Causal Consistency](https://jepsen.io/consistency/models/causal) — Trace causally related operations and concurrent updates.
- **Optional short paper:** [Martin Kleppmann: A Critique of the CAP Theorem](https://www.cl.cam.ac.uk/research/dtg/www/files/publications/public/mk428/cap-critique.pdf) — Read the definitions and practical failure examples after learning operation-level consistency.

For precise details after the introductions:

- **Optional reference:** [ByteByteGo: CAP Theorem Simplified](https://www.youtube.com/watch?v=BHqjEjzAicA) — A visual introduction; pair with precise model definitions rather than treating CAP as a general choose-two product label. <a class="resource-details" href="/start-here/resource-catalog/#ds-cap-video" aria-label="Resource details for ByteByteGo: CAP Theorem Simplified">Resource details</a>

## Practice

- Write histories that distinguish a stale read, a serializable execution, and a linearizability violation.
- Choose guarantees for profile edits, inventory reservation, and a like counter. Explain partition-time behavior for each.
- Review an API advertised as strongly consistent. Identify the exact operation scope, transaction behavior, and exceptions.

## Readiness check

Defend the minimum consistency needed for an invariant and explain what clients may observe under failure.

## Related topics

- [Quorums](/technical-foundations/distributed-systems/quorums/)
- [Replication](/technical-foundations/distributed-systems/replication/)
- [Consensus fundamentals](/technical-foundations/distributed-systems/consensus-fundamentals/)
- [Transaction isolation](/technical-foundations/databases-and-storage/isolation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
