---
title: "Dependency isolation, telemetry, and cross-service debugging"
description: "A field guide to Dependency isolation, telemetry, and cross-service debugging."
sidebar:
  order: 32
---

## Definition

Cross-service diagnosis traces a user symptom through application, routing, identity, connection, and resource boundaries. Service-level metrics, proxy evidence, logs, and traces each reveal different parts of the path. A proxy-generated error does not prove that the application received the request.

Dependency isolation bounds in-flight work, pools, queues, and failure propagation. Troubleshooting should distinguish name resolution, route selection, policy, TLS, connection establishment, remote execution, and client cancellation. Sampling, encrypted traffic, mismatched clocks, and retries complicate correlation. Collect enough evidence to test one hypothesis at a time while containing impact.

## Why it matters

Added connectivity infrastructure helps only if engineers can localize its failures and control propagation.

## What to know

- [ ] Application/proxy/node/network/dependency evidence and operation correlation
- [ ] DNS/routes/policy/TLS/connect/read/stream failure boundaries
- [ ] Retries, queueing, pools, cancellations, sampling, and clock interpretation
- [ ] Bulkheads, concurrency limits, circuit breakers, and safe mitigation
- [ ] Control/data-plane status, policy versions, incident ownership, and validation

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Observability; network failures; control/data planes.

## Learn

- **Primary:** [OpenTelemetry: Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/) — Study evidence across signals and boundaries; sampling and instrumentation gaps limit inference. <a class="resource-details" href="/start-here/resource-catalog/#hro-otel-primer" aria-label="Resource details for OpenTelemetry: Observability primer">Resource details</a>
- **Complementary:** [Google SRE: Effective Troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) — Study hypothesis-driven diagnosis and separating evidence from guesses; apply it to application and infrastructure hops. <a class="resource-details" href="/start-here/resource-catalog/#hro-troubleshooting" aria-label="Resource details for Google SRE: Effective Troubleshooting">Resource details</a>
- **Complementary:** [Microsoft: Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — Study real resource isolation and containment; separate names do not eliminate shared downstream limits. <a class="resource-details" href="/start-here/resource-catalog/#hro-bulkhead" aria-label="Resource details for Microsoft: Bulkhead pattern">Resource details</a>

## Practice

- Trace a failed request and determine whether it reached the application or was rejected by routing, identity, or policy.
- Simulate a slow dependency and verify bounded connections, queues, and retries rather than a resource cascade.
- Compare direct and proxied test requests while correlating operation identity, policy version, and timing.

## Readiness check

Localize a cross-service failure with evidence and demonstrate containment without guessing from a single status code.

## Related topics

[Startup, readiness, and liveness probes](/designing-and-operating-systems/delivery-testing-and-platform/probes/) · [Traffic splitting, routing, retries, and timeouts](/designing-and-operating-systems/delivery-testing-and-platform/traffic-policies/) · [Control plane versus data plane](/designing-and-operating-systems/delivery-testing-and-platform/control-and-data-planes/) · [Observability](/designing-and-operating-systems/reliability-and-operations/observability/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
