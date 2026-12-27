---
title: "Data contracts and producer-consumer ownership"
description: "A data contract makes dataset expectations and accountability explicit across independent teams."
sidebar:
  order: 43
---

## What it is

A data contract describes a dataset or event interface: schema and semantics, producer and consumers, quality and freshness obligations, compatibility rules, access and ownership. Enforce what machines can validate before publication and during consumption; document obligations that need human judgment. Version and communicate changes, with deprecation windows and recovery for violations. A schema alone is not a contract.

## Why it matters

A data contract makes dataset expectations and accountability explicit across independent teams.

## What to know

- [ ] Producer, consumers, ownership and discoverability
- [ ] Schema, semantic meaning, grain, units and constraints
- [ ] Freshness, completeness, access and availability expectations
- [ ] Versioning, compatibility and migration plans
- [ ] Contract verification, violation handling and escalation

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Schema evolution, data quality and event schemas.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Open Data Contract Standard](https://bitol-io.github.io/open-data-contract-standard/latest/) — Review ownership, structure and quality obligations.
- **Read · article or guide:** [dbt: Model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) — Distinguish structural guarantees from quality.
- **Read · article or guide:** [dbt: Model versions](https://docs.getdbt.com/docs/mesh/govern/model-versions) — Study compatibility and migration.
- **Read · article or guide:** [Confluent: Data contracts](https://docs.confluent.io/platform/current/schema-registry/fundamentals/data-contracts.html) — Inspect schema, rules and evolution.
- **Read · article or guide:** [dbt: Data tests](https://docs.getdbt.com/docs/build/data-tests) — Define assertions as queries.
- **Read · article or guide:** [dbt: Source freshness](https://docs.getdbt.com/docs/deploy/source-freshness) — Review threshold signals and missing sources.
- **Watch · YouTube:** [Joe Reis: Data contracts with Chad Sanderson](https://www.youtube.com/watch?v=2U4g4YaQDTc) — Discuss accountable quality.
- **Watch · YouTube:** [Confluent: Data contracts for schema management](https://www.youtube.com/watch?v=ZIJB8cs-cJU) — Review compatibility and governance.

## Practice

- Write a contract for an orders dataset including grain, currency and freshness.
- Propose a schema-compatible semantic change and specify migration and notifications.
- Define how publication and consumers respond to a failed quality obligation.

## Readiness check

Defend a contract with machine-checkable evidence, semantic commitments and accountable owners.

## Related topics

- [Feature pipelines, feature stores, and point-in-time correctness](/specialization-paths/machine-learning-engineering-and-mlops/feature-pipelines-and-stores/)
- [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/)
- [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/)
- [Event schemas and schema registries](/technical-foundations/distributed-systems/event-schemas-and-registries/)
- [Data observability and quality incident response](/technical-foundations/databases-and-storage/data-observability/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)
