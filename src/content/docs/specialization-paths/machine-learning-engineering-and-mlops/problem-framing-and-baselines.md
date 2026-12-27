---
title: "ML problem framing and baselines"
description: "A model is useful only when its predictions improve a real decision over a credible alternative."
sidebar:
  order: 1
---

## What it is

Frame the user decision, available input at prediction time, target outcome, action policy and cost of mistakes. Start with a rule, existing process, or simple statistical baseline. Separate predictive loss from the product outcome; a higher offline score can worsen decisions. Decide when not to use ML and define abstention or fallback.

## Why it matters

A model is useful only when its predictions improve a real decision over a credible alternative.

## What to know

- [ ] Decision, target, prediction horizon and action
- [ ] Heuristics and naive or statistical baselines
- [ ] Data availability, labeling cost and feedback delay
- [ ] Offline metrics versus user or business outcomes
- [ ] Failure cost, fallback and constraints

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Requirements and basic data analysis.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google: ML problem framing](https://developers.google.com/machine-learning/problem-framing/problem-framing) — Distinguish product goal and ML objective.
- **Read · article or guide:** [Google: Rules of machine learning](https://developers.google.com/machine-learning/guides/rules-of-ml) — Start with heuristics, metrics and engineering infrastructure.
- **Read · article or guide:** [Google: ML feasibility](https://developers.google.com/machine-learning/managing-ml-projects/feasibility) — Check data availability and value.
- **Read · article or guide:** [scikit-learn: Dummy estimators](https://scikit-learn.org/stable/modules/model_evaluation.html#dummy-estimators) — Compare against simple baselines.
- **Read · article or guide:** [Breck et al.: ML test score](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/) — Use the production readiness rubric.
- **Read · article or guide:** [Full Stack Deep Learning 2022](https://fullstackdeeplearning.com/course/2022/) — Select the project lifecycle lectures.
- **Watch · YouTube:** [Google: Rules of ML](https://www.youtube.com/watch?v=VfcY0edoSLU) — Select baselines and system design.
- **Watch · YouTube:** [Google: Generalization](https://www.youtube.com/watch?v=TyT8i8YIcwI) — Connect goals and held-out behavior.

## Practice

- Frame a support-ticket prioritization task with a rule-based baseline and measurable success criteria.
- Identify a time-dependent feature unavailable at prediction time.
- Compare two false-positive costs and decide whether ML is justified.

## Readiness check

Defend a problem formulation including baseline, target metric, constraints, foreseeable errors and a non-ML alternative.

## Related topics

- [Requirements clarification](/designing-and-operating-systems/high-level-system-design/requirements-clarification/)
- [Model evaluation, calibration, and decision thresholds](/specialization-paths/machine-learning-engineering-and-mlops/evaluation-and-calibration/)
- [Quality measurement](/specialization-paths/ai-application-and-agent-engineering/quality-measurement/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
