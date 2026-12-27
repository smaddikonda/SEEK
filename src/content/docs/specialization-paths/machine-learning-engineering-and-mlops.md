---
title: "Machine learning engineering and MLOps"
description: "Frame, train, evaluate, deploy, and operate predictive models with reproducible evidence and controlled production changes."
sidebar:
  order: 3
---

This track covers **21 topics**. For ML engineers, MLOps engineers and software engineers responsible for learned models. Move from problem framing and credible baselines to training, serving and maintaining models. This is not a statistics textbook or a framework tutorial. Use the AI application track for consuming foundation models, RAG, agents and LLM-specific evaluation.

## Existing foundations

Use these canonical topics and tracks rather than repeating their foundations.

- [Data contracts and producer-consumer ownership](/technical-foundations/databases-and-storage/data-contracts/) — Define versioned input semantics and ownership.
- [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/) — Understand quality dimensions and validation.
- [Distributed systems](/technical-foundations/distributed-systems/) — Reason about partial failure and distributed processing.
- [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/) — Reuse delivery pipelines and artifact safety.
- [Model fundamentals](/specialization-paths/ai-application-and-agent-engineering/model-fundamentals/) — Understand foundation model terminology; distinguish application integration from training.
- [Inference](/specialization-paths/ai-application-and-agent-engineering/inference/) — Explore generative inference where relevant.
- [Privacy engineering and impact assessment](/designing-and-operating-systems/security-privacy-and-trust/privacy-engineering-and-assessment/) — Apply privacy engineering to model data.

## Topic pages

### Learning foundations

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [ML problem framing and baselines](/specialization-paths/machine-learning-engineering-and-mlops/problem-framing-and-baselines/) | Decision, target, prediction horizon and action | Defend | Core |
| [Probability, sampling, and statistical uncertainty](/specialization-paths/machine-learning-engineering-and-mlops/probability-and-statistical-uncertainty/) | Random variables, distributions, expectation and variance | Apply | Core |
| [Supervised learning: regression and classification](/specialization-paths/machine-learning-engineering-and-mlops/supervised-learning/) | Features, labels, predictions and loss | Apply | Core |
| [Unsupervised learning, representation, and anomaly detection](/specialization-paths/machine-learning-engineering-and-mlops/unsupervised-learning/) | Clustering objectives and distance scaling | Apply | Role-dependent |

### Data and model development

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Datasets, splitting, and data leakage](/specialization-paths/machine-learning-engineering-and-mlops/data-splits-and-leakage/) | Train, validation, test and cross-validation roles | Implement | Core |
| [Feature engineering and preprocessing](/specialization-paths/machine-learning-engineering-and-mlops/feature-engineering-and-preprocessing/) | Numeric scaling, bins and categorical encodings | Implement | Core |
| [Model evaluation, calibration, and decision thresholds](/specialization-paths/machine-learning-engineering-and-mlops/evaluation-and-calibration/) | Confusion matrix, precision, recall and PR/ROC curves | Defend | Core |
| [Model training, optimization, and regularization](/specialization-paths/machine-learning-engineering-and-mlops/training-and-regularization/) | Loss, objective, gradients and learning rate | Apply | Core |
| [Neural networks and transfer learning](/specialization-paths/machine-learning-engineering-and-mlops/neural-networks-and-transfer-learning/) | Layers, activation functions and computation graph | Apply | Role-dependent |

### MLOps and training systems

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Experiment tracking and reproducibility](/specialization-paths/machine-learning-engineering-and-mlops/experiment-tracking-and-reproducibility/) | Run identity, parameters, metrics and artifacts | Implement | Core |
| [Feature pipelines, feature stores, and point-in-time correctness](/specialization-paths/machine-learning-engineering-and-mlops/feature-pipelines-and-stores/) | Entity keys, event time and feature windows | Defend | Role-dependent |
| [Model artifacts, registry, and lineage](/specialization-paths/machine-learning-engineering-and-mlops/model-registry-and-lineage/) | Artifact identity, serialization and inference contract | Implement | Core |
| [ML pipelines and continuous training](/specialization-paths/machine-learning-engineering-and-mlops/ml-pipelines-and-continuous-training/) | Data, code, model and configuration changes | Defend | Core |
| [Training infrastructure and distributed training](/specialization-paths/machine-learning-engineering-and-mlops/distributed-training/) | CPU/GPU/accelerator memory and compute constraints | Defend | Role-dependent |

### Serving and production reliability

| Topic | Focus | Depth | Priority |
|---|---|---|---|
| [Model serving: batch, online, streaming, and edge](/specialization-paths/machine-learning-engineering-and-mlops/model-serving-patterns/) | Batch, synchronous, asynchronous and stream serving | Defend | Core |
| [Model optimization, quantization, pruning, and distillation](/specialization-paths/machine-learning-engineering-and-mlops/model-optimization-and-compression/) | Quantization formats and calibration data | Defend | Role-dependent |
| [Inference capacity, batching, and performance](/specialization-paths/machine-learning-engineering-and-mlops/inference-capacity-and-performance/) | End-to-end versus model compute latency | Defend | Role-dependent |
| [Model rollouts, shadow testing, and online experiments](/specialization-paths/machine-learning-engineering-and-mlops/model-rollouts-and-experiments/) | Shadow, canary, blue-green and randomized A/B purposes | Defend | Core |
| [Model monitoring, data drift, and delayed labels](/specialization-paths/machine-learning-engineering-and-mlops/model-monitoring-and-drift/) | Service health versus data and model quality | Defend | Core |
| [Retraining, feedback loops, and model maintenance](/specialization-paths/machine-learning-engineering-and-mlops/retraining-and-feedback-loops/) | Feedback effects, missing labels and selection bias | Defend | Role-dependent |
| [Responsible ML, fairness, privacy, and governance](/specialization-paths/machine-learning-engineering-and-mlops/responsible-ml-and-governance/) | Representativeness, proxy features and disparate error rates | Defend | Core |

