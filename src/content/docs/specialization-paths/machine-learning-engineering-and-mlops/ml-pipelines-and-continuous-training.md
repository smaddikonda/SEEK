---
title: "ML pipelines and continuous training"
description: "ML changes with code, data, and trained artifacts; all three need controlled promotion."
sidebar:
  order: 13
---

## What it is

A machine learning pipeline orchestrates ingestion, validation, transformation, training, evaluation and publishing. Stages create versioned artifacts with explicit dependencies and retry semantics. Continuous integration checks code and data contracts; continuous delivery promotes approved artifacts; continuous training reruns training when justified by schedules or data events. Re-training must not automatically imply production promotion.

## Why it matters

ML changes with code, data, and trained artifacts; all three need controlled promotion.

## What to know

- [ ] Data, code, model and configuration changes
- [ ] Pipeline DAG, artifact boundaries and idempotent stages
- [ ] Data validation, training and evaluation gates
- [ ] CI, CD and continuous training trigger differences
- [ ] Reproducibility, retries, backfills and approval

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Data orchestration, CI/CD and model registry.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google Cloud: Continuous delivery and automation in ML](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) — Compare manual, automated and CI/CD pipelines.
- **Read · article or guide:** [MLOps principles](https://ml-ops.org/content/mlops-principles) — Trace versioning, automation and continuous training.
- **Read · article or guide:** [TFX: Understanding pipelines](https://www.tensorflow.org/tfx/guide/understanding_tfx_pipelines) — Trace validation, transformation and training steps.
- **Read · article or guide:** [Airflow: DAG concepts](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html) — Study task dependency and scheduling.
- **Read · article or guide:** [Breck et al.: ML test score](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/) — Use the production readiness rubric.
- **Read · article or guide:** [MLflow: Model registry](https://mlflow.org/docs/latest/registry/) — Understand versioned models and aliases.
- **Watch · YouTube:** [Google Cloud: End-to-end MLOps](https://www.youtube.com/watch?v=1ykDWsnL2LE) — Follow pipeline dependencies.
- **Watch · YouTube:** [Google Cloud: End-to-end MLOps lifecycle](https://www.youtube.com/watch?v=jYkbJDYfWzk) — Connect training and deployment.

## Practice

- Draw a pipeline with versioned inputs, output artifacts and an evaluation gate.
- Simulate a failed training step and restart without publishing a partial model.
- Define a retrain trigger and an independent promotion decision.

## Readiness check

Defend a repeatable ML delivery pipeline with clear trust boundaries and rollback.

## Related topics

- [Pipeline orchestration, dependencies, and backfills](/technical-foundations/databases-and-storage/pipeline-orchestration/)
- [Continuous testing and quality gates](/designing-and-operating-systems/software-testing-and-quality-engineering/continuous-testing-and-quality-gates/)
- [Model artifacts, registry, and lineage](/specialization-paths/machine-learning-engineering-and-mlops/model-registry-and-lineage/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
