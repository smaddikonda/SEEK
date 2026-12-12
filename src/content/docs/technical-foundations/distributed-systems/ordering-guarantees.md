---
title: "Ordering guarantees"
description: "A field guide to Ordering guarantees."
sidebar:
  order: 18
---

## Definition

Ordering is meaningful only after naming the events and scope: a producer, key, partition, session, or entire system. Causal order, transport order, log order, and business sequence are different contracts. A total log order can include concurrent business actions without making one causally precede the other.

Partitioning enables parallelism while limiting the order provided within each partition. Consumers can break observed processing order by using concurrent handlers or retry paths. Sequence numbers, expected versions, and gap detection help protect business rules. Global ordering adds coordination and may reduce throughput or availability.

## Why it matters

A statement that messages are ordered is incomplete without scope, concurrency, and recovery rules.

## What to know

- [ ] Causal, arrival, append, processing, and business order
- [ ] Per-key/per-partition versus total/global order
- [ ] Producer concurrency, retries, partition mapping, and consumer parallelism
- [ ] Sequence numbers, expected versions, gaps, duplicates, and stale updates
- [ ] Resequencing buffers, timeout policy, and coordination costs

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Clocks; delivery semantics; partitioning.

## Learn


Start with the videos for orientation, then choose the focused readings or local exercise that matches your checklist gaps. These are alternatives, not a requirement to finish every link.

- **YouTube lecture:** [Martin Kleppmann: Logical time](https://www.youtube.com/watch?v=x-D8iFU1d-o) — Compute Lamport timestamps and vector clocks on a small event diagram.
- **YouTube lecture:** [Martin Kleppmann: Replication](https://www.youtube.com/watch?v=mBUCF1WGI_I) — Watch the remote-state examples and compare idempotent versus non-idempotent operations.
- **University notes, selected sections:** [Cambridge: Clocks and logical time](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=25) — Read sections 3–4 on physical clocks, monotonic time, causality, and logical timestamps; skip other chapters.
- **Short model guide:** [Jepsen: Causal Consistency](https://jepsen.io/consistency/models/causal) — Trace causally related operations and concurrent updates.
- **Example-led guide:** [Amazon SQS: FIFO queue delivery logic](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html) — Study message groups, send order, deduplication IDs, and retry behavior.
- **Illustrated design guide:** [Confluent: Kafka producer design](https://docs.confluent.io/kafka/design/producer-design.html) — Study batching, buffering, compression, partitioning, and request flow.
- **Scoped reference:** [Apache Kafka: Producer configs](https://kafka.apache.org/44/configuration/producer-configs/) — Read acks, enable.idempotence, retries, max.in.flight, linger.ms, and delivery.timeout.ms; match your client version.
- **Short pattern article:** [Chris Richardson: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Implement a processed-message table in the same transaction as the business effect.

For precise details after the introductions:

- **Optional reference:** [Apache Kafka: Design](https://kafka.apache.org/44/design/design/) — Select log, replication, partitioning, producer/consumer, and delivery sections; match documentation to the deployed version. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-design" aria-label="Resource details for Apache Kafka: Design">Resource details</a>
- **Optional reference:** [Leslie Lamport: Time, Clocks, and the Ordering of Events in a Distributed System](https://www.microsoft.com/en-us/research/publication/time-clocks-ordering-events-distributed-system/) — Read happens-before and logical-clock construction; distinguish causal implication from timestamp comparison. <a class="resource-details" href="/start-here/resource-catalog/#ds-lamport" aria-label="Resource details for Leslie Lamport: Time, Clocks, and the Ordering of Events in a Distributed System">Resource details</a>

## Practice

- Process account events with concurrent handlers and reproduce a stale balance despite ordered delivery.
- Design sequence validation for an entity, including a gap, duplicate, and out-of-order retry.
- Compare a single global partition with entity-key partitioning. Quantify the parallelism and availability tradeoff.

## Readiness check

State an ordering contract precisely and show that producer, broker, consumer, and recovery paths preserve it.

## Related topics

[Per-partition versus global ordering](/technical-foundations/distributed-systems/kafka-partition-ordering/) · [Clocks and ordering](/technical-foundations/distributed-systems/clocks-and-ordering/) · [Event sourcing](/technical-foundations/distributed-systems/event-sourcing/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._

