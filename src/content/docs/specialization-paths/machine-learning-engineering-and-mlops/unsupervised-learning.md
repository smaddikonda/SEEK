---
title: "Unsupervised learning, representation, and anomaly detection"
description: "Finding structure without labels requires validating whether the structure is useful."
sidebar:
  order: 4
---

## What it is

Unsupervised learning explores similarities or distributions without explicit target labels. Clustering groups examples; dimension reduction preserves useful structure in fewer dimensions; anomaly detection identifies unusual observations relative to a reference. Results depend strongly on feature scales, distance, assumptions and expected contamination. An outlier is not necessarily a fault.

## Why it matters

Finding structure without labels requires validating whether the structure is useful.

## What to know

- [ ] Clustering objectives and distance scaling
- [ ] K-means, density-based and mixture approaches
- [ ] Dimension reduction and interpretation limits
- [ ] Novelty versus outlier detection and false alerts
- [ ] Validation using stability, domain evidence and downstream outcomes

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent for this track. **Prerequisites:** Distance measures and basic statistics.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [scikit-learn: Clustering](https://scikit-learn.org/stable/modules/clustering.html) — Compare K-means, density and validation.
- **Read · article or guide:** [scikit-learn: Novelty and outlier detection](https://scikit-learn.org/stable/modules/outlier_detection.html) — Distinguish novelty and outlier tasks.
- **Read · article or guide:** [scikit-learn: Decomposing signals](https://scikit-learn.org/stable/modules/decomposition.html) — Read PCA and dimension reduction.
- **Read · article or guide:** [Google: Clustering](https://developers.google.com/machine-learning/clustering) — Use the similarity and clustering concepts.
- **Read · article or guide:** [scikit-learn: Preprocessing data](https://scikit-learn.org/stable/modules/preprocessing.html) — Compare scaling and categorical encoding.
- **Read · article or guide:** [scikit-learn: Metrics and scoring](https://scikit-learn.org/stable/modules/model_evaluation.html) — Select classification or regression metrics.
- **Watch · YouTube:** [StatQuest: K-means clustering](https://www.youtube.com/watch?v=4b5d3muPQmA) — Explain centroid updates.
- **Watch · YouTube:** [StatQuest: DBSCAN](https://www.youtube.com/watch?v=RDZUdRSDOok) — Compare density-based clustering.

## Practice

- Cluster a synthetic dataset before and after rescaling a dominant feature.
- Compare unusual observations to actual labeled failures and inspect false alerts.
- Explain why two useful clusterings may differ.

## Readiness check

Choose a method and defensible validation for an unlabeled problem without treating discovered groups as ground truth.

## Related topics

- [Feature engineering and preprocessing](/specialization-paths/machine-learning-engineering-and-mlops/feature-engineering-and-preprocessing/)
- [Datasets, splitting, and data leakage](/specialization-paths/machine-learning-engineering-and-mlops/data-splits-and-leakage/)
- [Model monitoring, data drift, and delayed labels](/specialization-paths/machine-learning-engineering-and-mlops/model-monitoring-and-drift/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
