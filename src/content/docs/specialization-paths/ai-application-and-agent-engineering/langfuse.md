---
title: "Langfuse"
description: "A platform dashboard must support concrete diagnosis and release decisions."
sidebar:
  order: 40
---

## Definition

Langfuse is an observability, evaluation, and prompt-management platform. Instrumented traces, versioned prompts, datasets, and experiment scores connect application behavior to evidence; instrumentation does not automatically make the evaluation trustworthy.

## Why it matters

A platform dashboard must support concrete diagnosis and release decisions.

## What to know

- [ ] Trace/span structure, usage, metadata, and version correlation
- [ ] Prompt versions, labels, and rollback
- [ ] Datasets, experiments, online scoring, and annotation
- [ ] Redaction, sampling, access, and self-hosting tradeoffs

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Model fundamentals and API integration.

## Learn

Free reading and videos; hosted exercises can incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate). Older videos teach concepts; use compatible current documentation for APIs.

- **Worked guide:** [Langfuse: Start tracing](https://langfuse.com/docs/observability/get-started) — Instrument a small request and inspect nested observations.
- **Worked guide:** [Langfuse: Evaluation overview](https://langfuse.com/docs/evaluation/overview) — Compare production evaluation and dataset experiments.
- **Worked guide:** [Langfuse: Datasets](https://langfuse.com/docs/evaluation/experiments/datasets) — Create cases from reviewed examples.
- **Worked guide:** [Langfuse: Compare experiments](https://langfuse.com/docs/evaluation/experiments/compare-experiments) — Inspect regressions at individual-case level.
- **Worked guide:** [Langfuse: Experiments in CI/CD](https://langfuse.com/docs/evaluation/experiments/experiments-ci-cd) — Gate changes on explicit quality thresholds.
- **Worked guide:** [Langfuse: Prompt version control](https://langfuse.com/docs/prompt-management/features/prompt-version-control) — Connect prompt versions to traces and deployment labels.
- **YouTube video:** [Langfuse: Tracing deep dive](https://www.youtube.com/watch?v=pTneXS_m1rk) — Inspect nested calls, usage, and failures with the co-founder.
- **YouTube video:** [Langfuse: Evaluations deep dive](https://www.youtube.com/watch?v=hlgfW0IyREc) — Select datasets, experiments, and production evaluation.

## Practice

- Trace a nested retrieval/tool run and inspect one failure.
- Compare two prompt versions on the same dataset.
- Add a CI gate and redact private fields before export.

## Readiness check

Use traces and case-level experiment results to explain a regression, justify a release decision, and identify protected telemetry.

## Related topics

[Observability](/specialization-paths/ai-application-and-agent-engineering/observability/) · [Agentic evaluation](/specialization-paths/ai-application-and-agent-engineering/agentic-evaluation/) · [Model changes](/specialization-paths/ai-application-and-agent-engineering/model-changes/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
