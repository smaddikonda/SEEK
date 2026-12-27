---
title: "Model selection and adaptation"
description: "Training is costly when the real problem is missing context or an unclear task contract."
sidebar:
  order: 42
---

## What it is

Model selection matches capability, modality, cost, deployment, and policy constraints to a task. Prompting, retrieval, and fine-tuning change different parts of the solution; adaptation requires suitable data and held-out evaluation.

## Why it matters

Training is costly when the real problem is missing context or an unclear task contract.

## What to know

- [ ] Hosted versus open-weight models, licenses, and data policy
- [ ] Prompting versus RAG versus supervised fine-tuning
- [ ] LoRA/adapters, training data quality, and leakage
- [ ] Quality/cost/latency evaluation and adaptation rollback

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Model fundamentals and API integration.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all. Some hosted exercises and optional services can incur charges.
- **Start with this · Tutorial:** [Hugging Face: Fine-tuning](https://huggingface.co/docs/transformers/training) — Compare pretraining with supervised task adaptation.
- **Worked guide:** [Hugging Face: Model cards](https://huggingface.co/docs/hub/model-cards) — Read intended uses, limitations, and license metadata.
- **Worked guide:** [Hugging Face PEFT: LoRA](https://huggingface.co/docs/peft/main/en/conceptual_guides/lora) — Read adapter concepts in development docs; verify support in your pinned release.
- **Tutorial:** [Hugging Face TRL: SFT trainer](https://huggingface.co/docs/trl/sft_trainer) — Select dataset formatting and supervised training.
- **Selected guide:** [OpenAI: Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) — Select dataset design and continuous evaluation.
- **Explainer:** [Pinecone: Retrieval-augmented generation](https://www.pinecone.io/learn/retrieval-augmented-generation/) — Start with ingestion, retrieval, and generation.
- **YouTube video:** [Alejandro AO: Fine-tune an open model](https://www.youtube.com/watch?v=HGPTUc7tEq4) — Inspect the worked baseline, dataset, training, and post-training evaluation.
- **YouTube video:** [Anthropic: Prompt engineering deep dive](https://www.youtube.com/watch?v=T9aRN5JkmL8) — Select prompt refinement and practical tips; this is a longer discussion.

## Practice

- Compare two models on the same held-out task set.
- Choose prompting, retrieval, or tuning for three failure categories.
- Plan an adapter experiment with clean splits and a rollback path.

## Readiness check

Defend the smallest intervention that meets task constraints and demonstrate evidence separating adaptation gains from data leakage.

## Related topics

- [Neural networks and transfer learning](/specialization-paths/machine-learning-engineering-and-mlops/neural-networks-and-transfer-learning/)
- [Model fundamentals](/specialization-paths/ai-application-and-agent-engineering/model-fundamentals/)
- [Retrieval-augmented generation (RAG)](/specialization-paths/ai-application-and-agent-engineering/retrieval/)
- [Model changes](/specialization-paths/ai-application-and-agent-engineering/model-changes/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
