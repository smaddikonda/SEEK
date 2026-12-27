---
title: "Event schemas and schema registries"
description: "An event contract outlives one deployment and must remain meaningful to both live and replaying consumers."
sidebar:
  order: 32
---

## What it is

An event schema defines a wire contract that independently deployed producers and consumers must interpret. A schema registry stores versions and can enforce configured compatibility rules. Compatibility checks usually concern representation, not whether a change preserves business meaning.

Backward and forward compatibility depend on which writer/reader versions interact. Transitive rules consider a broader version history than adjacent comparisons. Subject naming, schema references, optional fields, defaults, and format-specific rules affect evolution. Old retained events remain readers' responsibility during replay. Removing a sensitive field from new messages does not remove it from historical data.

## Why it matters

An event contract outlives one deployment and must remain meaningful to both live and replaying consumers.

## What to know

- [ ] Avro/Protobuf/JSON Schema contracts; schema IDs and lookup
- [ ] Backward/forward/full and transitive compatibility scopes
- [ ] Field presence, defaults, enum/type changes, and format-specific rules
- [ ] Subject naming, references, deployment order, and consumer discovery
- [ ] Semantic changes, historical replay, registry availability, and deletion

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Serialization; schema evolution; Kafka retention.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Example-led guide:** [Confluent: Schema Evolution and Compatibility](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html) — Compare backward/forward/full and transitive compatibility with field changes.
- **YouTube lesson:** [Confluent: Schema Registry, Kafka 101](https://www.youtube.com/watch?v=RgEoYw6u0sg) — Understand schema IDs, producer/consumer contracts, and independent deployment.
- **YouTube lesson:** [Confluent: Producers, Kafka 101](https://www.youtube.com/watch?v=abzdPZlIf88) — Follow a producer example, serialization, keys, batching, and acknowledgement configuration.
- **Scoped introduction:** [Confluent: Schema Registry overview](https://docs.confluent.io/platform/current/schema-registry/index.html) — Read schema IDs, serialization/deserialization, subjects, and registry responsibilities.
- **Video course introduction:** [Confluent: Schema Registry 101](https://developer.confluent.io/courses/governing-data-streams/schema-registry/) — Understand the contract boundary before choosing format and compatibility policy.
- **Hands-on tutorial:** [Apache Avro: Getting Started with Java](https://avro.apache.org/docs/current/getting-started-java/) — Write/read records with a schema and compare generated versus generic data; basic Java helps.
- **Scoped tutorial:** [Protocol Buffers: Proto3 language guide](https://protobuf.dev/programming-guides/proto3/) — Read field numbers, defaults, reserved fields, and updating a message type.
- **Focused guide:** [Protocol Buffers: Field Presence](https://protobuf.dev/programming-guides/field_presence/) — Distinguish absent fields, defaults, optional values, and merge behavior.
- **Focused reference:** [Protocol Buffers: ProtoJSON Format](https://protobuf.dev/programming-guides/json/) — Compare numeric representation, null values, presence, and JSON compatibility hazards.

## Practice

- Evolve an event with old producers, new consumers, and retained history. Test all required writer/reader combinations.
- Make a wire-compatible change from gross amount to net amount and show why compatibility validation cannot detect the business error.
- Plan recovery when a consumer cannot reach the registry. Define cache behavior, required schema availability, and failure policy.

## Readiness check

Demonstrate compatible rollout and historical replay while separately validating event meaning.

## Related topics

- [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/)
- [Event sourcing](/technical-foundations/distributed-systems/event-sourcing/)
- [Retention, replay, compaction, and tombstones](/technical-foundations/distributed-systems/kafka-retention-and-compaction/)
- [Ordering guarantees](/technical-foundations/distributed-systems/ordering-guarantees/)
- [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)
