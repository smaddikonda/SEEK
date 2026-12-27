---
title: "Model rollouts, shadow testing, and online experiments"
description: "Safe deployment and causal measurement are related but not interchangeable."
sidebar:
  order: 18
---

## What it is

Shadow testing compares a model on copied traffic without changing user decisions. Canary release exposes a small cohort and expands based on operational and quality signals. Randomized A/B tests estimate treatment effects with a defined unit and outcome, subject to interference and selection. Rollout gates must include latency, safety, coverage, delayed labels and rollback.

## Why it matters

Safe deployment and causal measurement are related but not interchangeable.

## What to know

- [ ] Shadow, canary, blue-green and randomized A/B purposes
- [ ] Assignment unit, exposure consistency and interference
- [ ] Guardrails, delayed outcomes and sample size
- [ ] Model and transform compatibility; rollback evidence
- [ ] Experiment interpretation versus operational release success

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Model evaluation, release strategies and statistical uncertainty.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [KServe: Canary rollout strategy](https://kserve.github.io/website/docs/model-serving/predictive-inference/rollout-strategies/canary) — Inspect traffic splitting.
- **Read · article or guide:** [Google SRE workbook: Canarying releases](https://sre.google/workbook/canarying-releases/) — Connect sample, signals and rollback.
- **Read · article or guide:** [scikit-learn: Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html) — Select classification or regression metrics.
- **Read · article or guide:** [Seeing Theory: Frequentist inference](https://seeing-theory.brown.edu/frequentist-inference/index.html) — Visualize confidence intervals and sampling.
- **Read · article or guide:** [SciPy: Bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html) — Inspect resampling confidence intervals.
- **Read · article or guide:** [Breck et al.: ML test score](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/) — Use the production readiness rubric.
- **Watch · YouTube:** [AWS Events: Shadow testing model updates](https://www.youtube.com/watch?v=J1p0DvC-w1Q) — See non-user-visible comparison.
- **Watch · YouTube:** [ML model deployment patterns](https://www.youtube.com/watch?v=3b-WkL1Zn5s) — Contrast shadow, canary and A/B.

## Practice

- Plan shadow evaluation without triggering external actions.
- Define a randomized A/B experiment with outcome, guardrails and assignment key.
- Specify a canary stop rule and rollback for worsening error or latency.

## Readiness check

Distinguish shadow evidence, safe canary rollout and causal experiment evidence; defend a staged release.

## Related topics

- [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/)
- [Probability, sampling, and statistical uncertainty](/specialization-paths/machine-learning-engineering-and-mlops/probability-and-statistical-uncertainty/)
- [Model monitoring, data drift, and delayed labels](/specialization-paths/machine-learning-engineering-and-mlops/model-monitoring-and-drift/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
