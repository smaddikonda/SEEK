---
title: "Feature pipelines, feature stores, and point-in-time correctness"
description: "Shared features are only valuable if training and serving use consistent, historically available values."
sidebar:
  order: 11
---

## What it is

A feature pipeline computes versioned attributes from source data. Offline storage supports historical training retrieval; an online store supports low-latency lookup. Point-in-time joins retrieve information available as of the prediction cutoff, preventing future leakage. Manage entity keys, feature freshness, transformations, backfills, skew and access. A separate feature store is optional.

## Why it matters

Shared features are only valuable if training and serving use consistent, historically available values.

## What to know

- [ ] Entity keys, event time and feature windows
- [ ] Offline historical retrieval versus online lookup
- [ ] Point-in-time joins and late-arriving records
- [ ] Freshness, materialization and training-serving parity
- [ ] Versioning, reuse, governance and operational cost

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent for this track. **Prerequisites:** Feature engineering, data pipelines and event time.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Feast: Point-in-time joins](https://docs.feast.dev/getting-started/concepts/point-in-time-joins) — Inspect event-time correctness.
- **Read · article or guide:** [Feast: Feature retrieval](https://docs.feast.dev/getting-started/concepts/feature-retrieval) — Distinguish historic and online retrieval.
- **Read · article or guide:** [Feast: Quickstart](https://docs.feast.dev/getting-started/quickstart) — Try a small local feature pipeline.
- **Read · article or guide:** [TFX: Understanding pipelines](https://www.tensorflow.org/tfx/guide/understanding_tfx_pipelines) — Trace validation, transformation and training steps.
- **Read · article or guide:** [Google MLCC: Datasets](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets) — Read train, validation and test roles.
- **Read · article or guide:** [Google Cloud: Continuous delivery and automation in ML](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) — Compare manual, automated and CI/CD pipelines.
- **Watch · YouTube:** [Hasgeek: Feast feature store](https://www.youtube.com/watch?v=DaNv-Wf1MBA) — Discuss training and serving features.
- **Watch · YouTube:** [Alexander Sergeenko: Feature store guide](https://www.youtube.com/watch?v=0InBN_a4cQQ) — Compare online and offline use.

## Practice

- Join customer features to historical predictions with explicit timestamps.
- Compare stale online values against equivalent offline features and alert on skew.
- Choose whether a shared feature store is justified for two models.

## Readiness check

Defend an offline/online feature design with correctness, freshness, latency and lineage evidence.

## Related topics

- [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/)
- [CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/)
- [Event time, windows, watermarks, and late data](/technical-foundations/distributed-systems/event-time-and-watermarks/)
- [Feature engineering and preprocessing](/specialization-paths/machine-learning-engineering-and-mlops/feature-engineering-and-preprocessing/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
