---
title: "Deduplication"
description: "Deduplication only preserves correctness when identity, atomicity, and the replay horizon match the business action."
sidebar:
  order: 11
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Engineering article:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study stable caller intent, concurrent duplicates, atomic result tracking, and late requests.
- **YouTube lecture:** [Martin Kleppmann: Replication](https://www.youtube.com/watch?v=mBUCF1WGI_I) — Watch the remote-state examples and compare idempotent versus non-idempotent operations.
- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.
- **Scoped tutorial:** [PostgreSQL: Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — Read unique, primary-key, and exclusion constraints as durable duplicate guards.
- **Scoped SQL reference:** [PostgreSQL: INSERT](https://www.postgresql.org/docs/current/sql-insert.html) — Work through ON CONFLICT examples and define the unique business-operation key.
- **Short API guide:** [Stripe: Idempotent requests](https://docs.stripe.com/api/idempotent_requests) — Read key reuse, parameter matching, replayed results, and retention in a real payment API.
- **Short pattern article:** [Chris Richardson: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Trace local atomic publication intent, relay crashes, ordering, and duplicate delivery.

## Practice

- Implement a consumer inbox whose unique event ID and database mutation commit together. Race two deliveries.
- Demonstrate the lost-work window when a seen marker commits before the effect, and the duplicate window when it commits afterward.
- Replay events older than deduplication retention. Define whether processing is rejected, recomputed, or protected by longer-lived business identities.

## Readiness check

Prove that concurrent delivery cannot apply the protected effect twice within the documented retention scope.

## Related topics

- [Idempotency](/technical-foundations/distributed-systems/idempotency/)
- [Delivery semantics](/technical-foundations/distributed-systems/delivery-semantics/)
- [Duplicate processing and external side effects](/technical-foundations/distributed-systems/kafka-external-effects/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
