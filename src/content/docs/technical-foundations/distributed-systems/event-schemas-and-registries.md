---
title: "Event schemas and schema registries"
description: "A field guide to Event schemas and schema registries."
sidebar:
  order: 32
---

## Definition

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

- **Primary:** [Confluent: Schema Evolution and Compatibility](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html) — Study compatibility modes, transitivity, subject scope, and format differences; registry acceptance does not establish business-semantic compatibility. <a class="resource-details" href="/start-here/resource-catalog/#ds-schema-registry" aria-label="Resource details for Confluent: Schema Evolution and Compatibility">Resource details</a>

## Practice

- Evolve an event with old producers, new consumers, and retained history. Test all required writer/reader combinations.
- Make a wire-compatible change from gross amount to net amount and show why compatibility validation cannot detect the business error.
- Plan recovery when a consumer cannot reach the registry. Define cache behavior, required schema availability, and failure policy.

## Readiness check

Demonstrate compatible rollout and historical replay while separately validating event meaning.

## Related topics

[Event sourcing](/technical-foundations/distributed-systems/event-sourcing/) · [Retention, replay, compaction, and tombstones](/technical-foundations/distributed-systems/kafka-retention-and-compaction/) · [Ordering guarantees](/technical-foundations/distributed-systems/ordering-guarantees/) · [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/)

[Back to Distributed systems](/technical-foundations/distributed-systems/)

_Resources reviewed: December 12, 2026._
