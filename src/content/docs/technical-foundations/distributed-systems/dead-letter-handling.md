---
title: "Dead-letter handling, poison records, and safe replay"
description: "A field guide to Dead-letter handling, poison records, and safe replay."
sidebar:
  order: 35
---

## Definition

A poison record repeatedly fails processing because of its data, schema, permissions, or a handler defect. A dead-letter destination preserves failed work and context after a defined policy, allowing the main flow to continue where that is semantically safe. It is not a successful terminal outcome for the business operation.

Retries should distinguish transient dependencies from deterministic failures. Moving a record aside can break per-entity order or leave missing state, so some workloads must block a key or partition instead. Safe replay requires repair ownership, stable identity, authorization, deduplication, and explicit progress tracking.

## Why it matters

Failure isolation is useful only when operators can explain and recover the skipped business work.

## What to know

- [ ] Transient versus permanent failures; bounded retries and classification
- [ ] Dead-letter envelopes, original identity/position, error context, and privacy
- [ ] Ordering gaps, blocked keys/partitions, retry topics, and quarantine
- [ ] Repair ownership, replay tooling, dry runs, rate limits, and audit logs
- [ ] Deduplication horizon, repeated failures, alerts, backlog age, and retention

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Delivery semantics; ordering; idempotency.

## Learn

- **Primary:** [Confluent: Kafka Connect Error Handling and Dead Letter Queues](https://www.confluent.io/blog/kafka-connect-deep-dive-error-handling-dead-letter-queues/) — A Kafka Connect example of error classification, tolerance, and dead letters; these settings are not a generic consumer API. <a class="resource-details" href="/start-here/resource-catalog/#ds-connect-errors" aria-label="Resource details for Confluent: Kafka Connect Error Handling and Dead Letter Queues">Resource details</a>
- **Complementary:** [RabbitMQ: Dead Letter Exchanges](https://www.rabbitmq.com/docs/dlx) — Study routing, rejection/expiry, cycles, and safety limits; apply the guarantees of the actual queue type. <a class="resource-details" href="/start-here/resource-catalog/#ds-rabbit-dlx" aria-label="Resource details for RabbitMQ: Dead Letter Exchanges">Resource details</a>

## Practice

- Classify a schema failure, expired credential, and temporary database outage. Choose retry, pause, or quarantine behavior.
- Dead-letter one account event and explain whether later events may proceed safely.
- Build a controlled replay after a handler fix with dry-run selection, bounded rate, preserved identity, and verification.

## Readiness check

Recover poison records without silent loss, uncontrolled duplication, or unexamined ordering gaps.

## Related topics

[Deduplication](/technical-foundations/distributed-systems/deduplication/) · [Per-partition versus global ordering](/technical-foundations/distributed-systems/kafka-partition-ordering/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
