---
title: "Retraining, feedback loops, and model maintenance"
description: "A model can change the data that later trains it, creating self-reinforcing errors."
sidebar:
  order: 20
---

## What it is

Production predictions influence exposure, actions and observed labels. This can create selection bias and feedback loops; missing counterfactual labels complicate comparison. Retraining can respond to distribution changes, new data or changed objectives, but needs point-in-time validation and independently controlled promotion. Maintain champion/challenger evidence, rollback, decommissioning and owner accountability.

## Why it matters

A model can change the data that later trains it, creating self-reinforcing errors.

## What to know

- [ ] Feedback effects, missing labels and selection bias
- [ ] Scheduled, event-triggered and manual retraining
- [ ] Dataset and objective change tracking
- [ ] Champion/challenger, holdout and quality gates
- [ ] Rollback, retirement, cost and operational ownership

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent for this track. **Prerequisites:** Monitoring, data quality and training pipelines.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Sculley et al.: Hidden technical debt in ML systems](https://research.google/pubs/hidden-technical-debt-in-machine-learning-systems/) — Read glue code, feedback loops and dependencies.
- **Read · article or guide:** [Google: Rules of machine learning](https://developers.google.com/machine-learning/guides/rules-of-ml) — Start with heuristics, metrics and engineering infrastructure.
- **Read · article or guide:** [Google Cloud: Continuous delivery and automation in ML](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) — Compare manual, automated and CI/CD pipelines.
- **Read · article or guide:** [Model cards for model reporting](https://arxiv.org/abs/1810.03993) — Review scope, evaluation and limitations.
- **Read · article or guide:** [Breck et al.: ML test score](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/) — Use the production readiness rubric.
- **Read · article or guide:** [Evidently: Data drift](https://docs.evidentlyai.com/metrics/explainer_drift) — Compare per-feature distribution tests.
- **Watch · YouTube:** [D. Sculley: ML, technical debt and you](https://www.youtube.com/watch?v=V18AsBIHlWs) — Discuss feedback loops.
- **Watch · YouTube:** [Stanford MLSys: MLOps system design](https://www.youtube.com/watch?v=7XCsi64HLQ8) — Review lifecycle engineering.

## Practice

- Model how a recommendation system changes future observation of clicks.
- Design a drift investigation and retrain trigger that does not auto-promote.
- Define evidence to retire a stale model safely.

## Readiness check

Explain why retraining may amplify bias and design a controlled maintenance loop with independent evaluation.

## Related topics

- [ML pipelines and continuous training](/specialization-paths/machine-learning-engineering-and-mlops/ml-pipelines-and-continuous-training/)
- [Model monitoring, data drift, and delayed labels](/specialization-paths/machine-learning-engineering-and-mlops/model-monitoring-and-drift/)
- [Model rollouts, shadow testing, and online experiments](/specialization-paths/machine-learning-engineering-and-mlops/model-rollouts-and-experiments/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
