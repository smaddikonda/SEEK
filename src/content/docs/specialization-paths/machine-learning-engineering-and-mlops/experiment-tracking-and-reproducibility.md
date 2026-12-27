---
title: "Experiment tracking and reproducibility"
description: "An unexplained score cannot be trusted or reproduced by another engineer."
sidebar:
  order: 10
---

## What it is

An experiment record binds code, configuration, dataset versions, splits, environment, metrics and artifacts to a run. Track lineage from training to evaluation and preserve useful failures. Random seeds aid reproduction but do not guarantee identical hardware or library behavior. Separate comparable experiment runs from approved release artifacts.

## Why it matters

An unexplained score cannot be trusted or reproduced by another engineer.

## What to know

- [ ] Run identity, parameters, metrics and artifacts
- [ ] Dataset, split, code and dependency versions
- [ ] Seed and execution nondeterminism
- [ ] Comparable evaluation contracts and run selection
- [ ] Access controls, artifact retention and reproducibility evidence

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Model training and version control.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [MLflow: Experiment tracking](https://mlflow.org/docs/latest/tracking/) — Trace runs, params, metrics and artifacts.
- **Read · article or guide:** [PyTorch: Reproducibility](https://docs.pytorch.org/docs/stable/notes/randomness.html) — Understand limits of seeds and deterministic operations.
- **Read · article or guide:** [PyTorch: Saving and loading models](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html) — Save state and checkpoint metadata.
- **Read · article or guide:** [Datasheets for datasets](https://arxiv.org/abs/1803.09010) — Select motivation, composition and collection sections.
- **Read · article or guide:** [MLOps principles](https://ml-ops.org/content/mlops-principles) — Trace versioning, automation and continuous training.
- **Read · article or guide:** [Breck et al.: ML test score](https://research.google/pubs/the-ml-test-score-a-rubric-for-ml-production-readiness-and-technical-debt-reduction/) — Use the production readiness rubric.
- **Watch · YouTube:** [MLflow experiment tracking walkthrough](https://www.youtube.com/watch?v=RnYa3QsXRAc) — See a run and its artifacts.
- **Watch · YouTube:** [Managing the ML lifecycle with MLflow](https://www.youtube.com/watch?v=6uZcWqsZ2L4) — Connect tracking to reproducibility.

## Practice

- Record two experiments differing in one parameter and compare the same held-out metrics.
- Re-run a previous result from its versioned data and configuration.
- Explain remaining nondeterminism and what reproducibility level is sufficient.

## Readiness check

Reproduce a meaningful run from a recorded contract and explain exactly which evidence differs.

## Related topics

- [Model artifacts, registry, and lineage](/specialization-paths/machine-learning-engineering-and-mlops/model-registry-and-lineage/)
- [Datasets, splitting, and data leakage](/specialization-paths/machine-learning-engineering-and-mlops/data-splits-and-leakage/)
- [Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
