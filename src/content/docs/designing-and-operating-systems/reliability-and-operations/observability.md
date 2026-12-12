---
title: "Observability"
description: "A field guide to Observability."
sidebar:
  order: 4
---

## Definition

Observability is the ability to infer useful internal behavior from a system's outputs and instrumentation. In software operations it helps engineers explain an unfamiliar failure, connect a user symptom to dependencies, and test competing hypotheses. Monitoring known conditions is one use of telemetry, not the whole capability.

Instrumentation should follow important operations and failure boundaries. Metrics summarize behavior, logs preserve selected events, and traces connect work across components; profiling and diagnostic state can add other evidence. More data is not automatically more explanatory. Sampling, cardinality, privacy, collection failure, and query cost constrain what can be retained and inferred.

## Why it matters

Useful observability shortens diagnosis by making questions answerable before the precise failure is known.

## What to know

- [ ] User symptoms, hypotheses, known alerts, and exploratory diagnosis
- [ ] Instrumentation boundaries, operation identity, context propagation, and dependencies
- [ ] Metrics/logs/traces/profiles and their distinct evidence
- [ ] Sampling, gaps, cardinality, privacy, retention, and cost
- [ ] Telemetry pipeline reliability, access, queryability, and verification

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Request lifecycles; metrics, logs, and traces.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [OpenTelemetry: Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/) — Connect diagnostic questions with the right signals.
- **Guide:** [OpenTelemetry: Signals](https://opentelemetry.io/docs/concepts/signals/) — Choose trace, metric, log, or baggage purpose.
- **Guide:** [OpenTelemetry: Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/) — Track one operation across process and queue boundaries.
- **Guide:** [OpenTelemetry: Sampling](https://opentelemetry.io/docs/concepts/sampling/) — Read head/tail sampling and evidence limitations.
- **Tutorial:** [Prometheus: Getting started](https://prometheus.io/docs/prometheus/latest/getting_started/) — Collect and query a local metric.
- **Open book chapter:** [Google SRE: Monitoring](https://sre.google/workbook/monitoring/) — Choose useful signals and investigate gaps.
- **YouTube video:** [SREcon: Monitoring and Alerting with Time Series at Scale](https://www.youtube.com/watch?v=DdA-coG0DM8) — Connect time-series signals with actionable alerts.
- **YouTube video:** [SREcon: The Many Ways Your Monitoring Is Lying to You](https://www.youtube.com/watch?v=msHtnV41Ynk) — Challenge telemetry assumptions before drawing conclusions.

## Practice

- Instrument one user journey across an API, queue worker, and database, including a failed and delayed attempt.
- Diagnose the same symptom using two competing hypotheses and identify evidence that separates them.
- Disable a telemetry exporter in a test environment and verify which signals reveal the monitoring gap without harming the service.

## Readiness check

Investigate an unfamiliar failure using correlated evidence while explaining sampling and instrumentation blind spots.

## Related topics

[Metrics, logs, and traces](/designing-and-operating-systems/reliability-and-operations/metrics-logs-and-traces/) · [Telemetry cardinality](/designing-and-operating-systems/reliability-and-operations/telemetry-cardinality/) · [Incident response](/designing-and-operating-systems/reliability-and-operations/incident-response/) · [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

