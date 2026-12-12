---
title: "Kafka producers, batching, and idempotent writes"
description: "A field guide to Kafka producers, batching, and idempotent writes."
sidebar:
  order: 25
---

## Definition

Kafka producers serialize records, select partitions, batch data, and send requests to brokers. Batching and compression can improve throughput while adding waiting or CPU costs. Retries and delivery timeouts determine how a producer handles uncertain responses.

An idempotent producer prevents certain duplicate appends caused by protocol-level retries using producer identity and sequence tracking. It does not deduplicate every business operation or independent application resubmission. Transactions provide a broader supported boundary when configured correctly. Defaults and interacting settings change across client versions, so use the exact client's reference rather than memorized configuration folklore.

## Why it matters

Producer settings change latency, ordering, failure visibility, and the meaning of successful publication.

## What to know

- [ ] Serialization, partition selection, batches, compression, and buffers
- [ ] linger, batch size, delivery/request timeouts, retries, and error handling
- [ ] Idempotent producer identity, sequence numbers, and retry scope
- [ ] acks, in-flight requests, ordering interactions, and version-specific defaults
- [ ] Application resubmission, stable business IDs, transactions, and observability

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Kafka fundamentals; idempotency; timeouts.

## Learn

- **Primary:** [Apache Kafka: Producer Configs](https://kafka.apache.org/44/configuration/producer-configs/) — Study acks, idempotence, batching, compression, in-flight requests, and timeout interactions; defaults are version-specific. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-producer" aria-label="Resource details for Apache Kafka: Producer Configs">Resource details</a>
- **Complementary:** [ByteByteGo: System Design — Why is Kafka fast?](https://www.youtube.com/watch?v=UNUz1-msbOM) — A short visual explanation of batching and log-oriented I/O; performance claims require workload-specific measurement. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-fast-video" aria-label="Resource details for ByteByteGo: System Design — Why is Kafka fast?">Resource details</a>

## Practice

- Benchmark batching and compression with fixed payloads and a bounded load. Report throughput and tail latency.
- Lose acknowledgements in a test harness and compare broker append counts with and without supported idempotent production.
- Resubmit the same business action through a new application attempt. Show why producer idempotence is not the complete business deduplication solution.

## Readiness check

Configure a producer from latency and durability requirements and explain its timeout, retry, and duplication boundaries.

## Related topics

[Kafka replication, acknowledgements, and durability](/technical-foundations/distributed-systems/kafka-durability/) · [Idempotency](/technical-foundations/distributed-systems/idempotency/) · [Hot partitions and throughput/latency tradeoffs](/technical-foundations/distributed-systems/kafka-throughput-and-backpressure/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
