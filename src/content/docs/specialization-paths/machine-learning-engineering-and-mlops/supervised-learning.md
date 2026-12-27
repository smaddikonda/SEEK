---
title: "Supervised learning: regression and classification"
description: "Model choice affects interpretability, generalization, data needs and inference cost."
sidebar:
  order: 3
---

## What it is

Supervised learning estimates a relationship between inputs and labeled targets. Regression predicts numeric values; classification predicts classes or class probabilities. Linear models, trees and ensembles handle different structures and trade-offs. Train by minimizing an objective on observed examples, then compare unseen performance against simple baselines rather than relying on training fit.

## Why it matters

Model choice affects interpretability, generalization, data needs and inference cost.

## What to know

- [ ] Features, labels, predictions and loss
- [ ] Regression versus classification and probabilistic output
- [ ] Linear models, trees, ensembles and nearest neighbors
- [ ] Bias-variance trade-off, assumptions and interpretability
- [ ] Baseline comparison, feature availability and inference cost

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Problem framing and probability basics.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google MLCC: Linear regression](https://developers.google.com/machine-learning/crash-course/linear-regression) — Inspect predictions, loss and training.
- **Read · article or guide:** [Google MLCC: Logistic regression](https://developers.google.com/machine-learning/crash-course/logistic-regression) — Interpret probabilistic outputs.
- **Read · article or guide:** [scikit-learn: Decision trees](https://scikit-learn.org/stable/modules/tree.html) — Compare splits and overfitting.
- **Read · article or guide:** [scikit-learn: Ensembles](https://scikit-learn.org/stable/modules/ensemble.html) — Compare bagging and boosting.
- **Read · article or guide:** [scikit-learn: Nearest neighbors](https://scikit-learn.org/stable/modules/neighbors.html) — Compare distance-based models.
- **Read · article or guide:** [scikit-learn: Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html) — Select classification or regression metrics.
- **Watch · YouTube:** [StatQuest: Decision and classification trees](https://www.youtube.com/watch?v=_L39rN6gz7Y) — Trace classification splits.
- **Watch · YouTube:** [StatQuest: Regression trees](https://www.youtube.com/watch?v=g9c66TUylZ4) — Trace numerical predictions.

## Practice

- Train or sketch a linear baseline and a tree model for a synthetic dataset.
- Compare classification and regression versions of a decision and justify the target.
- Evaluate both models on a held-out set and explain differences.

## Readiness check

Select a model family for an unfamiliar problem, explain its assumptions and compare against a baseline.

## Related topics

- [ML problem framing and baselines](/specialization-paths/machine-learning-engineering-and-mlops/problem-framing-and-baselines/)
- [Datasets, splitting, and data leakage](/specialization-paths/machine-learning-engineering-and-mlops/data-splits-and-leakage/)
- [Model training, optimization, and regularization](/specialization-paths/machine-learning-engineering-and-mlops/training-and-regularization/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
