---
title: "Neural networks and transfer learning"
description: "Learned representations can reduce feature design effort but introduce compute and validation demands."
sidebar:
  order: 9
---

## What it is

Neural networks compose parameterized layers and nonlinear activations. Backpropagation computes gradients of a loss through the computation graph. Architecture choices reflect input structure, such as convolution for local spatial patterns or attention for interactions. Transfer learning reuses pretrained representations via frozen features or fine-tuning, trading adaptation cost against fit and potential inherited bias.

## Why it matters

Learned representations can reduce feature design effort but introduce compute and validation demands.

## What to know

- [ ] Layers, activation functions and computation graph
- [ ] Forward pass, backpropagation and optimization
- [ ] Architecture families and inductive bias
- [ ] Pretraining, frozen features and fine-tuning
- [ ] Data, compute, licensing and generalization trade-offs

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent for this track. **Prerequisites:** Training, gradients and vector operations.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Google MLCC: Neural networks](https://developers.google.com/machine-learning/crash-course/neural-networks) — Review activations and layers.
- **Read · article or guide:** [PyTorch: Automatic differentiation](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html) — Understand gradient computation.
- **Read · article or guide:** [PyTorch: Optimizing model parameters](https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html) — Trace forward, backward and update steps.
- **Read · article or guide:** [PyTorch: Transfer learning tutorial](https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html) — Compare frozen and fine-tuned features.
- **Read · article or guide:** [PyTorch: Saving and loading models](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html) — Save state and checkpoint metadata.
- **Read · article or guide:** [PyTorch: Reproducibility](https://docs.pytorch.org/docs/stable/notes/randomness.html) — Understand limits of seeds and deterministic operations.
- **Watch · YouTube:** [3Blue1Brown: What is a neural network?](https://www.youtube.com/watch?v=aircAruvnKk) — Trace learned representations.
- **Watch · YouTube:** [3Blue1Brown: Gradient descent](https://www.youtube.com/watch?v=IHZwWFHWa-w) — Follow loss gradients.

## Practice

- Trace a tiny neural-network forward pass and one gradient update.
- Compare feature extraction and fine-tuning on a small synthetic classification task.
- Inspect held-out results for overfit and assess serving cost.

## Readiness check

Explain training and transfer-learning choices for a task, contrasting them with a simpler baseline.

## Related topics

- [Model fundamentals](/specialization-paths/ai-application-and-agent-engineering/model-fundamentals/)
- [Model selection and adaptation](/specialization-paths/ai-application-and-agent-engineering/model-selection-and-adaptation/)
- [Training infrastructure and distributed training](/specialization-paths/machine-learning-engineering-and-mlops/distributed-training/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
