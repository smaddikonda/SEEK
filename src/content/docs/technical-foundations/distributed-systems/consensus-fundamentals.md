---
title: "Consensus fundamentals"
description: "Consensus underpins metadata, coordination, and replicated state whose conflicting decisions would violate invariants."
sidebar:
  order: 6
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Interactive tutorial:** [The Secret Lives of Data: Raft](https://thesecretlivesofdata.com/raft/) — Step through leader election, log replication, and a network partition.
- **YouTube lecture:** [Martin Kleppmann: Consensus](https://www.youtube.com/watch?v=rN6ma561tak) — Separate agreement, validity, safety, and progress under failure.
- **YouTube research talk:** [USENIX: In Search of an Understandable Consensus Algorithm](https://www.youtube.com/watch?v=no5Im1daS-o) — Watch elections and replicated logs; the talk is historical, while protocol safety remains relevant.
- **Implementation tutorial:** [Jon Gjengset: Students' Guide to Raft](https://thesquareplanet.com/blog/students-guide-to-raft/) — Read recurring election, replication, and persistence mistakes after the animation.
- **University notes, selected sections:** [Cambridge: Consensus and Raft](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=57) — Read section 6; draw terms, votes, committed entries, and crash recovery.
- **Interactive tutorial:** [Raft: Interactive visualization and learning materials](https://raft.github.io/) — Use RaftScope to inspect elections and logs; follow the paper only for protocol details.
- **Scoped guide:** [etcd: API guarantees](https://etcd.io/docs/v3.6/learning/api_guarantees/) — Read ordering, consistency, durability, and watch guarantees separately.
- **Engineering article:** [AWS Builders' Library: Leader election in distributed systems](https://aws.amazon.com/builders-library/leader-election-in-distributed-systems/) — Study lease assumptions, stale leaders, testing, and the cost of adding a leader.

For precise details after the introductions:

- **Optional reference:** [Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf) — Read terms, election, replication, safety, and membership changes; implementing the full protocol is optional. <a class="resource-details" href="/start-here/resource-catalog/#ds-raft" aria-label="Resource details for Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm">Resource details</a>

## Practice

- Trace a five-node Raft cluster through leader failure with some uncommitted entries. Identify which entries may be replaced.
- Separate safety and progress claims during majority loss and subsequent recovery.
- Model a membership change and explain why independently switching to two disjoint majorities is unsafe.

## Readiness check

Explain how a consensus log preserves committed history through a leader change and when it must stop progressing.

## Related topics

- [Leader election](/technical-foundations/distributed-systems/leader-election/)
- [Quorums](/technical-foundations/distributed-systems/quorums/)
- [Distributed coordination](/technical-foundations/distributed-systems/distributed-coordination/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
