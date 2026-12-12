---
title: "Hot partitions and throughput/latency tradeoffs"
description: "A field guide to Hot partitions and throughput/latency tradeoffs."
sidebar:
  order: 33
---

## Definition

Kafka throughput depends on producer batching, partitions, brokers, network and disk capacity, consumer work, and downstream sinks. A partition with a hot key can bottleneck even when aggregate cluster capacity is available. More consumers in the same group cannot distribute one partition among simultaneous owners.

Backpressure should bound local queues and in-flight effects while maintaining the client's liveness protocol. Pausing consumption may protect a sink, but retained history and disk capacity still bound the delay. Splitting keys or adding partitions can change ordering. Performance tuning needs a measured target and an explicit correctness budget.

## Why it matters

Scaling decisions must account for skew, ownership, downstream capacity, and recovery rather than only average traffic.

## What to know

- [ ] Per-partition skew, hot keys, broker resources, and key-distribution metrics
- [ ] Batching/compression, fetch sizes, in-flight work, and tail latency
- [ ] Consumer pause/resume, polling liveness, bounded executors, and sink limits
- [ ] Partition count, repartitioning, ordering implications, and scaling ceilings
- [ ] Backlog drain, retention runway, quotas, tenant fairness, and cost

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Kafka producers/groups; overload and backpressure.

## Learn

- **Primary:** [Apache Kafka: Producer Configs](https://kafka.apache.org/44/configuration/producer-configs/) — Study acks, idempotence, batching, compression, in-flight requests, and timeout interactions; defaults are version-specific. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-producer" aria-label="Resource details for Apache Kafka: Producer Configs">Resource details</a>
- **Complementary:** [Apache Kafka: Consumer Configs](https://kafka.apache.org/44/configuration/consumer-configs/) — Study group identity, commits, polling, isolation, and reset policies; protocol-specific options vary by client/version. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-consumer" aria-label="Resource details for Apache Kafka: Consumer Configs">Resource details</a>
- **Complementary:** [ByteByteGo: System Design — Why is Kafka fast?](https://www.youtube.com/watch?v=UNUz1-msbOM) — A short visual explanation of batching and log-oriented I/O; performance claims require workload-specific measurement. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-fast-video" aria-label="Resource details for ByteByteGo: System Design — Why is Kafka fast?">Resource details</a>

## Practice

- Load a topic with one dominant key and identify the bottleneck using per-partition metrics. Explain why extra consumers are idle.
- Protect a slow database using bounded processing and pause/resume. Verify progress, group stability, and retention runway.
- Compare batching choices at a fixed durability setting. Report throughput and p95/p99 latency rather than a single average.

## Readiness check

Diagnose a hot partition and defend a capacity plan that preserves the required order and sink safety.

## Related topics

[Overload and backpressure](/technical-foundations/distributed-systems/overload-and-backpressure/) · [Per-partition versus global ordering](/technical-foundations/distributed-systems/kafka-partition-ordering/) · [Offsets, checkpointing, lag, and recovery](/technical-foundations/distributed-systems/kafka-offsets-and-recovery/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
