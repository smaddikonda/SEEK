---
title: "Distributed systems"
description: "Reason about partial failure, agreement, event-driven workflows, and messaging guarantees."
sidebar:
  order: 7
---

Distributed systems require explicit reasoning about delay, uncertainty, concurrent work, and recovery. This track covers **42 topics**: general foundations and patterns, followed by messaging, Kafka, and distributed data processing as implementation examples.

Each page includes a definition, concept checklist, depth and priority, learning links, three practice scenarios, and an observable readiness check. Focus on the invariant being protected and the scope of each guarantee.

## Distributed systems foundations

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Partial failure](/technical-foundations/distributed-systems/partial-failure/) | Crash, omission, delay, asymmetric communication, and partitions | Apply | Core |
| [Clocks and ordering](/technical-foundations/distributed-systems/clocks-and-ordering/) | Wall-clock skew, drift, synchronization, leap behavior, and monotonic elapsed time | Apply | Core |
| [Consistency models](/technical-foundations/distributed-systems/consistency-models/) | Linearizability, serializability, strict serializability, and their scopes | Defend | Core |
| [Replication](/technical-foundations/distributed-systems/replication/) | Leader/follower, multi-leader, and leaderless replication | Defend | Core |
| [Quorums](/technical-foundations/distributed-systems/quorums/) | Read/write/election quorums; intersection and fault tolerance | Defend | Core |
| [Consensus fundamentals](/technical-foundations/distributed-systems/consensus-fundamentals/) | Agreement, validity, safety, liveness, and crash versus Byzantine faults | Apply | Core |
| [Leader election](/technical-foundations/distributed-systems/leader-election/) | Election scope, epochs/terms, leases, and failure detectors | Defend | Core |
| [Distributed coordination](/technical-foundations/distributed-systems/distributed-coordination/) | Compare-and-swap, revisions, leases, locks, elections, and watches | Apply | Core |
| [Delivery semantics](/technical-foundations/distributed-systems/delivery-semantics/) | At-most-once, at-least-once, and scoped exactly-once effects | Defend | Core |
| [Idempotency](/technical-foundations/distributed-systems/idempotency/) | Mathematical versus API idempotency; effect and response contracts | Implement | Core |
| [Deduplication](/technical-foundations/distributed-systems/deduplication/) | Transport IDs versus business intent versus content equality | Implement | Core |
| [Distributed transactions](/technical-foundations/distributed-systems/distributed-transactions/) | Atomic commitment versus consensus and isolation | Defend | Core |
| [Sagas](/technical-foundations/distributed-systems/sagas/) | Orchestration versus choreography; state machines and local transactions | Apply | Core |
| [Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/) | Local atomic business change plus outbox insert | Implement | Core |
| [Event sourcing](/technical-foundations/distributed-systems/event-sourcing/) | Domain events, aggregate streams, expected versions, and append concurrency | Defend | Role-dependent |
| [CQRS](/technical-foundations/distributed-systems/cqrs/) | Commands versus queries; separate models versus separate infrastructure | Apply | Role-dependent |
| [Stream processing](/technical-foundations/distributed-systems/stream-processing/) | Stateless/stateful transforms, keyed state, repartitioning, and joins | Apply | Core |
| [Ordering guarantees](/technical-foundations/distributed-systems/ordering-guarantees/) | Causal, arrival, append, processing, and business order | Defend | Core |
| [Reconciliation](/technical-foundations/distributed-systems/reconciliation/) | Authority and comparison boundaries; keys, versions, totals, and invariants | Implement | Core |
| [Split-brain behavior](/technical-foundations/distributed-systems/split-brain-behavior/) | Competing authority, partitions, process pauses, and unsafe promotion | Defend | Core |
| [Overload and backpressure](/technical-foundations/distributed-systems/overload-and-backpressure/) | Arrival/service rates, queue length, waiting time, and Little's Law assumptions | Defend | Core |

