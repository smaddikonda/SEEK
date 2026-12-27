---
title: "Model fundamentals"
description: "A realistic model mental model prevents unsuitable tasks and unsupported trust."
sidebar:
  order: 1
---

## What it is

Language models learn statistical patterns during training and generate continuations during inference. Instruction tuning changes behavior, but neither fluent output nor model scale establishes factual correctness.

## Why it matters

A realistic model mental model prevents unsuitable tasks and unsupported trust.

## What to know

- [ ] Pretraining versus instruction tuning
- [ ] Autoregressive prediction and attention
- [ ] Parameters versus context and external knowledge
- [ ] Capability limits and task-based selection

## Depth and priority

**Depth:** Explain. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all. Some hosted exercises and optional services can incur charges.
- **Start with this · Illustrated lesson:** [3Blue1Brown: Transformers](https://www.3blue1brown.com/lessons/gpt/) — Visual introduction; read embeddings and next-token prediction.
- **Course lesson:** [Hugging Face: How Transformers work](https://huggingface.co/learn/llm-course/en/chapter1/4) — Read language modeling and transfer learning.
- **Worked lesson:** [Hugging Face: Behind the pipeline](https://huggingface.co/learn/llm-course/en/chapter2/2) — Trace preprocessing, inference, and postprocessing.
- **Illustrated lesson:** [3Blue1Brown: Attention](https://www.3blue1brown.com/lessons/attention/) — Follow how context changes token representations.
- **Selected documentation:** [Hugging Face: Generation strategies](https://huggingface.co/docs/transformers/generation_strategies) — Compare greedy decoding, sampling, and beam search.
- **Selected guide:** [OpenAI: Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) — Select dataset design and continuous evaluation.
- **YouTube video:** [3Blue1Brown: Transformers, the tech behind LLMs](https://www.youtube.com/watch?v=wjZofJX0v4M) — Watch the token, embedding, and prediction walkthrough.
- **YouTube video:** [3Blue1Brown: Attention in transformers](https://www.youtube.com/watch?v=eMlx5fFNoYc) — Watch how token representations acquire context.

## Practice

- Trace a prompt through tokens, attention, and next-token prediction.
- Compare a base-model description with an instruction-tuned model card.
- List three tasks requiring external verification.

## Readiness check

Explain why a fluent answer can be wrong, then choose a model using task evidence rather than parameter count.

## Related topics

- [Supervised learning: regression and classification](/specialization-paths/machine-learning-engineering-and-mlops/supervised-learning/)
- [Tokens and context](/specialization-paths/ai-application-and-agent-engineering/tokens-and-context/)
- [Inference](/specialization-paths/ai-application-and-agent-engineering/inference/)
- [Quality measurement](/specialization-paths/ai-application-and-agent-engineering/quality-measurement/)
- [Model selection and adaptation](/specialization-paths/ai-application-and-agent-engineering/model-selection-and-adaptation/)
- [Multimodal applications](/specialization-paths/ai-application-and-agent-engineering/multimodal-applications/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
