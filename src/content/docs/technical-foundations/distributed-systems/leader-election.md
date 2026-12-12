---
title: "Leader election"
description: "A field guide to Leader election."
sidebar:
  order: 7
---

## Definition

Leader election selects a participant to coordinate work within a defined scope and epoch. A safe design also prevents a former leader from continuing to mutate protected resources. A process that pauses or loses network access may resume believing its lease remains valid.

Terms, generations, or fencing tokens identify newer ownership. The protected resource must reject obsolete tokens for fencing to work; having a token in memory is insufficient. Lease expiry and failure detection depend on documented timing and coordination behavior. Elections must be paired with rules for state recovery, authority, and downstream effects.

## Why it matters

One active-looking coordinator is not enough to prevent stale owners from corrupting shared state.

## What to know

- [ ] Election scope, epochs/terms, leases, and failure detectors
- [ ] Pauses, delayed messages, expired owners, and fencing tokens
- [ ] Resource-side enforcement, monotonic generations, and authority checks
- [ ] State catch-up, commitment, failover, and graceful handoff
- [ ] Election storms, quorum dependencies, and safety versus availability

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Consensus fundamentals; clocks and ordering.

## Learn

- **Primary:** [etcd: Concurrency API](https://etcd.io/docs/v3.6/dev-guide/api_concurrency_reference_v3/) — Study lock and election operations, leases, and returned ownership keys; resource-side protection still needs an explicit design. <a class="resource-details" href="/start-here/resource-catalog/#ds-etcd-election" aria-label="Resource details for etcd: Concurrency API">Resource details</a>
- **Complementary:** [Martin Kleppmann: How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) — Study paused clients, stale owners, and fencing; distinguish a safety argument from product-specific configuration advice. <a class="resource-details" href="/start-here/resource-catalog/#ds-fencing" aria-label="Resource details for Martin Kleppmann: How to do distributed locking">Resource details</a>

## Practice

- Pause a lease holder, allow a replacement to start, and then resume the old process. Show how the storage resource rejects stale writes.
- Design leader handoff for a scheduled job, including state recovery and side effects already in flight.
- Compare a timeout-based flag in a database with election through a coordination service. List the safety assumptions of each.

## Readiness check

Demonstrate prevention of stale-leader writes rather than relying only on the election winner's belief.

## Related topics

[Split-brain behavior](/technical-foundations/distributed-systems/split-brain-behavior/) · [Distributed coordination](/technical-foundations/distributed-systems/distributed-coordination/) · [Consensus fundamentals](/technical-foundations/distributed-systems/consensus-fundamentals/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
