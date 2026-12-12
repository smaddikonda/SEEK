---
title: "Clocks and ordering"
description: "A field guide to Clocks and ordering."
sidebar:
  order: 2
---

## Definition

Physical clocks estimate wall time and can drift or move after synchronization. They cannot by themselves prove the causal order of arbitrary events across machines. Monotonic clocks measure local elapsed time within their documented scope and are preferable for local duration measurements.

Logical clocks represent ordering information. Lamport timestamps respect causal precedence, but comparing them does not prove causality. Vector clocks can distinguish concurrent histories under a defined participant model, at a metadata cost. A total ordering policy may use logical values and tie-breakers without representing physical time or business order.

## Why it matters

Timestamp assumptions affect conflict resolution, leases, event histories, and incident timelines.

## What to know

- [ ] Wall-clock skew, drift, synchronization, leap behavior, and monotonic elapsed time
- [ ] Happens-before, concurrency, partial orders, and total-order extensions
- [ ] Lamport clocks; vector clocks and version vectors
- [ ] Event time versus observation time; deterministic tie-breaking
- [ ] Clock assumptions in leases, last-write-wins, TTLs, and latency measurement

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Concurrent execution; network delay.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lecture:** [Martin Kleppmann: Logical time](https://www.youtube.com/watch?v=x-D8iFU1d-o) — Compute Lamport timestamps and vector clocks on a small event diagram.
- **YouTube lecture:** [Martin Kleppmann: System models](https://www.youtube.com/watch?v=y8f7ZG_UnGI) — Compare network, node, and synchrony assumptions before designing recovery.
- **University notes, selected sections:** [Cambridge: Clocks and logical time](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=25) — Read sections 3–4 on physical clocks, monotonic time, causality, and logical timestamps; skip other chapters.
- **Engineering article:** [Aphyr: The trouble with timestamps](https://aphyr.com/posts/299-the-trouble-with-timestamps) — Use clock anomalies to test last-write-wins and timestamp-based assumptions.
- **Author engineering article:** [Martin Kleppmann: How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) — Follow paused-client and fencing-token examples; distinguish efficiency locks from correctness locks.
- **Short model guide:** [Jepsen: Causal Consistency](https://jepsen.io/consistency/models/causal) — Trace causally related operations and concurrent updates.
- **Illustrated guide:** [Apache Flink: Timely Stream Processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/) — Read event time, processing time, and watermark progress before window examples.
- **Short model guide:** [Jepsen: Linearizability](https://jepsen.io/consistency/models/linearizable) — Check real-time ordering and examples of allowed and disallowed histories.

For precise details after the introductions:

- **Optional reference:** [Leslie Lamport: Time, Clocks, and the Ordering of Events in a Distributed System](https://www.microsoft.com/en-us/research/publication/time-clocks-ordering-events-distributed-system/) — Read happens-before and logical-clock construction; distinguish causal implication from timestamp comparison. <a class="resource-details" href="/start-here/resource-catalog/#ds-lamport" aria-label="Resource details for Leslie Lamport: Time, Clocks, and the Ordering of Events in a Distributed System">Resource details</a>

## Practice

- Draw events on three processes with messages between them. Assign Lamport timestamps and identify concurrent pairs.
- Simulate clock skew in a last-write-wins merge. Show a newer business update losing to a larger timestamp.
- Choose clocks for request duration, audit display, and lease safety. State what each measurement can establish.

## Readiness check

Distinguish causal order, timestamp order, and business order using a concrete concurrent history.

## Related topics

[Ordering guarantees](/technical-foundations/distributed-systems/ordering-guarantees/) · [Consistency models](/technical-foundations/distributed-systems/consistency-models/) · [Leader election](/technical-foundations/distributed-systems/leader-election/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

