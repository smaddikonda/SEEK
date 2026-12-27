---
title: "Semantic layers and consistent metrics"
description: "A shared metric definition prevents seemingly identical reports from measuring different things."
sidebar:
  order: 45
---

## What it is

A semantic layer defines reusable business entities, dimensions, measures, metrics and join relationships above physical datasets. Query compilation or governed views apply consistent metric logic across tools. Correctness depends on grain, time semantics, filters, aggregation rules and join cardinality. A ratio usually aggregates numerator and denominator separately rather than averaging row-level ratios. Ownership and versioning handle changing definitions.

## Why it matters

A shared metric definition prevents seemingly identical reports from measuring different things.

## What to know

- [ ] Grain, entities, dimensions, measures and named metrics
- [ ] Additive, semi-additive and non-additive measures
- [ ] Join cardinality, fanout and distinct counts
- [ ] Metric filters, time grains, ratios and snapshot semantics
- [ ] Definition ownership, lineage, access and version changes

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Dimensional modeling, SQL joins and data contracts.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Kimball: Dimensional modeling techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) — Review grain and conformed dimensions.
- **Read · article or guide:** [dbt: Semantic layer architecture](https://docs.getdbt.com/docs/use-dbt-semantic-layer/sl-architecture) — Trace metric definition and query compilation.
- **Read · article or guide:** [dbt: Build your metrics](https://docs.getdbt.com/docs/build/build-metrics-intro) — Compare simple, derived and ratio metrics.
- **Read · article or guide:** [dbt: Semantic models](https://docs.getdbt.com/docs/build/semantic-models) — Connect entities, measures and dimensions.
- **Read · article or guide:** [Cube: Measures](https://cube.dev/docs/product/data-modeling/concepts/measures) — Compare metric types and aggregation.
- **Read · article or guide:** [dbt: Model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) — Distinguish structural guarantees from quality.
- **Watch · YouTube:** [dbt Labs: Hands-on semantic layer](https://www.youtube.com/watch?v=_nM0kp0EMdE) — Observe metrics compiled to queries.
- **Watch · YouTube:** [Semantic layer workshop](https://www.youtube.com/watch?v=3YXqY1lbTFI) — Review metric definitions and dimensions.

## Practice

- Define revenue and conversion rate across daily and monthly grains; validate aggregation.
- Show how a one-to-many join inflates a measure and correct it.
- Publish a versioned metric definition with a migration plan and reconciliation examples.

## Readiness check

Explain why two dashboards disagree and produce a canonical metric with explicit grain and aggregation.

## Related topics

- [Fact tables, dimensions, and slowly changing dimensions](/technical-foundations/databases-and-storage/dimensional-modeling/)
- [Data warehouses](/technical-foundations/databases-and-storage/data-warehouses/)
- [SQL transformation frameworks and analytics engineering](/technical-foundations/databases-and-storage/sql-transformation-frameworks/)
- [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)
