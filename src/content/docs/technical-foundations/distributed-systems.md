---
title: "08. Distributed systems"
description: "How systems behave when parts of them fail, lag, or disagree."
sidebar:
  order: 7
---

How systems behave when parts of them fail, lag, or disagree.

:::note[Status]
Concept inventory only. Priority, depth, resources, practice prompts, and readiness checks are added per topic during curation.
:::

## Concept inventory

Tick items off as you cover them. Each one will become a topic page that follows the [topic format](/start-here/topic-format/).

- [ ] Partial failure
- [ ] Clocks and ordering
- [ ] Consistency models
- [ ] Replication
- [ ] Quorums
- [ ] Consensus fundamentals
- [ ] Leader election
- [ ] Distributed coordination
- [ ] Delivery semantics
- [ ] Idempotency
- [ ] Deduplication
- [ ] Distributed transactions
- [ ] Sagas
- [ ] Transactional outbox
- [ ] Event sourcing
- [ ] CQRS
- [ ] Stream processing
- [ ] Ordering guarantees
- [ ] Reconciliation
- [ ] Split-brain behavior
- [ ] Overload and backpressure

## Messaging and streaming platforms

- [ ] Queues, publish–subscribe systems, and durable append-only logs
- [ ] Kafka: brokers, topics, records, partitions, and partition keys
- [ ] Replication, leaders, acknowledgments, and durability tradeoffs
- [ ] Producers, batching, compression, and idempotent writes
- [ ] Consumer groups, partition assignment, and rebalancing
- [ ] Offsets, checkpointing, lag, and recovery
- [ ] Per-partition ordering versus global ordering
- [ ] Delivery semantics, duplicate processing, and external side effects
- [ ] Transactions and the scope and limits of exactly-once guarantees
- [ ] Retention, replay, log compaction, and tombstones
- [ ] Event schemas, compatibility, and schema registries
- [ ] Backpressure, hot partitions, and throughput/latency tradeoffs
- [ ] Event time versus processing time; windows, watermarks, and late data
- [ ] Dead-letter handling, poison records, and safe replay
- [ ] Choosing a queue, log, or simpler direct workflow from requirements

Kafka is an implementation example for these concepts. Analytical destinations and pipeline governance belong in [Databases, storage, and data platforms](/technical-foundations/databases-and-storage/). Apply the selection tradeoffs in [system design](/designing-and-operating-systems/high-level-system-design/); find original papers and engineering posts in [Further reading](/further-reading/).

## Topic pages

_Not yet written. See the [pilot plan](/start-here/build-plan/)._

## Track readiness

_To be defined: observable evidence that a reader has covered this track._
