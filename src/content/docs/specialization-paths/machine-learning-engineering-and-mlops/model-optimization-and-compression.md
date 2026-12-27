---
title: "Model optimization, quantization, pruning, and distillation"
description: "Smaller models do not automatically yield faster or equally reliable inference."
sidebar:
  order: 16
---

## What it is

Quantization represents weights or activations with lower precision; pruning removes parameters or structures; distillation trains a smaller student using a teacher. Graph optimizations can fuse operations. Each changes memory, supported hardware, runtime and quality. Benchmark representative inputs and measure slice accuracy and numerical behavior before release.

## Why it matters

Smaller models do not automatically yield faster or equally reliable inference.

## What to know

- [ ] Quantization formats and calibration data
- [ ] Unstructured versus structured pruning
- [ ] Teacher-student distillation and task loss
- [ ] Graph fusion, hardware and runtime constraints
- [ ] Quality, accuracy by slice, size, energy and latency measurements

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent for this track. **Prerequisites:** Neural networks and model evaluation.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [ONNX Runtime: Quantization](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html) — Compare static and dynamic quantization.
- **Read · article or guide:** [ONNX Runtime: Graph optimizations](https://onnxruntime.ai/docs/performance/model-optimizations/graph-optimizations.html) — Understand fusion and hardware compatibility.
- **Read · article or guide:** [PyTorch: Knowledge distillation](https://docs.pytorch.org/tutorials/beginner/knowledge_distillation_tutorial.html) — Compare teacher and student.
- **Read · article or guide:** [PyTorch: Pruning tutorial](https://docs.pytorch.org/tutorials/intermediate/pruning_tutorial.html) — Distinguish sparsity and measured acceleration.
- **Read · article or guide:** [PyTorch: Automatic mixed precision examples](https://docs.pytorch.org/docs/stable/notes/amp_examples.html) — Study scaling and numerical stability.
- **Read · article or guide:** [Triton: Model optimization](https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/optimization.html) — Explore concurrency, batching and measurements.
- **Watch · YouTube:** [IIT Delhi: Quantization, pruning, distillation](https://www.youtube.com/watch?v=Kx5x3HYBDls) — Compare compression mechanisms.
- **Watch · YouTube:** [Serokell: Neural network compression](https://www.youtube.com/watch?v=KSMthCYkZnA) — Explore quality and efficiency.

## Practice

- Compare a baseline and quantized model for size, throughput and rare-case quality.
- Explain why unstructured zeros may not speed a dense kernel.
- Record target device and model runtime with an acceptance budget.

## Readiness check

Defend optimization choices using end-to-end measurements and quality regressions, not model size alone.

## Related topics

- [Neural networks and transfer learning](/specialization-paths/machine-learning-engineering-and-mlops/neural-networks-and-transfer-learning/)
- [Inference capacity, batching, and performance](/specialization-paths/machine-learning-engineering-and-mlops/inference-capacity-and-performance/)
- [Device APIs, sensors, and on-device inference](/specialization-paths/mobile-application-engineering/on-device-ml-and-device-capabilities/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
