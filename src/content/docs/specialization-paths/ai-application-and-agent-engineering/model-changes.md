---
title: "Model changes"
description: "A nominal upgrade can regress tools, refusals, latency, or uncommon user tasks."
sidebar:
  order: 15
---

## What it is

Model changes include upgrades to weights, providers, settings, prompts, or supporting interfaces. Safe adoption treats the application contract and measured behavior as the unit of compatibility.

## Why it matters

A nominal upgrade can regress tools, refusals, latency, or uncommon user tasks.

## What to know

- [ ] Pinned versions and reproducible configurations
- [ ] Regression datasets and behavioral differences
- [ ] Shadow traffic, canaries, and rollback
- [ ] Embedding changes and dependent artifacts

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all. Some hosted exercises and optional services can incur charges.
- **Start with this · Selected guide:** [Anthropic: Migrating to a new model](https://platform.claude.com/docs/en/about-claude/models/migration-guide) — Review behavior changes and migration testing.
- **Selected guide:** [OpenAI: Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) — Select dataset design and continuous evaluation.
- **Worked article:** [Hamel Husain: Your AI product needs evals](https://hamel.dev/blog/posts/evals/) — Start with traces, error analysis, and task criteria.
- **Worked article:** [Hamel Husain: LLM-as-a-judge guide](https://hamel.dev/blog/posts/llm-judge/) — Read expert labels and judge validation.
- **Worked documentation:** [Langfuse: Prompt versioning](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — Track prompt versions and deployment labels.
- **Selected documentation:** [Hugging Face: Generation strategies](https://huggingface.co/docs/transformers/generation_strategies) — Compare greedy decoding, sampling, and beam search.
- **YouTube video:** [Hamel Husain: Instrumenting and evaluating LLMs](https://www.youtube.com/watch?v=SnbGD677_u0) — Select traces, failure review, and evaluation examples.
- **YouTube video:** [Hamel Husain and Shreya Shankar: Evals mistakes](https://www.youtube.com/watch?v=GL0XhAj5LPE) — Watch dataset design and judge-validation mistakes.

## Practice

- Compare two configurations on the same held-out cases.
- Canary a change with quality and latency stop criteria.
- Roll back a prompt and model together using recorded versions.

## Readiness check

Present a migration report that identifies regressions, rollout gates, rollback steps, and untested behavior.

## Related topics

- [Model rollouts, shadow testing, and online experiments](/specialization-paths/machine-learning-engineering-and-mlops/model-rollouts-and-experiments/)
- [Evaluation datasets](/specialization-paths/ai-application-and-agent-engineering/evaluation-datasets/)
- [Quality measurement](/specialization-paths/ai-application-and-agent-engineering/quality-measurement/)
- [Routing](/specialization-paths/ai-application-and-agent-engineering/routing/)
- [Model selection and adaptation](/specialization-paths/ai-application-and-agent-engineering/model-selection-and-adaptation/)
- [Agent framework selection](/specialization-paths/ai-application-and-agent-engineering/framework-selection/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
