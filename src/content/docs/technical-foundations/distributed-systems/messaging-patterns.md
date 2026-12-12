---
title: "Queues, publish–subscribe, and durable logs"
description: "A field guide to Queues, publish–subscribe, and durable logs."
sidebar:
  order: 22
---

## Definition

Messaging systems decouple producers from consumers, but they organize delivery differently. A work queue commonly distributes tasks among competing workers. Publish–subscribe delivers events to independent subscriptions. A durable append-only log retains an ordered sequence within each partition and lets readers maintain their own positions.

These patterns overlap in products and configurations. Acknowledging one message may remove it, advance one subscription, or leave the log unchanged. Retention, fan-out, replay, ordering, and consumer isolation determine the practical contract. Introducing a broker also adds operational and asynchronous recovery responsibilities.

## Why it matters

The right abstraction follows who needs the data, for how long, and how independently they recover.

## What to know

- [ ] Competing consumers, subscriptions, fan-out, and retained logs
- [ ] Acknowledgement, visibility/leases, offsets, and retention
- [ ] Task versus event semantics; ownership and side effects
- [ ] Replay, slow consumers, ordering scope, and failure isolation
- [ ] Broker durability, permissions, observability, cost, and direct-call alternatives

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Delivery semantics; overload and backpressure.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube author talk:** [Chris Richardson: Not Just Events, Developing Asynchronous Microservices](https://www.youtube.com/watch?v=kyNL7yCvQQc) — Focus on the saga and CQRS case studies, separating transaction steps from query projections.
- **YouTube lesson:** [Confluent: How Kafka Works](https://www.youtube.com/watch?v=jY02MB-sz8I) — Watch the architecture overview; deployment details in this older lesson may differ from current KRaft clusters.
- **Hands-on tutorial:** [RabbitMQ: Work Queues](https://www.rabbitmq.com/tutorials/tutorial-two-python) — Run competing consumers and test acknowledgements, durable queues, and prefetch.
- **Hands-on tutorial:** [RabbitMQ: Publish/Subscribe](https://www.rabbitmq.com/tutorials/tutorial-three-python) — Build fan-out and distinguish exchanges, bindings, and per-subscriber queues.
- **Scoped guide:** [RabbitMQ: Consumer Acknowledgements and Publisher Confirms](https://www.rabbitmq.com/docs/confirms) — Separate broker acceptance from consumer completion and examine redelivery.
- **Illustrated guide:** [Confluent: Kafka introduction](https://docs.confluent.io/kafka/introduction.html) — Read events, topics, partitions, keys, and the producer/consumer model.
- **Illustrated guide:** [Amazon SQS: Visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) — Trace processing leases, redelivery, extension, and in-flight limits.
- **Short author article:** [Martin Fowler: What do you mean by Event-Driven?](https://martinfowler.com/articles/201701-event-driven.html) — Separate notification, event-carried state transfer, event sourcing, and CQRS.

For precise details after the introductions:

- **Optional reference:** [RabbitMQ: Queues](https://www.rabbitmq.com/docs/queues) — Study queue lifecycle, consumers, acknowledgement, and message properties; queue behavior is product- and type-specific. <a class="resource-details" href="/start-here/resource-catalog/#ds-rabbit-queues" aria-label="Resource details for RabbitMQ: Queues">Resource details</a>
- **Optional reference:** [Apache Kafka: Introduction](https://kafka.apache.org/intro) — Study records, topics, partitions, consumers, and core APIs; separate the retained-log model from particular deployment settings. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-intro" aria-label="Resource details for Apache Kafka: Introduction">Resource details</a>
- **Optional reference:** [Confluent: Apache Kafka Fundamentals](https://www.youtube.com/watch?v=B5j3uNBH8X4) — An established Kafka educator's visual overview; this older course predates current KRaft deployments, so use current docs for architecture. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-video" aria-label="Resource details for Confluent: Apache Kafka Fundamentals">Resource details</a>

## Practice

- Choose a work queue for image conversion and a retained log for three independent projections. Explain acknowledgement differences.
- Model a slow subscriber without blocking unrelated consumers. Bound retained data and define recovery after expiry.
- Compare adding a broker to using a local transaction plus background job for a small application.

## Readiness check

Choose a messaging pattern using delivery, fan-out, replay, ordering, and operational requirements.

## Related topics

[Delivery semantics](/technical-foundations/distributed-systems/delivery-semantics/) · [Choosing a queue, log, or direct workflow](/technical-foundations/distributed-systems/messaging-selection/) · [Kafka brokers, topics, records, and partitions](/technical-foundations/distributed-systems/kafka-fundamentals/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

