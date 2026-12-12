---
title: "Queues and streams"
description: "A field guide to Queues and streams."
sidebar:
  order: 12
---

## Definition

Queues and streams provide asynchronous boundaries for tasks or events. Work queues commonly assign tasks to competing workers; retained logs support independent readers and replay within a retention horizon. Products combine these patterns, so selection depends on actual delivery, ownership, and recovery contracts.

In a system design, the important choices include the event meaning, key, acknowledgement point, source of truth, backlog limits, and replay behavior. A broker does not make external effects atomic or guarantee useful work finishes before its deadline. Broker capacity and failure become part of the architecture's operating model.

## Why it matters

Messaging is an architectural contract with recovery obligations rather than a box that automatically decouples everything.

## What to know

- [ ] Tasks versus events; queues, pub/sub, and retained logs
- [ ] Partition keys, order, consumer ownership, and fan-out
- [ ] Delivery, idempotency, offsets/acknowledgements, and external effects
- [ ] Backlog age, retention, dead letters, replay, and reconciliation
- [ ] Durability, source of truth, outbox, operational ownership, and cost

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Delivery semantics; asynchronous workflows.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [ByteByteGo: Why is Kafka fast?](https://www.youtube.com/watch?v=UNUz1-msbOM) — A brief illustration of sequential I/O and batching.
- **Video:** [Martin Kleppmann: Event Sourcing and Stream Processing at Scale](https://www.youtube.com/watch?v=avi-TZI9t2I) — Focus on derived state, streams, and keeping copies synchronized.

- **Hands-on tutorial:** [RabbitMQ tutorial: Work queues](https://www.rabbitmq.com/tutorials/tutorial-two-python) — Run acknowledgements, durable messages, and fair dispatch examples.
- **Hands-on tutorial:** [RabbitMQ tutorial: Publish/Subscribe](https://www.rabbitmq.com/tutorials/tutorial-three-python) — Compare one queue per subscriber with competing workers.
- **Pattern article:** [Microservices.io: Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Trace atomic business updates and subsequent message publication.
- **Engineering article:** [AWS Builders’ Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Read backlog age, drain time, and workload isolation examples.

- **Primary:** [AWS Compute Blog: Choosing between messaging services for serverless applications](https://aws.amazon.com/blogs/compute/choosing-between-messaging-services-for-serverless-applications/) — Compare messaging needs through product examples; historical product details require current verification. <a class="resource-details" href="/start-here/resource-catalog/#ds-queue-choice" aria-label="Resource details for AWS Compute Blog: Choosing between messaging services for serverless applications">Resource details</a>
- **Complementary:** [Apache Kafka: Introduction](https://kafka.apache.org/intro) — Study records, partitions, subscriptions, and replay; use version-matched docs for deployment details. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-intro" aria-label="Resource details for Apache Kafka: Introduction">Resource details</a>

## Practice

- Choose messaging for image jobs, audit events, and three independently rebuildable projections.
- Place acknowledgements relative to a database update and explain every crash window.
- Define how the service handles a six-hour consumer outage, expired tasks, poison records, and replay.

## Readiness check

Defend a messaging boundary with explicit order, delivery, retention, recovery, and ownership.

## Related topics

[Synchronous versus asynchronous workflows](/designing-and-operating-systems/high-level-system-design/synchronous-versus-asynchronous-workflows/) · [Queue operations](/designing-and-operating-systems/reliability-and-operations/queue-operations/) · [Fan-out](/designing-and-operating-systems/high-level-system-design/fan-out/) · [Messaging patterns](/technical-foundations/distributed-systems/messaging-patterns/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._

