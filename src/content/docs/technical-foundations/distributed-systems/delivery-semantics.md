---
title: "Delivery semantics"
description: "A field guide to Delivery semantics."
sidebar:
  order: 9
---

## Definition

Delivery semantics describe when a system may lose, repeat, or apply a message relative to a specified boundary. At-most-once behavior can lose work; at-least-once behavior permits repeats. Exactly-once claims require an explicit definition of which state changes and acknowledgements participate.

Receiving a record, running handler code, committing a database transaction, and sending an email are different effects. An acknowledgement lost after processing can cause redelivery. End-to-end correctness usually combines delivery rules with idempotency, deduplication, and recovery. A broker's transaction support does not automatically include arbitrary external side effects.

## Why it matters

Without a boundary, delivery labels can conceal either silent loss or duplicated business actions.

## What to know

- [ ] At-most-once, at-least-once, and scoped exactly-once effects
- [ ] Send/store/deliver/process/commit/ack boundaries
- [ ] Crash windows, lost acknowledgements, redelivery, and durable progress
- [ ] Idempotent handlers, deduplication state, transactions, and replay
- [ ] Poison records, expiry, dead letters, and external side effects

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Partial failure; transactions.

## Learn

- **Primary:** [Confluent: Kafka Message Delivery Guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Study producer and consumer guarantees and Kafka transaction boundaries; external effects require separate protection. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-delivery" aria-label="Resource details for Confluent: Kafka Message Delivery Guarantees">Resource details</a>
- **Complementary:** [RabbitMQ: Consumer Acknowledgements and Publisher Confirms](https://www.rabbitmq.com/docs/confirms) — Separate publisher acceptance from consumer completion; includes redelivery, acknowledgement modes, and durability considerations. <a class="resource-details" href="/start-here/resource-catalog/#ds-rabbit-confirms" aria-label="Resource details for RabbitMQ: Consumer Acknowledgements and Publisher Confirms">Resource details</a>

## Practice

- Enumerate crash windows around receive, database commit, and acknowledgement for a work queue.
- Choose delivery semantics for telemetry samples, invoice creation, and notification dispatch. State which loss or duplication is acceptable.
- Draw an exactly-once claim's boundary and list every side effect outside it.

## Readiness check

Explain a redelivery without treating it as an anomaly and design observable, safe processing for the required effect.

## Related topics

[Idempotency](/technical-foundations/distributed-systems/idempotency/) · [Deduplication](/technical-foundations/distributed-systems/deduplication/) · [Transactions and exactly-once boundaries](/technical-foundations/distributed-systems/kafka-exactly-once/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
