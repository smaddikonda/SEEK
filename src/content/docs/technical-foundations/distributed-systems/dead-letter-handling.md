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


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: How Kafka Works](https://www.youtube.com/watch?v=jY02MB-sz8I) — Watch the architecture overview; deployment details in this older lesson may differ from current KRaft clusters.
- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **Hands-on engineering article:** [Confluent: Kafka Connect Error Handling and Dead Letter Queues](https://www.confluent.io/blog/kafka-connect-deep-dive-error-handling-dead-letter-queues/) — Follow bad records, classification, error context, and repair; settings are Kafka Connect-specific.
- **Hands-on guide:** [RabbitMQ: Dead Letter Exchanges](https://www.rabbitmq.com/docs/dlx) — Study rejection/expiry routes, dead-letter cycles, and queue-type safety limits.
- **Scoped guide:** [Amazon SQS: Dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) — Set maxReceiveCount, retention, and alerts; examine ordering implications.
- **Hands-on guide:** [Amazon SQS: Configuring a dead-letter queue redrive](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html) — Plan bounded replay velocity, destination permissions, and monitoring after repair.
- **Scoped guide:** [RabbitMQ: Consumer Acknowledgements and Publisher Confirms](https://www.rabbitmq.com/docs/confirms) — Separate broker acceptance from consumer completion and examine redelivery.
- **Engineering article:** [AWS Builders' Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Compare arrival/service rates, prioritization, backlog drain, and recovery runway.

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