## Suggested routes

- **ML engineer:** [ML problem framing and baselines](/specialization-paths/machine-learning-engineering-and-mlops/problem-framing-and-baselines/) → [Supervised learning: regression and classification](/specialization-paths/machine-learning-engineering-and-mlops/supervised-learning/) → [Datasets, splitting, and data leakage](/specialization-paths/machine-learning-engineering-and-mlops/data-splits-and-leakage/) → [Feature engineering and preprocessing](/specialization-paths/machine-learning-engineering-and-mlops/feature-engineering-and-preprocessing/) → [Model evaluation, calibration, and decision thresholds](/specialization-paths/machine-learning-engineering-and-mlops/evaluation-and-calibration/) → [Model training, optimization, and regularization](/specialization-paths/machine-learning-engineering-and-mlops/training-and-regularization/) → [Model serving: batch, online, streaming, and edge](/specialization-paths/machine-learning-engineering-and-mlops/model-serving-patterns/).
- **MLOps engineer:** [Experiment tracking and reproducibility](/specialization-paths/machine-learning-engineering-and-mlops/experiment-tracking-and-reproducibility/) → [Feature pipelines, feature stores, and point-in-time correctness](/specialization-paths/machine-learning-engineering-and-mlops/feature-pipelines-and-stores/) → [Model artifacts, registry, and lineage](/specialization-paths/machine-learning-engineering-and-mlops/model-registry-and-lineage/) → [ML pipelines and continuous training](/specialization-paths/machine-learning-engineering-and-mlops/ml-pipelines-and-continuous-training/) → [Model rollouts, shadow testing, and online experiments](/specialization-paths/machine-learning-engineering-and-mlops/model-rollouts-and-experiments/) → [Model monitoring, data drift, and delayed labels](/specialization-paths/machine-learning-engineering-and-mlops/model-monitoring-and-drift/) → [Retraining, feedback loops, and model maintenance](/specialization-paths/machine-learning-engineering-and-mlops/retraining-and-feedback-loops/).
- **ML systems specialist:** [Neural networks and transfer learning](/specialization-paths/machine-learning-engineering-and-mlops/neural-networks-and-transfer-learning/) → [Training infrastructure and distributed training](/specialization-paths/machine-learning-engineering-and-mlops/distributed-training/) → [Model optimization, quantization, pruning, and distillation](/specialization-paths/machine-learning-engineering-and-mlops/model-optimization-and-compression/) → [Inference capacity, batching, and performance](/specialization-paths/machine-learning-engineering-and-mlops/inference-capacity-and-performance/) → [Responsible ML, fairness, privacy, and governance](/specialization-paths/machine-learning-engineering-and-mlops/responsible-ml-and-governance/).

## Practice approach

Choose a small synthetic or public, appropriately licensed dataset. Frame a decision and baseline, create a time-aware split, train a simple model, log the data and configuration versions, register its artifact, serve it with a fallback, simulate drift and evaluate a controlled replacement. Record uncertainty and total cost, not just accuracy.

## Books for deeper study

| Book | Best use | Access |
|---|---|---|
| [Designing Machine Learning Systems — Chip Huyen](https://huyenchip.com/books/) | Production data, deployment, monitoring and iteration | Paid book |
| [Machine Learning Engineering — Andriy Burkov](https://www.mlebook.com/) | Practical model development and operational lifecycle | Book; sample material |
| [Machine Learning Systems — Vijay Janapa Reddi et al.](https://mlsysbook.ai/) | System design, accelerators, engineering and responsible ML | Free online |
| [Hands-On Machine Learning — Aurélien Géron](https://github.com/ageron/handson-ml3) | Companion exercises for fundamentals and training | Free companion notebooks; paid book |

## Courses and resources across the track

- [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course) — Regression, classification, handling data and generalization.
- [Full Stack Deep Learning](https://fullstackdeeplearning.com/course/2022/) — Select model development, deployment and monitoring lessons.
- [Stanford CS229](https://cs229.stanford.edu/) — Use the notes for probability, supervised and unsupervised learning.
- [Made With ML](https://madewithml.com/) — Follow the focused development and production lifecycle sections.

## Track readiness

Deliver a reproducible model with a credible baseline, leakage-safe evaluation, registered artifact, explicit serving and rollback plan, monitoring, a model card and a retraining decision rule. Explain why the model is better than the simpler alternative.

## Connected tracks

- [AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
- [Databases, storage, and data platforms](/technical-foundations/databases-and-storage/)
- [Distributed systems](/technical-foundations/distributed-systems/)
- [Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
- [Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)
- [Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)
- [Performance and efficiency](/designing-and-operating-systems/performance-and-efficiency/)
- [Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
