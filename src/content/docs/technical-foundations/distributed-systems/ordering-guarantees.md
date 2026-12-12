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

- **Primary:** [Apache Kafka: Design](https://kafka.apache.org/44/design/design/) — Select log, replication, partitioning, producer/consumer, and delivery sections; match documentation to the deployed version. <a class="resource-details" href="/start-here/resource-catalog/#ds-kafka-design" aria-label="Resource details for Apache Kafka: Design">Resource details</a>
- **Complementary:** [Leslie Lamport: Time, Clocks, and the Ordering of Events in a Distributed System](https://www.microsoft.com/en-us/research/publication/time-clocks-ordering-events-distributed-system/) — Read happens-before and logical-clock construction; distinguish causal implication from timestamp comparison. <a class="resource-details" href="/start-here/resource-catalog/#ds-lamport" aria-label="Resource details for Leslie Lamport: Time, Clocks, and the Ordering of Events in a Distributed System">Resource details</a>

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
