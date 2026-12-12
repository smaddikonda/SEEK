---
title: "Transactional outbox"
description: "A field guide to Transactional outbox."
sidebar:
  order: 14
---

## Definition

A transactional outbox writes a business change and an event record in one local database transaction. A separate relay publishes committed outbox records to a broker or downstream system. This removes the unsafe gap between committing data and independently attempting to publish its corresponding event.

The relay can publish successfully and crash before recording completion, so duplicates remain possible. Event identity, consumer idempotency, ordering scope, retention, and relay recovery are still required. CDC can implement the relay, but raw row changes are not necessarily meaningful business events. An outbox covers one local transaction boundary rather than a global transaction.

## Why it matters

Reliable event publication needs a durable bridge between database state and asynchronous delivery.

## What to know

- [ ] Local atomic business change plus outbox insert
- [ ] Polling versus CDC relays; publication status and recovery
- [ ] Duplicate publication, consumer inboxes, and event identity
- [ ] Per-aggregate ordering, transaction boundaries, and multiple relays
- [ ] Cleanup, lag, backlog growth, schema evolution, and observability

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Local transactions; delivery semantics; CDC.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube implementation tutorial:** [Thorben Janssen: Implementing the Outbox Pattern with Debezium](https://www.youtube.com/watch?v=6nU9i022yeY) — Follow a business transaction plus outbox record and CDC publication; basic SQL and Java help.
- **YouTube selected demonstration:** [Quarkus Insights: CDC, Debezium and the outbox pattern](https://www.youtube.com/watch?v=DJTtGaPsSYY) — Use the outbox demonstration to inspect the producer/relay boundary; skip framework setup if already familiar.
- **Short pattern article:** [Chris Richardson: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Trace local atomic publication intent, relay crashes, ordering, and duplicate delivery.
- **Hands-on implementation guide:** [Debezium: Outbox Event Router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html) — Study the outbox record shape, event ID, aggregate key, payload, and routing.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.
- **Example-led guide:** [PostgreSQL: Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) — Trace concurrent-update anomalies and isolation boundaries with two local sessions.
- **Scoped implementation tutorial:** [Stripe: Webhooks](https://docs.stripe.com/webhooks) — Read duplicate events, event ordering, retries, signature verification, and local testing.
- **Scoped design guide:** [Confluent: Kafka message delivery guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Separate producer retry guarantees, consumer progress, and transactional effect scope.

## Practice

- Implement an order update plus outbox insert in one transaction and verify neither survives alone on rollback.
- Crash a relay after broker acknowledgement but before marking an event sent. Make the downstream effect safe on repeat.
- Design outbox cleanup while the relay is delayed. Preserve enough history for recovery and monitor publication lag.

## Readiness check

Demonstrate no missing committed events and safe duplicate delivery without claiming a single end-to-end transaction.

## Related topics

[Deduplication](/technical-foundations/distributed-systems/deduplication/) · [Sagas](/technical-foundations/distributed-systems/sagas/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/) · [CDC](/technical-foundations/databases-and-storage/cdc/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

