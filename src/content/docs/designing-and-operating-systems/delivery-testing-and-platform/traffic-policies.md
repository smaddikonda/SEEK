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

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Istio: Traffic management](https://istio.io/latest/docs/concepts/traffic-management/) — Routing, timeout, retry, and fault behavior.
- **Tutorial:** [Istio: Request routing](https://istio.io/latest/docs/tasks/traffic-management/request-routing/) — Apply a route rule and observe selected versions.
- **Tutorial:** [Istio: Request timeouts](https://istio.io/latest/docs/tasks/traffic-management/request-timeouts/) — Experiment with delays and request deadlines.
- **Practitioner article:** [AWS Builders’ Library: Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — Bound retries with deadlines and a retry budget.
- **Practitioner article:** [AWS Builders’ Library: Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — Stable intent and unknown-result handling.
- **Open book chapter:** [Google SRE: Canarying Releases](https://sre.google/workbook/canarying-releases/) — Compare exposed cohorts and define stop conditions.
- **YouTube video:** [TechWorld with Nana: Istio and service mesh](https://www.youtube.com/watch?v=16fgzklcF7Y) — Visual introduction to proxies, communication policy, and mesh responsibilities; an older overview.
- **YouTube video:** [TechWorld with Nana: Istio setup tutorial](https://www.youtube.com/watch?v=voAyroDb6xk) — Follow the demo selectively to see mesh components and request paths; check current installation instructions.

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

