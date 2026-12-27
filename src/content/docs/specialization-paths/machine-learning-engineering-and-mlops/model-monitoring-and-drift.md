---
title: "Model monitoring, data drift, and delayed labels"
description: "A healthy endpoint can produce degraded predictions when inputs or relationships change."
sidebar:
  order: 19
---

## What it is

Monitor request errors, latency and saturation alongside feature distributions, prediction distributions, data quality and labeled outcome metrics. Covariate drift changes inputs; label shift changes class prevalence; concept drift changes the relation between inputs and targets. Drift is a signal for investigation, not proof of quality loss. Delayed labels require cohort-based evaluation and clear freshness expectations.

## Why it matters

A healthy endpoint can produce degraded predictions when inputs or relationships change.

## What to know

- [ ] Service health versus data and model quality
- [ ] Covariate, label and concept drift
- [ ] Training-serving skew, schema and distribution validation
- [ ] Delayed labels, slice baselines and alert thresholds
- [ ] Triage, ownership, rollback and feedback

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Evaluation, inference serving and observability.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Evidently: Data drift](https://docs.evidentlyai.com/metrics/explainer_drift) — Compare per-feature distribution tests.
- **Read · article or guide:** [Google: Monitoring ML pipelines](https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring) — Connect signals and model health.
- **Read · article or guide:** [Google MLCC: Production ML systems](https://developers.google.com/machine-learning/crash-course/production-ml-systems) — Select validation, testing and monitoring.
- **Read · article or guide:** [Google SRE: Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) — Connect latency, errors, traffic and saturation.
- **Read · article or guide:** [Breck et al.: ML test score](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/) — Use the production readiness rubric.
- **Read · article or guide:** [scikit-learn: Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html) — Select classification or regression metrics.
- **Watch · YouTube:** [Evidently: ML model monitoring](https://www.youtube.com/watch?v=omRqqdlg-HA) — Connect quality and drift.
- **Watch · YouTube:** [PyData: Is my data drifting?](https://www.youtube.com/watch?v=ukWc6mv8ojw) — Inspect operational drift.

## Practice

- Simulate shifted input distributions with unchanged label relationship.
- Compare monitoring a prediction distribution against delayed true error rates.
- Design a runbook for an abrupt schema violation and a gradual score decline.

## Readiness check

Diagnose possible causes of a model-quality alert, distinguish evidence from hypotheses and choose a bounded response.

## Related topics

- [Data observability and quality incident response](/technical-foundations/databases-and-storage/data-observability/)
- [Observability](/specialization-paths/ai-application-and-agent-engineering/observability/)
- [Retraining, feedback loops, and model maintenance](/specialization-paths/machine-learning-engineering-and-mlops/retraining-and-feedback-loops/)
- [Model evaluation, calibration, and decision thresholds](/specialization-paths/machine-learning-engineering-and-mlops/evaluation-and-calibration/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
