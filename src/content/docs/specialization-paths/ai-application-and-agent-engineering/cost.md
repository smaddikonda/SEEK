---
title: "Cost"
description: "A cheaper model call can increase total spend through retries and incorrect work."
sidebar:
  order: 22
---

## Definition

AI cost includes generation, retrieval, infrastructure, tool calls, retries, and human review. Cost per successful task makes optimizations comparable when failure rates or workflow length change.

## Why it matters

A cheaper model call can increase total spend through retries and incorrect work.

## What to know

- [ ] Input, output, cache, and reasoning-token accounting
- [ ] Per-task cost, retries, and unsuccessful runs
- [ ] Batching, model selection, and prompt reduction
- [ ] Budgets, alerts, and quality tradeoffs

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Guide:** [OpenAI: Cost optimization](https://developers.openai.com/api/docs/guides/cost-optimization) — Compare fewer tokens, smaller models, and batching.
- **Worked documentation:** [Anthropic: Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing) — Read asynchronous job handling and results.
- **Worked documentation:** [Anthropic: Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) — Read cache keys, boundaries, and invalidation.
- **Worked guide:** [OpenAI: Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching) — Read exact prefix reuse and usage metrics.
- **Worked article:** [LMSYS: RouteLLM](https://www.lmsys.org/blog/2024-07-01-routellm/) — Read quality/cost curves and routing thresholds.
- **Worked guide:** [OpenAI: Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization) — Select token generation, parallelism, and fewer requests.
- **YouTube video:** [IBM: What is prompt caching?](https://www.youtube.com/watch?v=u57EnkQaUTY) — Compare prefix reuse, latency, and cost.
- **YouTube video:** [IBM: What is LLM inference?](https://www.youtube.com/watch?v=615-yWyS1n0) — Watch prefill, decode, and serving constraints.

## Practice

- Calculate cost per successful task including failed attempts.
- Compare a shorter prompt and smaller model on held-out cases.
- Enforce a workflow spend limit before another call.

## Readiness check

Produce a reproducible cost breakdown and justify an optimization using quality, latency, and total task expense.

## Related topics

[Latency](/specialization-paths/ai-application-and-agent-engineering/latency/) · [Caching](/specialization-paths/ai-application-and-agent-engineering/caching/) · [Routing](/specialization-paths/ai-application-and-agent-engineering/routing/) · [Agent framework selection](/specialization-paths/ai-application-and-agent-engineering/framework-selection/) · [Multi-agent coordination](/specialization-paths/ai-application-and-agent-engineering/multi-agent-coordination/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
