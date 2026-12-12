---
title: "Consensus fundamentals"
description: "A field guide to Consensus fundamentals."
sidebar:
  order: 6
---

## Definition

Consensus protocols let participants agree on decisions despite specified failures. A replicated log commonly turns agreement on ordered entries into a state-machine history. Safety requires that participants do not decide conflicting values; liveness requires progress under the protocol's timing and failure conditions.

Raft and Paxos are examples for crash-fault models; Byzantine behavior requires different assumptions and mechanisms. In an asynchronous system with a possible crash, deterministic consensus cannot guarantee termination in every execution. Practical protocols use timing conditions for progress while preserving safety. A leader is helpful, but merely choosing one does not establish safe log commitment.

## Why it matters

Consensus underpins metadata, coordination, and replicated state whose conflicting decisions would violate invariants.

## What to know

- [ ] Agreement, validity, safety, liveness, and crash versus Byzantine faults
- [ ] Replicated logs/state machines; proposal, replication, commitment, and application
- [ ] Raft terms, elections, log matching, and leader completeness
- [ ] Majorities, membership changes, persistence, and recovery
- [ ] Asynchrony and FLP limits; timing assumptions for progress

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Quorums; replication; partial failure.

## Learn

- **Primary:** [Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf) — Read terms, election, replication, safety, and membership changes; implementing the full protocol is optional. <a class="resource-details" href="/start-here/resource-catalog/#ds-raft" aria-label="Resource details for Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm">Resource details</a>
- **Complementary:** [USENIX ATC '14: In Search of an Understandable Consensus Algorithm](https://www.youtube.com/watch?v=no5Im1daS-o) — Conference presentation by the original research team; pair the visual explanation with the extended paper. <a class="resource-details" href="/start-here/resource-catalog/#ds-raft-video" aria-label="Resource details for USENIX ATC '14: In Search of an Understandable Consensus Algorithm">Resource details</a>

## Practice

- Trace a five-node Raft cluster through leader failure with some uncommitted entries. Identify which entries may be replaced.
- Separate safety and progress claims during majority loss and subsequent recovery.
- Model a membership change and explain why independently switching to two disjoint majorities is unsafe.

## Readiness check

Explain how a consensus log preserves committed history through a leader change and when it must stop progressing.

## Related topics

[Leader election](/technical-foundations/distributed-systems/leader-election/) · [Quorums](/technical-foundations/distributed-systems/quorums/) · [Distributed coordination](/technical-foundations/distributed-systems/distributed-coordination/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
