---
title: "Training infrastructure and distributed training"
description: "A larger accelerator fleet may spend more time coordinating than learning."
sidebar:
  order: 14
---

## What it is

Training infrastructure coordinates compute, data loading, storage and checkpoints. Data parallelism processes batches on replicas and synchronizes gradients; model or tensor parallelism divides model computation or parameters; pipeline parallelism stages computation. Scaling depends on communication, memory, input bottlenecks, batch size and failure recovery. Mixed precision can reduce memory and compute cost with numerical trade-offs.

## Why it matters

A larger accelerator fleet may spend more time coordinating than learning.

## What to know

- [ ] CPU/GPU/accelerator memory and compute constraints
- [ ] Data, model/tensor and pipeline parallelism
- [ ] Gradient synchronization, communication and effective batch size
- [ ] Mixed precision, profiling and input bottlenecks
- [ ] Checkpoint recovery, scheduling, utilization and cost

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent for this track. **Prerequisites:** Neural networks, compute and distributed systems.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [PyTorch: Distributed data parallel theory](https://docs.pytorch.org/tutorials/beginner/ddp_series_theory.html) — Trace gradient aggregation.
- **Read · article or guide:** [PyTorch: Multi-GPU DDP](https://docs.pytorch.org/tutorials/beginner/ddp_series_multigpu.html) — Review worker and device setup.
- **Read · article or guide:** [PyTorch: Automatic mixed precision examples](https://docs.pytorch.org/docs/stable/notes/amp_examples.html) — Study scaling and numerical stability.
- **Read · article or guide:** [PyTorch: Profiler recipe](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html) — Diagnose compute and input bottlenecks.
- **Read · article or guide:** [PyTorch: FSDP tutorial](https://docs.pytorch.org/tutorials/intermediate/FSDP_tutorial.html) — Understand sharded parameters and memory.
- **Read · article or guide:** [PyTorch: Saving and loading models](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html) — Save state and checkpoint metadata.
- **Watch · YouTube:** [MIT: Distributed training and gradient compression](https://www.youtube.com/watch?v=oIIy6nmMoeM) — Study communication costs.
- **Watch · YouTube:** [PyTorch: Multi-GPU training with DDP](https://www.youtube.com/watch?v=-LAtx9Q6DA8) — Trace worker execution.

## Practice

- Estimate communication cost of synchronizing gradients across four workers.
- Compare data parallelism and parameter sharding for a memory-constrained model.
- Sketch checkpoint recovery and diagnose a slow data loader.

## Readiness check

Choose a training layout from measured constraints and explain scaling and recovery limits.

## Related topics

- [CPU and memory bottlenecks](/technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks/)
- [Distributed execution and DAGs](/technical-foundations/distributed-systems/distributed-execution-dags/)
- [Model training, optimization, and regularization](/specialization-paths/machine-learning-engineering-and-mlops/training-and-regularization/)
- [Virtual machines, instance types, and machine images](/designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-machines-and-images/)

[Back to Machine learning engineering and MLOps](/specialization-paths/machine-learning-engineering-and-mlops/)
