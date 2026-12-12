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

- **Primary:** [Microservices.io: Transactional Outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Original pattern description covering atomic publication intent, relays, ordering, and duplicate handling. <a class="resource-details" href="/start-here/resource-catalog/#ds-outbox" aria-label="Resource details for Microservices.io: Transactional Outbox">Resource details</a>
- **Complementary:** [Debezium: Outbox Event Router](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html) — Study an outbox relay implementation, event IDs, routing, and schema choices; connector configuration is version-specific. <a class="resource-details" href="/start-here/resource-catalog/#ds-debezium-outbox" aria-label="Resource details for Debezium: Outbox Event Router">Resource details</a>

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
