---
title: "Model evaluation, calibration, and decision thresholds"
description: "Prediction quality and decision quality are distinct; one aggregate score can hide costly errors."
sidebar:
  order: 7
---

## What it is

Choose metrics that match the task, class balance and error cost. Accuracy may reward majority prediction; precision and recall quantify different errors; ROC and PR curves compare ranking across thresholds. Calibrated probabilities match observed frequencies under stated conditions. Tune action thresholds against validation data, examine slices and uncertainty, then evaluate on untouched data.

## Why it matters

Prediction quality and decision quality are distinct; one aggregate score can hide costly errors.

## What to know

- [ ] Confusion matrix, precision, recall and PR/ROC curves
- [ ] Regression errors and scale sensitivity
- [ ] Probability calibration and reliability diagrams
- [ ] Thresholds, abstention and asymmetric costs
- [ ] Slice metrics, uncertainty and holdout discipline

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Supervised learning and data splits.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google MLCC: Classification](https://developers.google.com/machine-learning/crash-course/classification) — Study confusion matrix, precision and recall.
- **Read · article or guide:** [scikit-learn: Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html) — Select classification or regression metrics.
- **Read · article or guide:** [scikit-learn: Decision threshold tuning](https://scikit-learn.org/stable/modules/classification_threshold.html) — Separate prediction from decision.
- **Read · article or guide:** [scikit-learn: Probability calibration](https://scikit-learn.org/stable/modules/calibration.html) — Read reliability curves and calibration methods.
- **Read · article or guide:** [scikit-learn: Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) — Focus on group and time splits.
- **Read · article or guide:** [SciPy: Bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html) — Inspect resampling confidence intervals.
- **Watch · YouTube:** [StatQuest: Confusion matrix](https://www.youtube.com/watch?v=Kdsp6soqA7o) — Interpret classification counts.
- **Watch · YouTube:** [StatQuest: ROC and AUC](https://www.youtube.com/watch?v=4jRBRDbJemM) — Compare sensitivity and false positives.

## Practice

- Compute a confusion matrix under two thresholds on imbalanced data.
- Compare ranking and probability calibration of two classifiers.
- Choose a threshold for a hypothetical review queue with limited capacity and document uncertainty.

## Readiness check

Defend a release using relevant metrics, slice evidence and a decision threshold tied to costs.

## Related topics

- [Probability, sampling, and statistical uncertainty](/specialization-paths/machine-learning-engineering-and-mlops/probability-and-statistical-uncertainty/)
- [ML problem framing and baselines](/specialization-paths/machine-learning-engineering-and-mlops/problem-framing-and-baselines/)
- [Quality measurement](/specialization-paths/ai-application-and-agent-engineering/quality-measurement/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
