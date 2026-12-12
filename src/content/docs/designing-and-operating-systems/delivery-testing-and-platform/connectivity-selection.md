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

- **Primary:** [Istio: What is a service mesh?](https://istio.io/latest/about/service-mesh/) — Study communication capabilities and operating responsibilities through one implementation; evaluate applicability against simpler alternatives. <a class="resource-details" href="/start-here/resource-catalog/#dpe-mesh-concepts" aria-label="Resource details for Istio: What is a service mesh?">Resource details</a>
- **Complementary:** [Microsoft: API gateways](https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway) — Study entry-point responsibilities and tradeoffs; gateways do not replace every east-west or application control. <a class="resource-details" href="/start-here/resource-catalog/#dpe-api-gateway" aria-label="Resource details for Microsoft: API gateways">Resource details</a>
- **Complementary:** [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Record context, decision, alternatives, and consequences with explicit change triggers. <a class="resource-details" href="/start-here/resource-catalog/#hro-adr" aria-label="Resource details for Michael Nygard: Documenting Architecture Decisions">Resource details</a>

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
