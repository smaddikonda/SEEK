---
title: "Model artifacts, registry, and lineage"
description: "A production prediction must be traceable to the actual approved model, not merely a mutable name."
sidebar:
  order: 12
---

## What it is

A model artifact includes weights or serialized parameters, transformation logic or its version, input/output contract and dependency assumptions. A registry records versions, lineage, validation evidence and approval state; a deployment resolves a specific immutable artifact. Separate mutable promotion aliases from artifact identity, protect access and retain rollback-compatible versions.

## Why it matters

A production prediction must be traceable to the actual approved model, not merely a mutable name.

## What to know

- [ ] Artifact identity, serialization and inference contract
- [ ] Run lineage, dataset versions and evaluation evidence
- [ ] Registry metadata, approval and promotion aliases
- [ ] Artifact integrity, compatibility and rollback
- [ ] Retention, access and reproducible deployment

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Experiment tracking and deployment artifacts.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [MLflow: Model registry](https://mlflow.org/docs/latest/registry/) — Understand versioned models and aliases.
- **Read · article or guide:** [MLflow: Experiment tracking](https://mlflow.org/docs/latest/tracking/) — Trace runs, params, metrics and artifacts.
- **Read · article or guide:** [MLflow: Model signatures](https://mlflow.org/docs/latest/ml/model/signatures/) — Specify inputs and outputs.
- **Read · article or guide:** [PyTorch: Saving and loading models](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html) — Save state and checkpoint metadata.
- **Read · article or guide:** [PyTorch: Reproducibility](https://docs.pytorch.org/docs/stable/notes/randomness.html) — Understand limits of seeds and deterministic operations.
- **Read · article or guide:** [Model cards for model reporting](https://arxiv.org/abs/1810.03993) — Review scope, evaluation and limitations.
- **Watch · YouTube:** [MLflow model versioning and registry](https://www.youtube.com/watch?v=iIiPo4qv97o) — Review the artifact lifecycle.
- **Watch · YouTube:** [Managing the ML lifecycle with MLflow](https://www.youtube.com/watch?v=6uZcWqsZ2L4) — Connect tracking to reproducibility.

## Practice

- Package a toy model with signature, transform version and evaluation manifest.
- Promote a version using an alias while retaining the immutable identifier.
- Trace a suspicious response to the exact artifact and data lineage.

## Readiness check

Show traceable promotion and rollback of an immutable model plus its preprocessing contract.

## Related topics

- [Experiment tracking and reproducibility](/specialization-paths/machine-learning-engineering-and-mlops/experiment-tracking-and-reproducibility/)
- [Dependency and supply-chain risks](/designing-and-operating-systems/security-privacy-and-trust/dependency-and-supply-chain-risks/)
- [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
