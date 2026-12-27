---
title: "Datasets, splitting, and data leakage"
description: "Leaking future or held-out information produces impressive but invalid evaluation."
sidebar:
  order: 5
---

## What it is

Split data according to how the model will encounter examples in production. Random splits suit independent examples; group splits avoid overlapping entities; chronological splits respect available history. Fit preprocessing only on training data, use validation for choices and reserve a test set for final evaluation. Document labeling, provenance, selection bias and temporal cutoffs.

## Why it matters

Leaking future or held-out information produces impressive but invalid evaluation.

## What to know

- [ ] Train, validation, test and cross-validation roles
- [ ] Group, time and stratified splits
- [ ] Target leakage, duplicates and preprocessing leakage
- [ ] Label provenance, noisy labels, sampling bias and class balance
- [ ] Dataset versions, point-in-time features and held-out access

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Supervised learning and data contracts.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [scikit-learn: Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) — Study leakage and consistent preprocessing.
- **Read · article or guide:** [scikit-learn: Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) — Focus on group and time splits.
- **Read · article or guide:** [Google MLCC: Datasets](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets) — Read train, validation and test roles.
- **Read · article or guide:** [Google MLCC: Datasets, generalization, overfitting](https://developers.google.com/machine-learning/crash-course/overfitting) — Compare split behavior and generalization.
- **Read · article or guide:** [Datasheets for datasets](https://arxiv.org/abs/1803.09010) — Select motivation, composition and collection sections.
- **Read · article or guide:** [scikit-learn: Pipelines and composite estimators](https://scikit-learn.org/stable/modules/compose.html) — Fit transformations inside evaluation.
- **Watch · YouTube:** [Taylor Sparks: Train, validation and test splits](https://www.youtube.com/watch?v=_kp19PIVuXc) — Plan held-out evaluation.
- **Watch · YouTube:** [ML Visually: Splits and leakage](https://www.youtube.com/watch?v=e1lVbh_0H4M) — Distinguish validation from leakage.

## Practice

- Split a dataset containing repeated customers without cross-entity leakage.
- Identify leakage from a post-outcome field and an imputer fit before splitting.
- Write a reproducible split manifest and label-quality checklist.

## Readiness check

Show an evaluation split that reflects deployment, justify boundaries and detect leakage in a flawed pipeline.

## Related topics

- [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/)
- [Feature engineering and preprocessing](/specialization-paths/machine-learning-engineering-and-mlops/feature-engineering-and-preprocessing/)
- [Feature pipelines, feature stores, and point-in-time correctness](/specialization-paths/machine-learning-engineering-and-mlops/feature-pipelines-and-stores/)
- [Evaluation datasets](/specialization-paths/ai-application-and-agent-engineering/evaluation-datasets/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
