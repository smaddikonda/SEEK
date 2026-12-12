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


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: How Kafka Works](https://www.youtube.com/watch?v=jY02MB-sz8I) — Watch the architecture overview; deployment details in this older lesson may differ from current KRaft clusters.
- **YouTube lesson:** [Confluent: What is a Kafka Consumer and How does it work?](https://www.youtube.com/watch?v=XgmJWoXQVvY) — Follow offsets, partition assignment, and consumer-group ownership.
- **Illustrated design guide:** [Confluent: Kafka producer design](https://docs.confluent.io/kafka/design/producer-design.html) — Study batching, buffering, compression, partitioning, and request flow.
- **Scoped reference:** [Apache Kafka: Producer configs](https://kafka.apache.org/44/configuration/producer-configs/) — Read acks, enable.idempotence, retries, max.in.flight, linger.ms, and delivery.timeout.ms; match your client version.
- **Illustrated design guide:** [Confluent: Kafka consumer design](https://docs.confluent.io/kafka/design/consumer-design.html) — Trace group assignment, pull/fetch behavior, offsets, and failure recovery.
- **Scoped reference:** [Apache Kafka: Consumer configs](https://kafka.apache.org/44/configuration/consumer-configs/) — Read group.id, enable.auto.commit, max.poll.interval.ms, isolation.level, and auto.offset.reset.
- **Engineering article:** [AWS Builders' Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Compare arrival/service rates, prioritization, backlog drain, and recovery runway.
- **Engineering article:** [AWS Builders' Library: Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) — Study admission, queue age, overload signals, and useful-work preservation.

For precise details after the introductions:

- **Optional reference:** [ByteByteGo: System Design — Why is Kafka fast?](https://www.youtube.com/watch?v=UNUz1-msbOM) — A short visual explanation of batching and log-oriented I/O; performance claims require workload-specific measurement. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-fast-video" aria-label="Resource details for ByteByteGo: System Design — Why is Kafka fast?">Resource details</a>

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