## Messaging and streaming platforms

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Queues, publish–subscribe, and durable logs](/technical-foundations/distributed-systems/messaging-patterns/) | Competing consumers, subscriptions, fan-out, and retained logs | Apply | Core |
| [Kafka brokers, topics, records, and partitions](/technical-foundations/distributed-systems/kafka-fundamentals/) | Topics, partitions, offsets, brokers, replicas, and record fields | Apply | Core |
| [Kafka replication, acknowledgements, and durability](/technical-foundations/distributed-systems/kafka-durability/) | Replication factor, partition leaders, ISR, and follower lag | Defend | Core |
| [Kafka producers, batching, and idempotent writes](/technical-foundations/distributed-systems/kafka-producers/) | Serialization, partition selection, batches, compression, and buffers | Implement | Core |
| [Consumer groups, assignment, and rebalancing](/technical-foundations/distributed-systems/kafka-consumer-groups/) | Group identity, partition assignment, independent subscriptions, and idle consumers | Implement | Core |
| [Offsets, checkpointing, lag, and recovery](/technical-foundations/distributed-systems/kafka-offsets-and-recovery/) | Partition offsets; fetched/processed/committed positions and next-offset convention | Implement | Core |
| [Per-partition versus global ordering](/technical-foundations/distributed-systems/kafka-partition-ordering/) | Append order and offsets within a partition versus cross-partition order | Defend | Core |
| [Duplicate processing and external side effects](/technical-foundations/distributed-systems/kafka-external-effects/) | Consumer effect versus offset commit; crash and acknowledgement windows | Implement | Core |
| [Transactions and exactly-once boundaries](/technical-foundations/distributed-systems/kafka-exactly-once/) | Transactional producers, atomic output partitions, and included offsets | Defend | Core |
| [Retention, replay, compaction, and tombstones](/technical-foundations/distributed-systems/kafka-retention-and-compaction/) | Time/size retention, segments, delete versus compact cleanup policies | Apply | Core |
| [Event schemas and schema registries](/technical-foundations/distributed-systems/event-schemas-and-registries/) | Avro/Protobuf/JSON Schema contracts; schema IDs and lookup | Implement | Core |
| [Hot partitions and throughput/latency tradeoffs](/technical-foundations/distributed-systems/kafka-throughput-and-backpressure/) | Per-partition skew, hot keys, broker resources, and key-distribution metrics | Defend | Core |
| [Event time, windows, watermarks, and late data](/technical-foundations/distributed-systems/event-time-and-watermarks/) | Event/ingest/processing time; timestamp extraction and source clocks | Implement | Core |
| [Dead-letter handling, poison records, and safe replay](/technical-foundations/distributed-systems/dead-letter-handling/) | Transient versus permanent failures; bounded retries and classification | Implement | Core |
| [Choosing a queue, log, or direct workflow](/technical-foundations/distributed-systems/messaging-selection/) | Synchronous result needs, task/event semantics, and latency/freshness targets | Defend | Core |

Kafka is an implementation example, not a requirement for every architecture. Core means a foundation for this track, including explaining Kafka's basic contract; specialist administration and implementing a production consensus protocol are optional. The [topic format](/start-here/topic-format/) defines the depth and priority labels.

## Distributed compute

### Distributed data processing

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [MapReduce and distributed aggregation](/technical-foundations/distributed-systems/mapreduce/) | Input splits, map, partition, shuffle, reduce and output | Apply | Role-dependent |
| [Distributed execution and DAGs](/technical-foundations/distributed-systems/distributed-execution-dags/) | Logical versus physical plan; jobs, stages and tasks | Apply | Role-dependent |
| [Distributed joins and shuffling](/technical-foundations/distributed-systems/distributed-joins-and-shuffling/) | Shuffle partitioning, network transfer, serialization and spill | Defend | Role-dependent |
| [Data skew and compute partitioning](/technical-foundations/distributed-systems/data-skew-and-partitioning/) | Partition count, key distribution and task granularity | Defend | Role-dependent |
| [Apache Spark and distributed batch execution](/technical-foundations/distributed-systems/apache-spark/) | Driver, executor, cluster manager, application and task | Apply | Role-dependent |
| [Apache Flink and stateful stream processing](/technical-foundations/distributed-systems/apache-flink-and-stateful-processing/) | Operator graph, parallel subtasks, keyBy and state ownership | Defend | Role-dependent |

## Suggested routes

- **Distributed data processing:** [MapReduce and distributed aggregation](/technical-foundations/distributed-systems/mapreduce/) → [Distributed execution and DAGs](/technical-foundations/distributed-systems/distributed-execution-dags/) → [Distributed joins and shuffling](/technical-foundations/distributed-systems/distributed-joins-and-shuffling/) → [Data skew and compute partitioning](/technical-foundations/distributed-systems/data-skew-and-partitioning/) → [Apache Spark and distributed batch execution](/technical-foundations/distributed-systems/apache-spark/).
- **Stateful streaming:** [Stream processing](/technical-foundations/distributed-systems/stream-processing/) → [Event time, windows, watermarks, and late data](/technical-foundations/distributed-systems/event-time-and-watermarks/) → [Apache Flink and stateful stream processing](/technical-foundations/distributed-systems/apache-flink-and-stateful-processing/).

