---
title: "Choosing libraries, gateways, or a mesh"
description: "A field guide to Choosing libraries, gateways, or a mesh."
sidebar:
  order: 33
---

## Definition

Connectivity selection assigns communication responsibilities to application code, shared libraries, gateways, infrastructure, or a mesh. Libraries can express application semantics closely but require language and rollout coordination. Gateways centralize entry policies; meshes can standardize east-west communication across workloads at additional operating cost.

Capabilities overlap without being interchangeable. Identity, authorization, deadlines, retries, telemetry, external access, and failure handling need one coherent ownership model. A small application may be adequately served by maintained clients and a gateway. Choose from measured requirements, team capability, and lifecycle cost rather than adopting an extra layer for an assumed maturity level.

## Why it matters

The simplest adequate boundary is often easier to reason about, secure, and recover.

## What to know

- [ ] North-south versus east-west paths; library/gateway/mesh responsibilities
- [ ] Language diversity, semantics, policy consistency, and change propagation
- [ ] Identity, encryption, retries, deadlines, telemetry, and failure scope
- [ ] Operational skill, cost, latency, upgrades, security, and support
- [ ] Alternatives, staged adoption, reversibility, decision records, and exit paths

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Service mesh; gateways; distributed request semantics.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **YouTube video:** [TechWorld with Nana: Istio and service mesh](https://www.youtube.com/watch?v=16fgzklcF7Y) — Visual introduction to proxies, communication policy, and mesh responsibilities; an older overview.
- **YouTube video:** [TechWorld with Nana: Istio setup tutorial](https://www.youtube.com/watch?v=voAyroDb6xk) — Follow the demo selectively to see mesh components and request paths; check current installation instructions.
- **Guide:** [Microsoft: API gateways](https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway) — North-south aggregation and gateway tradeoffs.
- **Guide:** [Istio: Architecture](https://istio.io/latest/docs/ops/deployment/architecture/) — Follow configuration from control plane to proxies.
- **Guide:** [Istio: Traffic management](https://istio.io/latest/docs/concepts/traffic-management/) — Routing, timeout, retry, and fault behavior.
- **Guide:** [Istio: Security](https://istio.io/latest/docs/concepts/security/) — Identity, mTLS, and authorization boundaries.
- **Short article:** [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Record options, context, consequences, and review triggers.
- **Guide:** [Microsoft: Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — Separate resource pools and identify remaining shared limits.
- **Further reading:** [Istio: What is a service mesh?](https://istio.io/latest/about/service-mesh/) — Study communication capabilities and operating responsibilities through one implementation; evaluate applicability against simpler alternatives. <a class="resource-details" href="/start-here/resource-catalog/#dpe-mesh-concepts" aria-label="Resource details for Istio: What is a service mesh?">Resource details</a>

## Practice

- Compare maintained client libraries, one gateway, and a mesh for a five-service team and a large polyglot estate.
- Assign deadline, retry, identity, and authorization responsibilities without duplicating conflicting policy across layers.
- Write an adoption decision with measured triggers, an operating owner, and a rollback or exit strategy.

## Readiness check

Defend a connectivity approach against simpler alternatives using semantics, requirements, ownership, and total cost.

## Related topics

[Service mesh purpose and operational costs](/designing-and-operating-systems/delivery-testing-and-platform/service-mesh/) · [Traffic splitting, routing, retries, and timeouts](/designing-and-operating-systems/delivery-testing-and-platform/traffic-policies/) · [Build-versus-buy and platform operating cost](/designing-and-operating-systems/delivery-testing-and-platform/platform-build-versus-buy/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

