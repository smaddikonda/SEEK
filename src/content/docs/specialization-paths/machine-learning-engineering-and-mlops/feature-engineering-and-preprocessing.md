---
title: "Feature engineering and preprocessing"
description: "Training and serving must apply compatible representations to inputs available at decision time."
sidebar:
  order: 6
---

## What it is

Features transform raw values into a model-ready representation. Scale numeric values, encode categories, define missing-value handling, and construct temporal aggregates deliberately. Fit transformations on training data only and version them with the model. Use domain knowledge and ablation to establish whether a feature adds useful predictive signal, at acceptable cost and privacy risk.

## Why it matters

Training and serving must apply compatible representations to inputs available at decision time.

## What to know

- [ ] Numeric scaling, bins and categorical encodings
- [ ] Missingness, unknown categories and outliers
- [ ] Feature windows, lookback boundaries and availability
- [ ] Fit versus transform; pipelines and schema contracts
- [ ] Ablation, serving parity and sensitive proxy variables

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Data modeling and splits.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [scikit-learn: Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html) — Compare scaling and categorical encoding.
- **Read · article or guide:** [scikit-learn: Imputation](https://scikit-learn.org/stable/modules/impute.html) — Design missing-value handling.
- **Read · article or guide:** [scikit-learn: Pipelines and composite estimators](https://scikit-learn.org/stable/modules/compose.html) — Fit transformations inside evaluation.
- **Read · article or guide:** [Google MLCC: Numerical data](https://developers.google.com/machine-learning/crash-course/numerical-data) — Select normalization and bins.
- **Read · article or guide:** [Google MLCC: Categorical data](https://developers.google.com/machine-learning/crash-course/categorical-data) — Compare encodings and vocabulary.
- **Read · article or guide:** [scikit-learn: Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) — Study leakage and consistent preprocessing.
- **Watch · YouTube:** [Google: How to train ML models](https://www.youtube.com/watch?v=fMTr7-ultb8) — Select data preparation.
- **Watch · YouTube:** [Greg Hogg: Feature engineering techniques](https://www.youtube.com/watch?v=GduT2ZCc26E) — Compare feature transformations.

## Practice

- Build a pipeline with separate training fit and serving transform.
- Compare a feature with and without a temporal aggregate using held-out examples.
- Test an unknown category and missing input against the serving contract.

## Readiness check

Demonstrate a reproducible transform and explain how leakage, unseen values and training-serving skew are prevented.

## Related topics

- [Datasets, splitting, and data leakage](/specialization-paths/machine-learning-engineering-and-mlops/data-splits-and-leakage/)
- [Feature pipelines, feature stores, and point-in-time correctness](/specialization-paths/machine-learning-engineering-and-mlops/feature-pipelines-and-stores/)
- [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