- **Reason about correctness:** [Partial failure](/technical-foundations/distributed-systems/partial-failure/) → [Clocks and ordering](/technical-foundations/distributed-systems/clocks-and-ordering/) → [Consistency models](/technical-foundations/distributed-systems/consistency-models/) → [Replication](/technical-foundations/distributed-systems/replication/) → [Quorums](/technical-foundations/distributed-systems/quorums/). Use concrete histories and state an invariant before selecting a guarantee.
- **Reason about authority:** [Consensus](/technical-foundations/distributed-systems/consensus-fundamentals/) → [Leader election](/technical-foundations/distributed-systems/leader-election/) → [Coordination](/technical-foundations/distributed-systems/distributed-coordination/) → [Split brain](/technical-foundations/distributed-systems/split-brain-behavior/). Separate ownership decisions from enforcement at the protected resource.
- **Build reliable workflows:** [Delivery semantics](/technical-foundations/distributed-systems/delivery-semantics/) → [Idempotency](/technical-foundations/distributed-systems/idempotency/) → [Deduplication](/technical-foundations/distributed-systems/deduplication/) → [Distributed transactions](/technical-foundations/distributed-systems/distributed-transactions/) → [Sagas](/technical-foundations/distributed-systems/sagas/) → [Outbox](/technical-foundations/distributed-systems/transactional-outbox/) → [Reconciliation](/technical-foundations/distributed-systems/reconciliation/).
- **Evaluate event-driven models:** [Ordering](/technical-foundations/distributed-systems/ordering-guarantees/) → [Event sourcing](/technical-foundations/distributed-systems/event-sourcing/) → [CQRS](/technical-foundations/distributed-systems/cqrs/) → [Stream processing](/technical-foundations/distributed-systems/stream-processing/). Compare each pattern with a simpler state model.
- **Use Kafka safely:** [Messaging patterns](/technical-foundations/distributed-systems/messaging-patterns/) → [Kafka fundamentals](/technical-foundations/distributed-systems/kafka-fundamentals/) → [Durability](/technical-foundations/distributed-systems/kafka-durability/) → [Producers](/technical-foundations/distributed-systems/kafka-producers/) → [Consumer groups](/technical-foundations/distributed-systems/kafka-consumer-groups/) → [Offsets and recovery](/technical-foundations/distributed-systems/kafka-offsets-and-recovery/) → [External effects](/technical-foundations/distributed-systems/kafka-external-effects/) → [Exactly-once boundaries](/technical-foundations/distributed-systems/kafka-exactly-once/).
- **Operate and recover streams:** [Overload](/technical-foundations/distributed-systems/overload-and-backpressure/) → [Kafka throughput](/technical-foundations/distributed-systems/kafka-throughput-and-backpressure/) → [Retention and compaction](/technical-foundations/distributed-systems/kafka-retention-and-compaction/) → [Event schemas](/technical-foundations/distributed-systems/event-schemas-and-registries/) → [Event time and late data](/technical-foundations/distributed-systems/event-time-and-watermarks/) → [Dead-letter handling](/technical-foundations/distributed-systems/dead-letter-handling/) → [Mechanism selection](/technical-foundations/distributed-systems/messaging-selection/).

These are study sequences rather than strict prerequisites. Follow a page's prerequisites and revisit connected topics as needed.

## Learning resources and practice

Resources combine original research, official documentation, production engineering articles, and selected YouTube lessons from ByteByteGo, Confluent, and USENIX. Historical videos and papers are labeled where their architecture differs from current software. Kafka configuration and API links use versioned documentation; verify the version deployed in your environment.

The [resource catalog](/start-here/resource-catalog/) records scope, prerequisites, format, and suggested study time. Build a small local test harness or disposable cluster for failure exercises. Record the workload, fault, expected invariant, observed history, and recovery outcome.

## Books for deeper study

Start with a broad conceptual book, then choose a messaging or workflow specialist text for the systems you build. These are extended study options; the topic pages retain shorter entry points.

