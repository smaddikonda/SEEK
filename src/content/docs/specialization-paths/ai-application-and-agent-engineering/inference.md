---
title: "Inference"
description: "API integration and self-hosting both require explicit latency and capacity assumptions."
sidebar:
  order: 4
---

## Definition

Inference runs a trained model to produce outputs. Autoregressive serving typically separates prompt processing from iterative token generation, with scheduling, memory, and decoding choices shaping observed behavior.

## Why it matters

API integration and self-hosting both require explicit latency and capacity assumptions.

## What to know

- [ ] Prefill, decode, and KV cache
- [ ] Sampling, temperature, and output limits
- [ ] Batching, concurrency, and memory pressure
- [ ] Streaming, deadlines, and interrupted responses

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Worked lesson:** [Hugging Face: Behind the pipeline](https://huggingface.co/learn/llm-course/en/chapter2/2) — Trace preprocessing, inference, and postprocessing.
- **Selected documentation:** [Hugging Face: Generation strategies](https://huggingface.co/docs/transformers/generation_strategies) — Compare greedy decoding, sampling, and beam search.
- **Illustrated guide:** [Hugging Face: Caching](https://huggingface.co/docs/transformers/cache_explanation) — Read prefill, decode, and cache growth.
- **Selected tutorial:** [Hugging Face: Optimizing LLMs for speed and memory](https://huggingface.co/docs/transformers/llm_tutorial_optimization) — Select batching, attention, and quantization sections.
- **Worked guide:** [OpenAI: Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization) — Select token generation, parallelism, and fewer requests.
- **Selected article:** [Anyscale: LLM inference performance metrics](https://www.anyscale.com/blog/reproducible-performance-metrics-for-llm-inference) — Read metric definitions; ignore historical price comparisons.
- **YouTube video:** [IBM: What is LLM inference?](https://www.youtube.com/watch?v=615-yWyS1n0) — Watch prefill, decode, and serving constraints.
- **YouTube video:** [3Blue1Brown: Transformers, the tech behind LLMs](https://www.youtube.com/watch?v=wjZofJX0v4M) — Watch the token, embedding, and prediction walkthrough.

## Practice

- Compare greedy decoding with sampling on the same task.
- Measure time to first token and completion latency separately.
- Cancel a streaming request and account for partial output.

## Readiness check

Explain an inference trace and identify whether prompt processing, generation, queuing, or application work dominates latency.

## Related topics

[Tokens and context](/specialization-paths/ai-application-and-agent-engineering/tokens-and-context/) · [Latency](/specialization-paths/ai-application-and-agent-engineering/latency/) · [Cost](/specialization-paths/ai-application-and-agent-engineering/cost/) · [Model selection and adaptation](/specialization-paths/ai-application-and-agent-engineering/model-selection-and-adaptation/) · [Deployment and agent runtimes](/specialization-paths/ai-application-and-agent-engineering/deployment-and-agent-runtimes/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
