---
title: "SQL transformation frameworks and analytics engineering"
description: "Declarative transformations become maintainable software when dependencies, testing and deployment are explicit."
sidebar:
  order: 42
---

## What it is

SQL transformation frameworks organize queries into versioned models, compile declared references into a dependency graph, and materialize results as views, tables or incrementally maintained outputs. Tools such as dbt illustrate this approach. Separate source staging, business transformations and consumption models; distinguish transformation execution from orchestration and storage. Incremental logic must account for late corrections and rebuilds.

## Why it matters

Declarative transformations become maintainable software when dependencies, testing and deployment are explicit.

## What to know

- [ ] Staging, intermediate and consumption model boundaries
- [ ] Declared references, dependency graph and lineage
- [ ] Views, tables, incremental materialization and rebuild
- [ ] Unit tests, data assertions, docs and versioned deployment
- [ ] Late changes, idempotence, backfills and warehouse cost

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** SQL, dimensional modeling and ETL versus ELT.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [dbt: SQL models](https://docs.getdbt.com/docs/build/sql-models) — Study declarative transformations.
- **Read · article or guide:** [dbt: ref function](https://docs.getdbt.com/reference/dbt-jinja-functions/ref) — Trace dependencies between models.
- **Read · article or guide:** [dbt: Materializations](https://docs.getdbt.com/docs/build/materializations) — Compare view, table and incremental choices.
- **Read · article or guide:** [dbt: Incremental models](https://docs.getdbt.com/docs/build/incremental-models) — Consider late updates and rebuilds.
- **Read · article or guide:** [dbt: Data tests](https://docs.getdbt.com/docs/build/data-tests) — Define assertions as queries.
- **Read · article or guide:** [dbt: Unit tests](https://docs.getdbt.com/docs/build/unit-tests) — Review fixture-driven model logic.
- **Watch · YouTube:** [Maven Analytics: dbt for beginners](https://www.youtube.com/watch?v=WwL0EJCnb3c) — Inspect SQL model structure.
- **Watch · YouTube:** [dbt Core crash course — Jie Jenn](https://www.youtube.com/watch?v=toSAAgLUHuk) — Select model dependencies and execution.

## Practice

- Model sales from raw events through staging and a daily business aggregate.
- Compare full rebuild and incremental strategy for late corrections.
- Add assertions and show how a dependency graph identifies affected downstream models.

## Readiness check

Defend model boundaries, materialization and correction strategy for an analytics transformation.

## Related topics

- [ETL versus ELT](/technical-foundations/databases-and-storage/etl-versus-elt/)
- [Pipeline orchestration, dependencies, and backfills](/technical-foundations/databases-and-storage/pipeline-orchestration/)
- [CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/)
- [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)
