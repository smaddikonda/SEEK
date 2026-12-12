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

- **Primary:** [Leslie Lamport: Time, Clocks, and the Ordering of Events in a Distributed System](https://www.microsoft.com/en-us/research/publication/time-clocks-ordering-events-distributed-system/) — Read happens-before and logical-clock construction; distinguish causal implication from timestamp comparison. <a class="resource-details" href="/start-here/resource-catalog/#ds-lamport" aria-label="Resource details for Leslie Lamport: Time, Clocks, and the Ordering of Events in a Distributed System">Resource details</a>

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
