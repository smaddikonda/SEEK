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

- **Primary:** [Confluent: Kafka Message Delivery Guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Study producer and consumer guarantees and Kafka transaction boundaries; external effects require separate protection. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-delivery" aria-label="Resource details for Confluent: Kafka Message Delivery Guarantees">Resource details</a>
- **Complementary:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study caller intent, stable identity, atomic outcome tracking, and duplicate requests; adapt retention to the actual replay horizon. <a class="resource-details" href="/start-here/resource-catalog/#ds-idempotent" aria-label="Resource details for AWS Builders' Library: Making retries safe with idempotent APIs">Resource details</a>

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
