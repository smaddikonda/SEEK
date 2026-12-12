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


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lesson:** [Confluent: Producers, Kafka 101](https://www.youtube.com/watch?v=abzdPZlIf88) — Follow a producer example, serialization, keys, batching, and acknowledgement configuration.
- **YouTube lesson:** [Confluent: Kafka Transactions, Delivery and Exactly-Once Semantics](https://www.youtube.com/watch?v=Ki2D2o9aVl8) — Follow atomic Kafka updates, transaction scope, and the relationship to delivery guarantees.
- **Short video lesson and transcript:** [Confluent Kafka 101: Producers](https://developer.confluent.io/courses/apache-kafka/producers/) — Follow record creation, keys, batching, acknowledgements, and producer settings.
- **Illustrated design guide:** [Confluent: Kafka producer design](https://docs.confluent.io/kafka/design/producer-design.html) — Study batching, buffering, compression, partitioning, and request flow.
- **Scoped reference:** [Apache Kafka: Producer configs](https://kafka.apache.org/44/configuration/producer-configs/) — Read acks, enable.idempotence, retries, max.in.flight, linger.ms, and delivery.timeout.ms; match your client version.
- **Scoped design guide:** [Confluent: Kafka message delivery guarantees](https://docs.confluent.io/kafka/design/delivery-semantics.html) — Separate producer retry guarantees, consumer progress, and transactional effect scope.
- **Engineering article:** [Confluent: Exactly-Once Semantics Are Possible](https://www.confluent.io/blog/simplified-robust-exactly-one-semantics-in-kafka-2-5/) — Study transactions, idempotent producers, fencing, and read-process-write boundaries; historical release context is labeled.
- **Hands-on tutorial:** [Apache Kafka: Quickstart](https://kafka.apache.org/quickstart/) — Create a local topic, publish keyed records, consume them, and inspect metadata.

For precise details after the introductions:

- **Optional reference:** [ByteByteGo: System Design — Why is Kafka fast?](https://www.youtube.com/watch?v=UNUz1-msbOM) — A short visual explanation of batching and log-oriented I/O; performance claims require workload-specific measurement. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-fast-video" aria-label="Resource details for ByteByteGo: System Design — Why is Kafka fast?">Resource details</a>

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

