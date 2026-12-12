---
title: "Duplicate processing and external side effects"
description: "A field guide to Duplicate processing and external side effects."
sidebar:
  order: 29
---

## Definition

A Kafka consumer may update a database, invoke an API, or send a notification before recording its progress. A crash in that interval can repeat the record. Committing first reverses the risk and can skip an effect that never completed.

Kafka transactions cannot atomically include an arbitrary external service. Safe integration may use a transactional inbox, idempotent provider operation IDs, atomic sink progress, or reconciliation. A request that times out may still have succeeded remotely. The design must distinguish one delivery attempt from one business intent and remain safe when partitions are reassigned or historical records are replayed.

## Why it matters

The difficult correctness boundary is often outside Kafka, where business side effects become visible.

## What to know

- [ ] Consumer effect versus offset commit; crash and acknowledgement windows
- [ ] Inbox tables, unique event IDs, idempotent sinks, and atomic local progress
- [ ] External API operation identity, unknown outcomes, and provider lookup
- [ ] Rebalance ownership, stale handlers, replay, and deduplication retention
- [ ] Reconciliation, outbox chains, delivery contracts, and audit evidence

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Delivery semantics; idempotency; Kafka offsets.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **YouTube lecture:** [Martin Kleppmann: Replication](https://www.youtube.com/watch?v=mBUCF1WGI_I) — Watch the remote-state examples and compare idempotent versus non-idempotent operations.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.
- **Engineering article:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study stable caller intent, concurrent duplicates, atomic result tracking, and late requests.
- **Short API guide:** [Stripe: Idempotent requests](https://docs.stripe.com/api/idempotent_requests) — Read key reuse, parameter matching, replayed results, and retention in a real payment API.
- **Scoped implementation tutorial:** [Stripe: Webhooks](https://docs.stripe.com/webhooks) — Read duplicate events, event ordering, retries, signature verification, and local testing.
- **Short pattern article:** [Chris Richardson: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Trace local atomic publication intent, relay crashes, ordering, and duplicate delivery.
- **Scoped design guide:** [Confluent: Kafka message delivery guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Separate producer retry guarantees, consumer progress, and transactional effect scope.

## Practice

- Consume an event into a relational database using an inbox and business update in one transaction. Crash before offset commit.
- Integrate a payment API with stable business identity and recover a timeout without issuing a second charge.
- Replay historical events through a new group without repeating irreversible notifications. Separate projection rebuilds from active side effects.

## Readiness check

Demonstrate correct business effects across crashes and redelivery without assuming Kafka controls the external resource.

## Related topics

[Deduplication](/technical-foundations/distributed-systems/deduplication/) · [Transactions and exactly-once boundaries](/technical-foundations/distributed-systems/kafka-exactly-once/) · [Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

