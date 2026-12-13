---
title: "Latency"
description: "Streaming can hide waiting without reducing the time needed for a useful outcome."
sidebar:
  order: 21
---

## Definition

AI latency includes queues, retrieval, model prefill, decoding, tools, and orchestration. Time to first token and time to a correct completed result describe different aspects of user experience.

## Why it matters

Streaming can hide waiting without reducing the time needed for a useful outcome.

## What to know

- [ ] TTFT, inter-token latency, and end-to-end percentiles
- [ ] Sequential calls versus safe parallelism
- [ ] Token volume, model choice, and caching
- [ ] Deadlines, cancellation, and quality constraints

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Worked guide:** [OpenAI: Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization) — Select token generation, parallelism, and fewer requests.
- **Selected article:** [Anyscale: LLM inference performance metrics](https://www.anyscale.com/blog/reproducible-performance-metrics-for-llm-inference) — Read metric definitions; ignore historical price comparisons.
- **Worked documentation:** [Anthropic: Streaming messages](https://platform.claude.com/docs/en/build-with-claude/streaming) — Inspect streaming events and error handling.
- **Illustrated guide:** [Hugging Face: Caching](https://huggingface.co/docs/transformers/cache_explanation) — Read prefill, decode, and cache growth.
- **Selected tutorial:** [Hugging Face: Optimizing LLMs for speed and memory](https://huggingface.co/docs/transformers/llm_tutorial_optimization) — Select batching, attention, and quantization sections.
- **Worked documentation:** [Anthropic: Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) — Read cache keys, boundaries, and invalidation.
- **YouTube video:** [IBM: What is LLM inference?](https://www.youtube.com/watch?v=615-yWyS1n0) — Watch prefill, decode, and serving constraints.
- **YouTube video:** [IBM: What is prompt caching?](https://www.youtube.com/watch?v=u57EnkQaUTY) — Compare prefix reuse, latency, and cost.

## Practice

- Measure p50 and p95 by pipeline stage.
- Parallelize independent reads and compare completed-task time.
- Cancel slow work and verify downstream calls stop.

## Readiness check

Identify the dominant latency stage and show a measured improvement without exceeding the accepted quality regression.

## Related topics

[Inference](/specialization-paths/ai-application-and-agent-engineering/inference/) · [Caching](/specialization-paths/ai-application-and-agent-engineering/caching/) · [Routing](/specialization-paths/ai-application-and-agent-engineering/routing/) · [Deployment and agent runtimes](/specialization-paths/ai-application-and-agent-engineering/deployment-and-agent-runtimes/) · [Vector indexing and search](/specialization-paths/ai-application-and-agent-engineering/vector-indexing-and-search/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
