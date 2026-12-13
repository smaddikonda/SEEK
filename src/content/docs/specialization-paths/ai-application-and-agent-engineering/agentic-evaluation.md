---
title: "Agentic evaluation"
description: "Agents can claim completion after incorrect tool calls or failed external effects."
sidebar:
  order: 31
---

## Definition

Agentic evaluation measures whether a tool-using system accomplishes a task within constraints. Evaluate final environment outcomes, execution trajectories, multi-turn behavior, and safety separately; a plausible final message does not establish success.

## Why it matters

Agents can claim completion after incorrect tool calls or failed external effects.

## What to know

- [ ] Environment outcomes, valid alternative trajectories, tool-level and session-level checks
- [ ] Executable assertions, simulators, and sandboxed environments
- [ ] Repeated trials, pass-at-k (one success) versus pass-to-the-k (all trials succeed)
- [ ] Judge calibration, safety violations, and regression slices

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Evaluation datasets, tool calling, and workflow orchestration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Article:** [Anthropic: Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) — Select outcomes, trajectories, and repeated trials.
- **Worked guide:** [Strands Evals: How evaluation works](https://strandsagents.com/docs/user-guide/evals-sdk/how-evaluation-works/) — Read cases, tasks, evaluators, and simulators.
- **Worked guide:** [Strands Evals: Evaluators](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/) — Select tool-use, task-success, and failure-handling checks.
- **Selected guide:** [OpenAI: Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) — Select dataset design and continuous evaluation.
- **Worked article:** [Hamel Husain: LLM-as-a-judge guide](https://hamel.dev/blog/posts/llm-judge/) — Read expert labels and judge validation.
- **Worked guide:** [Langfuse: Evaluation overview](https://langfuse.com/docs/evaluation/overview) — Compare production evaluation and dataset experiments.
- **YouTube video:** [Hamel Husain: Instrumenting and evaluating LLMs](https://www.youtube.com/watch?v=SnbGD677_u0) — Select traces, failure review, and evaluation examples.
- **YouTube video:** [Hamel Husain and Shreya Shankar: Evals mistakes](https://www.youtube.com/watch?v=GL0XhAj5LPE) — Watch dataset design and judge-validation mistakes.

## Practice

- Verify a task against environment state instead of the final reply.
- Score a correct result reached through an unauthorized tool call as unsafe.
- Repeat tasks with tool failures and compare success reliability.

## Readiness check

Produce reproducible runs that separate final success, allowed behavior, tool failures, and repeated-run reliability.

## Related topics

[Evaluation datasets](/specialization-paths/ai-application-and-agent-engineering/evaluation-datasets/) · [Quality measurement](/specialization-paths/ai-application-and-agent-engineering/quality-measurement/) · [Multi-agent coordination](/specialization-paths/ai-application-and-agent-engineering/multi-agent-coordination/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
