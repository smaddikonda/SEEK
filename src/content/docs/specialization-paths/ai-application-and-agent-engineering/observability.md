---
title: "Observability"
description: "A successful HTTP response can still contain a failed task or unsupported answer."
sidebar:
  order: 20
---

## Definition

Observability connects a user-visible outcome to the retrieval, model, tool, and workflow events that produced it. Traces, metrics, and reviewed examples support diagnosis without indiscriminate capture of private content.

## Why it matters

A successful HTTP response can still contain a failed task or unsupported answer.

## What to know

- [ ] Trace propagation across asynchronous steps
- [ ] Model, prompt, dataset, and tool versions
- [ ] Latency, usage, errors, task outcomes, and trace-linked evaluation
- [ ] Sampling, redaction, and retention

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** API integration and basic software testing.

## Learn

Start with an explanation, then fill checklist gaps. Reading and videos are free; hosted examples may incur charges. Allow roughly 10–20 minutes per selected reading (editorial estimate); use the indicated sections of longer resources.

- **Worked guide:** [Langfuse: Tracing](https://langfuse.com/docs/observability/overview) — Read traces, observations, and session correlation.
- **Worked guide:** [Arize Phoenix: Tracing](https://arize.com/docs/phoenix/tracing/llm-traces) — Inspect model, retriever, and tool spans.
- **Illustrated guide:** [OpenTelemetry: Traces](https://opentelemetry.io/docs/concepts/signals/traces/) — Read spans, context propagation, and trace structure.
- **Guide:** [OpenTelemetry: Sampling](https://opentelemetry.io/docs/concepts/sampling/) — Compare head and tail sampling.
- **Selected guide:** [OWASP: Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — Read data exclusion, access control, and retention.
- **Worked article:** [Hamel Husain: Your AI product needs evals](https://hamel.dev/blog/posts/evals/) — Start with traces, error analysis, and task criteria.
- **YouTube video:** [Hamel Husain: Instrumenting and evaluating LLMs](https://www.youtube.com/watch?v=SnbGD677_u0) — Select traces, failure review, and evaluation examples.
- **YouTube video:** [IBM: Why agents need RAG and observability](https://www.youtube.com/watch?v=hvnPWgfmvyI) — Follow retrieval evidence and execution visibility.

## Practice

- Instrument one request across retrieval, model, and tool calls.
- Find a quality failure with no HTTP error.
- Sample routine traces while retaining useful failure evidence.

## Readiness check

Use a redacted trace to locate a failure and connect it to configuration, latency, usage, and evaluation evidence.

## Related topics

[Quality measurement](/specialization-paths/ai-application-and-agent-engineering/quality-measurement/) · [Latency](/specialization-paths/ai-application-and-agent-engineering/latency/) · [Data leakage](/specialization-paths/ai-application-and-agent-engineering/data-leakage/) · [Langfuse](/specialization-paths/ai-application-and-agent-engineering/langfuse/) · [Agentic evaluation](/specialization-paths/ai-application-and-agent-engineering/agentic-evaluation/)

[Back to AI application and agent engineering](/specialization-paths/ai-application-and-agent-engineering/)

_Resources reviewed: December 12, 2026._
