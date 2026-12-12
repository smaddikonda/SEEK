---
title: "Deduplication"
description: "A field guide to Deduplication."
sidebar:
  order: 11
---

## Definition

Deduplication recognizes previously observed identities and suppresses repeated processing within a defined scope. It may operate on transport record IDs, business operation IDs, or content fingerprints, which are not interchangeable. Two similar payloads can represent distinct legitimate actions.

The remembered identity and the protected effect must survive relevant failures together. Marking a record seen before the effect can lose work; marking it afterward can permit duplicates. Retention bounds how far back suppression works. Probabilistic structures can help filter candidates, but a false positive can discard legitimate work if treated as authoritative.

## Why it matters

Deduplication only preserves correctness when identity, atomicity, and the replay horizon match the business action.

## What to know

- [ ] Transport IDs versus business intent versus content equality
- [ ] Unique constraints, inbox tables, conditional writes, and atomic effects
- [ ] Concurrent duplicates, crash windows, and progress tracking
- [ ] Retention/TTL, replay horizons, storage growth, and identity reuse
- [ ] Probabilistic filters, false positives, and correctness-preserving verification

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Idempotency; delivery semantics.

## Learn

- **Primary:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study caller intent, stable identity, atomic outcome tracking, and duplicate requests; adapt retention to the actual replay horizon. <a class="resource-details" href="/start-here/resource-catalog/#ds-idempotent" aria-label="Resource details for AWS Builders' Library: Making retries safe with idempotent APIs">Resource details</a>
- **Complementary:** [Microservices.io: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Original pattern description covering atomic publication intent, relays, ordering, and duplicate handling. <a class="resource-details" href="/start-here/resource-catalog/#ds-outbox" aria-label="Resource details for Microservices.io: Transactional Outbox">Resource details</a>

## Practice

- Implement a consumer inbox whose unique event ID and database mutation commit together. Race two deliveries.
- Demonstrate the lost-work window when a seen marker commits before the effect, and the duplicate window when it commits afterward.
- Replay events older than deduplication retention. Define whether processing is rejected, recomputed, or protected by longer-lived business identities.

## Readiness check

Prove that concurrent delivery cannot apply the protected effect twice within the documented retention scope.

## Related topics

[Idempotency](/technical-foundations/distributed-systems/idempotency/) · [Delivery semantics](/technical-foundations/distributed-systems/delivery-semantics/) · [Duplicate processing and external side effects](/technical-foundations/distributed-systems/kafka-external-effects/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
