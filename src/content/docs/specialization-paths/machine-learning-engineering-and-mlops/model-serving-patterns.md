---
title: "Model serving: batch, online, streaming, and edge"
description: "Inference placement determines freshness, latency, cost and failure behavior."
sidebar:
  order: 15
---

## What it is

Batch inference computes predictions ahead of use; online serving evaluates per request; streaming inference reacts to events; edge inference runs on a client or device. Each requires compatible preprocessing, model versions, input contracts and a safe fallback. Decide based on freshness, latency, connectivity, workload variability, cost and data boundary rather than deployment fashion.

## Why it matters

Inference placement determines freshness, latency, cost and failure behavior.

## What to know

- [ ] Batch, synchronous, asynchronous and stream serving
- [ ] On-device versus server compute and privacy
- [ ] Model version, signature and preprocessing parity
- [ ] Fallbacks, caching, retries and idempotence
- [ ] Capacity, freshness, latency and cost trade-offs

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** API design, models and registry.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Full Stack Deep Learning: deployment](https://fullstackdeeplearning.com/course/2022/lecture-5-deployment/) — Compare model deployment patterns.
- **Read · article or guide:** [TensorFlow Serving: architecture](https://www.tensorflow.org/tfx/serving/architecture) — Identify servables, versions and managers.
- **Read · article or guide:** [MLflow: Model signatures](https://mlflow.org/docs/latest/ml/model/signatures/) — Specify inputs and outputs.
- **Read · article or guide:** [Google Cloud: Continuous delivery and automation in ML](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) — Compare manual, automated and CI/CD pipelines.
- **Read · article or guide:** [Triton: Model optimization](https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/optimization.html) — Explore concurrency, batching and measurements.
- **Read · article or guide:** [MLOps principles](https://ml-ops.org/content/mlops-principles) — Trace versioning, automation and continuous training.
- **Watch · YouTube:** [Full Stack Deep Learning: Deploying ML models](https://www.youtube.com/watch?v=jFflwpx4iK0) — Compare deployment alternatives.
- **Watch · YouTube:** [Google Cloud: Getting predictions](https://www.youtube.com/watch?v=-9fU1xwBQYU) — Compare prediction modes.

## Practice

- Compare daily batch scoring and request-time inference for fraud review.
- Design an offline device classifier with a fallback and versioned updates.
- Draw request validation, preprocessing, model execution and result handling.

## Readiness check

Choose an inference mode using explicit latency, freshness, resource and quality assumptions.

## Related topics

- [Inference](/specialization-paths/ai-application-and-agent-engineering/inference/)
- [Synchronous versus asynchronous workflows](/designing-and-operating-systems/high-level-system-design/synchronous-versus-asynchronous-workflows/)
- [Inference capacity, batching, and performance](/specialization-paths/machine-learning-engineering-and-mlops/inference-capacity-and-performance/)
- [Device APIs, sensors, and on-device inference](/specialization-paths/mobile-application-engineering/on-device-ml-and-device-capabilities/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
