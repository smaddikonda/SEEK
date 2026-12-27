---
title: "Data observability and quality incident response"
description: "A successful job can publish silently incorrect, stale or incomplete data."
sidebar:
  order: 44
---

## What it is

Data observability combines pipeline telemetry, dataset measurements and lineage to detect and explain issues affecting consumers. Monitor freshness, volume, distribution, schema, completeness and business reconciliation against meaningful baselines. Trace anomalies to upstream runs or changes and assess blast radius. Quality assertions check known expectations; observability also reveals unexpected deviations. Alert thresholds require seasonality, ownership and actionability.

## Why it matters

A successful job can publish silently incorrect, stale or incomplete data.

## What to know

- [ ] Dataset signals versus infrastructure and job health
- [ ] Freshness, volume, distributions, schema and business invariants
- [ ] Baselines, expected quiet periods and false positives
- [ ] Run and dataset lineage, impact analysis and ownership
- [ ] Quarantine, correction, backfill and verified recovery

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Data quality, lineage and pipeline operations.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google SRE workbook: Data processing pipelines](https://sre.google/workbook/data-processing/) — Select freshness, correctness and recovery.
- **Read · article or guide:** [OpenLineage: Object model](https://openlineage.io/docs/spec/object-model/) — Trace job, run and dataset events.
- **Read · article or guide:** [Great Expectations: Expectations overview](https://docs.greatexpectations.io/docs/core/define_expectations/) — Define measurable assertions.
- **Read · article or guide:** [dbt: Source freshness](https://docs.getdbt.com/docs/deploy/source-freshness) — Review threshold signals and missing sources.
- **Read · article or guide:** [dbt: Data tests](https://docs.getdbt.com/docs/build/data-tests) — Define assertions as queries.
- **Read · article or guide:** [dbt: Model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) — Distinguish structural guarantees from quality.
- **Watch · YouTube:** [Astronomer: Netflix data observability](https://www.youtube.com/watch?v=NfnYcbksV2Y) — Connect evidence across pipelines.
- **Watch · YouTube:** [DataTalksClub: Data observability](https://www.youtube.com/watch?v=TrMG1SOqZkQ) — Review quality and incident signals.

## Practice

- Simulate a green pipeline that publishes duplicate rows; design a detection and reconciliation check.
- Trace an upstream schema change to two affected downstream reports using lineage.
- Create an incident runbook for a stale dataset, including backfill and consumer communication.

## Readiness check

Diagnose a synthetic quality incident with signal, lineage, blast radius and recovery evidence.

## Related topics

- [Model monitoring, data drift, and delayed labels](/specialization-paths/machine-learning-engineering-and-mlops/model-monitoring-and-drift/)
- [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/)
- [Freshness, completeness, and cost](/technical-foundations/databases-and-storage/data-platform-operations/)
- [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/)
- [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/)

[Back to Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)
