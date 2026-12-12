---
title: "Change-data capture (CDC)"
description: "A field guide to Change-data capture (CDC)."
sidebar:
  order: 19
---

## Definition

Change-data capture exposes changes from an operational data source for downstream use. Log-based CDC reads committed changes from database logs; alternatives include polling updated rows or explicit application events. A row change describes storage mutation and may not express a meaningful business event.

A connector often combines an initial snapshot with ongoing log consumption. Correctness depends on where the snapshot meets the log, how offsets persist, and what happens after restart. Duplicate delivery, delete representation, schema changes, and retained source logs must be handled. Ordering guarantees usually have a defined scope rather than a universal global order.

## Why it matters

CDC powers replication and derived views while introducing lag, replay, and source-log operational responsibilities.

## What to know

- [ ] Log-based capture versus polling and business events
- [ ] Initial snapshots, source positions, offsets, and restart behavior
- [ ] Insert/update/delete envelopes, transaction boundaries, and ordering scope
- [ ] Duplicates, tombstones, schema changes, and idempotent consumers
- [ ] Replication slots/log retention, source impact, lag, and recovery

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Transactions; replication.


## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [Confluent: Debezium in action](https://www.youtube.com/watch?v=lkrOllX73ok) — Video · Watch inserts, updates, deletes, and replayable change events in the PostgreSQL demonstration.
- [Confluent: Flink change data capture demo](https://www.youtube.com/watch?v=ie9JnR9GASI) — Video · Focus on the Debezium connector and snapshot-to-stream pipeline; cloud provisioning is optional.

### Read and practice

- **Start here:** [Debezium: Tutorial](https://debezium.io/documentation/reference/stable/kc-tutorial.html) — Hands-on tutorial · Capture inserts, updates, and deletes; inspect offsets and event envelopes.
- **Explore:** [PostgreSQL: Logical decoding concepts](https://www.postgresql.org/docs/current/logicaldecoding-explanation.html) — Concept guide · Trace replication slots, retained WAL, and restart positions.
- **Explore:** [PostgreSQL: Logical replication](https://www.postgresql.org/docs/current/logical-replication.html) — Guide · Focus on publications, subscriptions, and limitations.
- **Explore:** [AWS Prescriptive Guidance: Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) — Pattern tutorial · Trace commit, publish, duplicate delivery, and consumer idempotency.
- **Explore:** [dbt: Incremental models](https://docs.getdbt.com/docs/build/incremental-models) — Tutorial · Focus on unique keys, filtering, and full-refresh recovery.
- **Explore:** [Confluent: Schema evolution and compatibility](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html) — Guide · Compare backward/forward compatibility and mixed-version consumers.
- **Explore:** [Apache Flink: Stateful stream processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/) — Concept tutorial · Follow checkpoints, state, and recovery boundaries.

### Further reading and reference

- **Reference:** [Debezium: PostgreSQL connector](https://debezium.io/documentation/reference/stable/connectors/postgresql.html) — Study snapshots, replication slots, change events, offsets, schema behavior, and recovery limitations. <a class="resource-details" href="/start-here/resource-catalog/#db-cdc-doc" aria-label="Resource details for Debezium: PostgreSQL connector">Resource details</a>

## Practice

- Design a snapshot-plus-stream feed for a changing table. Explain how changes during the snapshot are represented.
- Restart a test consumer after applying a change but before saving its offset. Make the repeated application safe.
- Pause capture long enough to threaten log retention. Define alerts, capacity limits, and the path to a new snapshot if history is lost.

## Readiness check

Explain CDC recovery from a crash, including duplicates, deletes, source positions, and the snapshot boundary.

## Related topics

[CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/) · [Replication](/technical-foundations/databases-and-storage/replication/) · [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)

_Resources reviewed: December 12, 2026._

