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


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: Kafka Transactions, Delivery and Exactly-Once Semantics](https://www.youtube.com/watch?v=Ki2D2o9aVl8) — Follow atomic Kafka updates, transaction scope, and the relationship to delivery guarantees.
- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **Scoped design guide:** [Confluent: Kafka message delivery guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Separate producer retry guarantees, consumer progress, and transactional effect scope.
- **Scoped guide:** [RabbitMQ: Consumer Acknowledgements and Publisher Confirms](https://www.rabbitmq.com/docs/confirms) — Separate broker acceptance from consumer completion and examine redelivery.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.
- **Engineering article:** [AWS Builders' Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Study stable caller intent, concurrent duplicates, atomic result tracking, and late requests.
- **Illustrated guide:** [Amazon SQS: Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) — Trace processing leases, redelivery, extension, and in-flight limits.
- **Engineering article:** [Confluent: Exactly-Once Semantics Are Possible](https://www.confluent.io/blog/simplified-robust-exactly-one-semantics-in-kafka-2-5/) — Study transactions, idempotent producers, fencing, and read-process-write boundaries; historical release context is labeled.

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

