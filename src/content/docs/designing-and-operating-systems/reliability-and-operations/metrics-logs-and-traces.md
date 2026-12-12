---
title: "Metrics, logs, and traces"
description: "A field guide to Metrics, logs, and traces."
sidebar:
  order: 5
---

## Definition

Metrics record numerical observations or aggregates over time. Logs record selected events and associated context. Traces represent related operations as spans with timing and parent or link relationships. Their value comes from complementary questions rather than treating them as interchangeable storage formats.

Counters, gauges, and histograms have different aggregation rules. Percentiles generally cannot be averaged across instances, and histogram boundaries affect latency interpretation. Structured logs need stable event identity and careful redaction. Trace context must survive asynchronous boundaries appropriately, and sampling means a missing trace does not establish that an operation never ran.

## Why it matters

Correct instrumentation and aggregation prevent dashboards from creating false evidence during an incident.

## What to know

- [ ] Counters, gauges, histograms, rates, resets, and percentile aggregation
- [ ] Structured logs, event identity, severity, redaction, and timestamps
- [ ] Spans, parent/link context, async propagation, errors, and sampling
- [ ] Correlation across signals; service/resource naming and semantic conventions
- [ ] Collection loss, retention, access, query cost, and telemetry health

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Basic HTTP requests; concurrency; timestamps.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [OpenTelemetry: Traces](https://opentelemetry.io/docs/concepts/signals/traces/) — Spans, parent relationships, and asynchronous links.
- **Guide:** [OpenTelemetry: Metrics](https://opentelemetry.io/docs/concepts/signals/metrics/) — Counters, gauges, and histograms.
- **Guide:** [OpenTelemetry: Logs](https://opentelemetry.io/docs/concepts/signals/logs/) — Structured event context and correlation.
- **Guide:** [OpenTelemetry: Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/) — Track one operation across process and queue boundaries.
- **Guide:** [OpenTelemetry: Sampling](https://opentelemetry.io/docs/concepts/sampling/) — Read head/tail sampling and evidence limitations.
- **Guide:** [Prometheus: Histograms and summaries](https://prometheus.io/docs/practices/histograms/) — Compare quantiles, aggregation, and bucket cost.
- **YouTube video:** [SREcon: Monitoring and Alerting with Time Series at Scale](https://www.youtube.com/watch?v=DdA-coG0DM8) — Connect time-series signals with actionable alerts.
- **YouTube video:** [SREcon: The Many Ways Your Monitoring Is Lying to You](https://www.youtube.com/watch?v=msHtnV41Ynk) — Challenge telemetry assumptions before drawing conclusions.
- **Further reading:** [OpenTelemetry: Signals](https://opentelemetry.io/docs/concepts/signals/) — Study traces, metrics, logs, context, and links to signal-specific concepts; SDK support and defaults vary. <a class="resource-details" href="/start-here/resource-catalog/#hro-otel-signals" aria-label="Resource details for OpenTelemetry: Signals">Resource details</a>

## Practice

- Add a request counter and latency histogram, then compute fleet-level latency without averaging per-instance percentiles.
- Link an accepted API request to a later queue attempt with operation identity and appropriate trace relationships.
- Create a structured error event that supports diagnosis without logging secrets or unbounded request payloads.

## Readiness check

Instrument and correlate a multi-step operation and explain the aggregation, context, and sampling limits of its evidence.

## Related topics

[Observability](/designing-and-operating-systems/reliability-and-operations/observability/) · [Telemetry cardinality](/designing-and-operating-systems/reliability-and-operations/telemetry-cardinality/) · [Alert quality](/designing-and-operating-systems/reliability-and-operations/alert-quality/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._

