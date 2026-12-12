---
title: "Architecture decomposition"
description: "A field guide to Architecture decomposition."
sidebar:
  order: 6
---

## Definition

Architecture decomposition divides responsibilities into components with explicit interfaces and ownership. Boundaries may separate domains, trust levels, failure behavior, deployment cadence, or scaling needs. A modular monolith and independently deployed services are options with different coordination costs.

The objective is coherent responsibility, not the largest service count. Boundaries that split one invariant across several stores can create distributed transactions or recovery workflows. Shared libraries, data ownership, synchronous dependencies, and operational teams also create coupling. A useful decomposition shows request paths and data authority alongside boxes, and explains how one part can change or fail independently.

## Why it matters

Good boundaries reduce change and failure propagation while keeping important invariants manageable.

## What to know

- [ ] Domains, bounded contexts, responsibilities, and cohesion
- [ ] Modular monolith versus services; deployment versus logical boundaries
- [ ] Data ownership, invariants, coupling, and cross-boundary workflows
- [ ] Trust zones, control/data planes, scaling, and failure domains
- [ ] Team ownership, interface stability, observability, and operational overhead

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Requirements; APIs; data models.

## Learn

- **Primary:** [Microsoft: Domain analysis for microservices](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) — Study domains, bounded contexts, and responsibility boundaries; these modeling ideas can also inform a modular monolith. <a class="resource-details" href="/start-here/resource-catalog/#hro-domain" aria-label="Resource details for Microsoft: Domain analysis for microservices">Resource details</a>
- **Complementary:** [Microsoft: Identify microservice boundaries](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries) — Study cohesion, coupling, domain boundaries, and deployment tradeoffs; independent services are not a mandatory starting point. <a class="resource-details" href="/start-here/resource-catalog/#hro-microservice-boundaries" aria-label="Resource details for Microsoft: Identify microservice boundaries">Resource details</a>

## Practice

- Decompose a commerce application first as modules, then identify one evidence-based reason to extract a service.
- Trace a critical request through dependencies and remove a synchronous hop that adds no necessary guarantee.
- Review a boundary that splits one stock invariant across databases. Compare moving the boundary with a reservation workflow.

## Readiness check

Defend component boundaries using ownership, invariants, change patterns, and failure behavior rather than service-count preference.

## Related topics

[Data models](/designing-and-operating-systems/high-level-system-design/data-models/) · [Synchronous versus asynchronous workflows](/designing-and-operating-systems/high-level-system-design/synchronous-versus-asynchronous-workflows/) · [Architecture evolution](/designing-and-operating-systems/high-level-system-design/architecture-evolution/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._
