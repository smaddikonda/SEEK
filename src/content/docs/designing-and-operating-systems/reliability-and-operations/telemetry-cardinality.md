---
title: "Telemetry cardinality"
description: "A field guide to Telemetry cardinality."
sidebar:
  order: 7
---

## Definition

Telemetry cardinality is the number of distinct attribute or label combinations represented in a signal. In a labeled metric, each unique label set typically creates a separate time series. A field with bounded values can become expensive when combined with several other dimensions; unbounded identifiers can create explosive growth.

Request IDs, user IDs, and raw paths are usually better placed in appropriately controlled logs or traces than metric labels. Sampling, aggregation, attribute limits, retention, and exemplars offer different tradeoffs. Removing dimensions can hide tenant-specific failures, so cost control must preserve the questions needed for diagnosis and service objectives.

## Why it matters

Telemetry can exhaust capacity, inflate cost, or silently drop useful evidence if dimensions are not designed deliberately.

## What to know

- [ ] Label combinations, series counts, churn, and histogram bucket multiplication
- [ ] Bounded dimensions versus raw IDs, paths, errors, and payloads
- [ ] Attribute limits, normalization, sampling, exemplars, and aggregation
- [ ] Per-tenant insight versus privacy, cost, query latency, and retention
- [ ] Telemetry quotas, dropped data, pipeline protection, and capacity measurement

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Metrics, logs, and traces.

## Learn

- **Primary:** [Prometheus: Instrumentation best practices](https://prometheus.io/docs/practices/instrumentation/) — Study metric choice, naming, labels, and cardinality; retain needed detail through appropriate other signals. <a class="resource-details" href="/start-here/resource-catalog/#hro-prom-practices" aria-label="Resource details for Prometheus: Instrumentation best practices">Resource details</a>
- **Complementary:** [OpenTelemetry: Metrics SDK cardinality limits](https://opentelemetry.io/docs/specs/otel/metrics/sdk/) — Read cardinality limits and aggregation behavior selectively; implementation support depends on the SDK and version. <a class="resource-details" href="/start-here/resource-catalog/#hro-otel-limits" aria-label="Resource details for OpenTelemetry: Metrics SDK cardinality limits">Resource details</a>

## Practice

- Estimate time series for methods, status classes, routes, regions, instances, and histogram buckets; add a user ID and compare.
- Normalize dynamic URL paths to route templates while preserving detailed request context in controlled traces.
- Design per-tenant detection without exporting an unbounded label set to every metric. Verify which incidents remain discoverable.

## Readiness check

Audit an instrumentation proposal for cardinality, churn, privacy, and loss while preserving required diagnostic coverage.

## Related topics

[Metrics, logs, and traces](/designing-and-operating-systems/reliability-and-operations/metrics-logs-and-traces/) · [Observability](/designing-and-operating-systems/reliability-and-operations/observability/) · [Cost analysis](/designing-and-operating-systems/high-level-system-design/cost-analysis/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._
