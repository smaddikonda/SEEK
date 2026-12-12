---
title: "Choosing a queue, log, or direct workflow"
description: "A field guide to Choosing a queue, log, or direct workflow."
sidebar:
  order: 36
---

## Definition

Choosing a communication mechanism starts with the required business interaction. Direct calls provide immediate request/response behavior but couple availability and latency. A work queue supports asynchronous task distribution. A publish–subscribe system or retained log supports independent consumers and potentially replay, under its actual retention and delivery rules.

A broker is justified by requirements such as durable buffering, independent recovery, fan-out, or decoupled throughput. It also adds deployment, schema, security, monitoring, and recovery work. A local transaction plus background worker may be sufficient for a smaller system. Product comparison should follow a concrete failure model and cost estimate.

## Why it matters

A simpler workflow often meets the need, while missing replay or recovery requirements can make the wrong abstraction costly.

## What to know

- [ ] Synchronous result needs, task/event semantics, and latency/freshness targets
- [ ] Fan-out, independent consumers, replay, ordering, and retention
- [ ] Delivery/acknowledgement behavior, side effects, and failure recovery
- [ ] Operational ownership, security, observability, scale, and cost
- [ ] Direct calls, database jobs, queues, pub/sub, logs, and migration triggers

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Messaging patterns; delivery semantics; overload.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube author talk:** [Chris Richardson: Not Just Events, Developing Asynchronous Microservices](https://www.youtube.com/watch?v=kyNL7yCvQQc) — Focus on the saga and CQRS case studies, separating transaction steps from query projections.
- **YouTube lesson:** [Confluent: How Kafka Works](https://www.youtube.com/watch?v=jY02MB-sz8I) — Watch the architecture overview; deployment details in this older lesson may differ from current KRaft clusters.
- **Hands-on tutorial:** [RabbitMQ: Work Queues](https://www.rabbitmq.com/tutorials/tutorial-two-python) — Run competing consumers and test acknowledgements, durable queues, and prefetch.
- **Hands-on tutorial:** [RabbitMQ: Publish/Subscribe](https://www.rabbitmq.com/tutorials/tutorial-three-python) — Build fan-out and distinguish exchanges, bindings, and per-subscriber queues.
- **Short author article:** [Martin Fowler: What do you mean by Event-Driven?](https://martinfowler.com/articles/201701-event-driven.html) — Separate notification, event-carried state transfer, event sourcing, and CQRS.
- **Short author article:** [Martin Fowler: CQRS](https://martinfowler.com/bliki/CQRS.html) — Compare separate read/write models with simpler CRUD and examine the complexity warning.
- **Scoped design guide:** [Confluent: Kafka message delivery guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Separate producer retry guarantees, consumer progress, and transactional effect scope.
- **Engineering article:** [AWS Builders' Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Compare arrival/service rates, prioritization, backlog drain, and recovery runway.

For precise details after the introductions:

- **Optional reference:** [AWS Compute Blog: Choosing between messaging services for serverless applications](https://aws.amazon.com/blogs/compute/choosing-between-messaging-services-for-serverless-applications/) — Compare messaging requirements through service examples; historical product details and limits need current verification. <a class="resource-details" href="/start-here/resource-catalog/#ds-queue-choice" aria-label="Resource details for AWS Compute Blog: Choosing between messaging services for serverless applications">Resource details</a>
- **Optional reference:** [Apache Kafka: Introduction](https://kafka.apache.org/intro) — Study records, topics, partitions, consumers, and core APIs; separate the retained-log model from particular deployment settings. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-intro" aria-label="Resource details for Apache Kafka: Introduction">Resource details</a>

## Practice

- Choose mechanisms for a synchronous eligibility check, background video conversion, and three independently rebuildable projections.
- Write a decision record comparing direct calls, a database job table, a managed queue, and Kafka at the actual expected load.
- Define the growth or recovery requirement that would justify migrating a simpler design to a retained log.

## Readiness check

Defend a mechanism from observable requirements, failure behavior, and operational cost, including a simpler baseline.

## Related topics

[Queues, publish–subscribe, and durable logs](/technical-foundations/distributed-systems/messaging-patterns/) · [Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/) · [Delivery semantics](/technical-foundations/distributed-systems/delivery-semantics/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

