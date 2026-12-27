---
title: "Quality measurement"
description: "An attractive aggregate score can hide severe errors or unreliable judging."
sidebar:
  order: 14
---

## What it is

Quality measurement turns application requirements into observable outcomes and evaluation procedures. Deterministic checks, human review, and model judges provide different evidence and have different failure modes.

## Why it matters

An attractive aggregate score can hide severe errors or unreliable judging.

## What to know

- [ ] Task success versus style and plausibility
- [ ] Deterministic checks and rubric-based review
- [ ] Judge calibration, agreement, and bias
- [ ] Slice metrics, uncertainty, repeated trials, and environment-verified task success

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all. Some hosted exercises and optional services can incur charges.
- **Start with this · Worked article:** [Hamel Husain: Your AI product needs evals](https://hamel.dev/blog/posts/evals/) — Start with traces, error analysis, and task criteria.
- **Worked article:** [Hamel Husain: LLM-as-a-judge guide](https://hamel.dev/blog/posts/llm-judge/) — Read expert labels and judge validation.
- **Article:** [Eugene Yan: Evaluating LLM systems](https://eugeneyan.com/writing/llm-evaluators) — Read task-specific evaluation and evaluator limitations.
- **Tutorial:** [Inspect: Scorers](https://inspect.aisi.org.uk/scorers.html) — Compare deterministic and model-graded scoring.
- **Selected guide:** [OpenAI: Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) — Select dataset design and continuous evaluation.
- **Article:** [Anthropic: Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) — Select outcomes, trajectories, and repeated trials.
- **YouTube video:** [Hamel Husain: Instrumenting and evaluating LLMs](https://www.youtube.com/watch?v=SnbGD677_u0) — Select traces, failure review, and evaluation examples.
- **YouTube video:** [Hamel Husain and Shreya Shankar: Evals mistakes](https://www.youtube.com/watch?v=GL0XhAj5LPE) — Watch dataset design and judge-validation mistakes.

## Practice

- Write binary checks for three concrete failure modes.
- Compare judge labels against expert judgments.
- Report overall quality with rare-error slices and uncertainty.

## Readiness check

Defend a release decision using task outcomes, validated grading, failure slices, and the limits of the sample.

## Related topics

- [Model evaluation, calibration, and decision thresholds](/specialization-paths/machine-learning-engineering-and-mlops/evaluation-and-calibration/)
- [Evaluation datasets](/specialization-paths/ai-application-and-agent-engineering/evaluation-datasets/)
- [Observability](/specialization-paths/ai-application-and-agent-engineering/observability/)
- [Model changes](/specialization-paths/ai-application-and-agent-engineering/model-changes/)
- [Agentic evaluation](/specialization-paths/ai-application-and-agent-engineering/agentic-evaluation/)
- [Langfuse](/specialization-paths/ai-application-and-agent-engineering/langfuse/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)
