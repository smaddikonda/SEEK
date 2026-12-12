---
title: "Traffic splitting, routing, retries, and timeouts"
description: "A field guide to Traffic splitting, routing, retries, and timeouts."
sidebar:
  order: 31
---

## Definition

Traffic policies decide where requests go and how communication behaves under delay or failure. They can split traffic across versions, choose routes, bound waiting, and attempt recovery. Application libraries, gateways, and mesh proxies may all apply these behaviors simultaneously.

Retrying at several layers can multiply load and duplicate effects. A proxy cannot reliably infer business idempotency from a successful transport setup or an arbitrary method name. Overall deadline budgets, cancellation, buffering, streaming, affinity, and cohort selection need coordination. Validate policies through the complete path and use user-centered signals for rollout decisions.

## Why it matters

Transport automation must respect end-to-end semantics and shared dependency capacity.

## What to know

- [ ] Routing/splitting, cohorts, affinity, weights, and propagation
- [ ] Per-hop versus overall deadlines; connect/request/idle/streaming behavior
- [ ] Retry ownership, amplification, idempotency, and unknown outcomes
- [ ] Proxy/library/gateway interactions, cancellation, headers, and buffering
- [ ] Canary signals, load limits, policy validation, rollback, and observability

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** HTTP; idempotency; timeouts; deployment strategies.

## Learn

- **Primary:** [Istio: Traffic Management](https://istio.io/latest/docs/concepts/traffic-management/) — Study routes, traffic splitting, retries, and timeouts; coordinate end-to-end budgets and business semantics. <a class="resource-details" href="/start-here/resource-catalog/#dpe-mesh-traffic" aria-label="Resource details for Istio: Traffic Management">Resource details</a>
- **Complementary:** [AWS Builders' Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Study bounded retry load, deadlines, and jitter; one transport layer cannot infer all business-side effects. <a class="resource-details" href="/start-here/resource-catalog/#net-timeouts-doc" aria-label="Resource details for AWS Builders' Library: Timeouts, retries, and backoff with jitter">Resource details</a>

## Practice

- Calculate total downstream attempts when a client, gateway, and mesh each retry, then assign one bounded owner.
- Canary a state-changing service with stable operation identity, appropriate cohorts, and user-impact signals.
- Diagnose a streaming response broken by intermediary buffering or idle timeout using evidence from every hop.

## Readiness check

Defend routing and recovery policy end to end, including business effects, deadline budgets, and extra load.

## Related topics

[Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/) · [Dependency isolation, telemetry, and cross-service debugging](/designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging/) · [Choosing libraries, gateways, or a mesh](/designing-and-operating-systems/delivery-testing-and-platform/connectivity-selection/) · [Idempotency](/technical-foundations/distributed-systems/idempotency/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
