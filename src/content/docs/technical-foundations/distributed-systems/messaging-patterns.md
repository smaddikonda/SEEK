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

- **Primary:** [RabbitMQ: Queues](https://www.rabbitmq.com/docs/queues) — Study queue lifecycle, consumers, acknowledgement, and message properties; queue behavior is product- and type-specific. <a class="resource-details" href="/start-here/resource-catalog/#ds-rabbit-queues" aria-label="Resource details for RabbitMQ: Queues">Resource details</a>
- **Complementary:** [Apache Kafka: Introduction](https://kafka.apache.org/intro) — Study records, topics, partitions, consumers, and core APIs; separate the retained-log model from particular deployment settings. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-intro" aria-label="Resource details for Apache Kafka: Introduction">Resource details</a>
- **Complementary:** [Confluent: Apache Kafka Fundamentals](https://www.youtube.com/watch?v=B5j3uNBH8X4) — An established Kafka educator's visual overview; this older course predates current KRaft deployments, so use current docs for architecture. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-video" aria-label="Resource details for Confluent: Apache Kafka Fundamentals">Resource details</a>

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