| Book | Best fit and suggested reading | Access |
|---|---|---|
| [Designing Data-Intensive Applications — Martin Kleppmann](https://dataintensive.net/) | Replication, partitioning, transactions, distributed failures, consistency, and stream processing. Use the chapter titles in your edition to follow the matching topic group. | Paid book; author site provides supporting material. |
| [Distributed Systems, 4th edition — Maarten van Steen and Andrew Tanenbaum](https://www.distributed-systems.net/index.php/books/ds4/) | A systematic treatment of coordination, naming, replication, fault tolerance, and security. Good for filling theoretical gaps alongside practical experiments. | Free personalized digital copy from the authors; print available. |
| [Kafka: The Definitive Guide, 2nd edition — Gwen Shapira, Todd Palino, Rajini Sivaram, and Krit Petty](https://www.oreilly.com/library/view/kafka-the-definitive/9781492043072/) | Producers, consumers, internals, reliability, delivery, and operating clusters. Compare release-specific configuration and historical ZooKeeper material with your Kafka version. | Paid book/subscription; publisher preview available. |
| [Streaming Systems — Tyler Akidau, Slava Chernyak, and Reuven Lax](https://www.oreilly.com/library/view/streaming-systems/9781491983867/) | Event time, watermarks, windows, triggers, state, and correctness. Read after basic Kafka and stream-processing concepts. | Paid book/subscription; publisher preview available. |
| [Microservices Patterns — Chris Richardson](https://www.manning.com/books/microservices-patterns) | Transactional outbox, idempotent consumers, sagas, CQRS, and service data boundaries. Work through a single business workflow while reading. | Paid book; publisher samples available. |
| [Learning Spark, 2nd edition — Jules Damji et al.](https://www.oreilly.com/library/view/learning-spark-2nd/9781492050032/) | Execution, DataFrames, shuffles and performance; apply concepts beyond Spark | Paid book; verify version-specific syntax |

## Overarching courses and practical resources

- [Cambridge: Concurrent and Distributed Systems](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/) — Martin Kleppmann's university course with lecture videos, notes, and exercises. Use the time/causality, replication/quorum, consensus, and consistency sections in that order.
- [MIT 6.5840: Distributed Systems](https://pdos.csail.mit.edu/6.824/) — A deeper course built around papers and implementation labs; do the replication and fault-tolerance exercises after learning the topic-page basics.
- [Confluent: Apache Kafka 101](https://developer.confluent.io/courses/apache-kafka/) — Short video lessons and transcripts on topics, producers, consumers, and surrounding tools; local exercises avoid depending on a hosted service.
- [Confluent: Apache Flink 101](https://developer.confluent.io/courses/apache-flink/intro/) — An introduction to stateful streams, time, windows, and recovery before moving into the Apache Flink exercises.
- [Jepsen: Consistency Models](https://jepsen.io/consistency) — An illustrated map for checking exactly which histories your application permits.
- [The Secret Lives of Data: Raft](https://thesecretlivesofdata.com/raft/) — Interactive election, replication, and partition walkthroughs before the longer consensus papers.
- [AWS Builders' Library](https://aws.amazon.com/builders-library/) — Production design articles on retries, idempotency, leader election, overload, and recovery; use the focused article links on topic pages.
- [Apache Flink: DataStream training](https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/overview/) and [Spark: RDD guide](https://spark.apache.org/docs/latest/rdd-programming-guide.html) — Work through the execution and recovery concepts before API details.


## Track readiness

- [ ] Explain safety and progress separately, and identify what a timeout cannot prove.
- [ ] Distinguish causal order, physical timestamps, log order, and business sequence.
- [ ] Defend consistency, replication, and quorum choices using explicit operation scopes and failure assumptions.
- [ ] Demonstrate safe leader replacement with protection against stale-owner effects.
- [ ] Handle concurrent retries and redelivery with durable operation identity, bounded deduplication, and reconciliation.
- [ ] Design a cross-service workflow with explicit atomic boundaries, intermediate states, and failed recovery actions.
- [ ] Explain Kafka ownership, acknowledged durability, offsets, ordering, replay, and transaction visibility without extending guarantees to unrelated side effects.
- [ ] Recover stateful processing across crashes, late data, expired history, poison records, and schema changes.
- [ ] Bound overload and backlog recovery, then justify the mechanism against a simpler alternative.

Keep a concurrent history, a failure matrix, an idempotency or inbox implementation, a workflow state diagram, and a restart/replay experiment as evidence.

## Connected tracks

[Networking and web foundations](/technical-foundations/networking-and-web-foundations/) covers transport failures and deadline budgets. [Databases, storage, and data platforms](/technical-foundations/databases-and-storage/) covers local isolation, CDC, analytical destinations, and governance. Apply these tradeoffs in [System design](/designing-and-operating-systems/high-level-system-design/) and use [Further reading](/further-reading/) for the larger papers and case-study lists.

