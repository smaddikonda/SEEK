---
title: "Multi-tenancy"
description: "A field guide to Multi-tenancy."
sidebar:
  order: 13
---

## Definition

Multi-tenancy serves multiple customer or organizational identities through shared infrastructure. Isolation can range from shared rows to dedicated databases, workers, accounts, or deployments. The appropriate boundary follows privacy, workload, recovery, cost, and customization requirements.

A tenant identifier is context that must remain trustworthy through authentication, authorization, storage, caches, messages, telemetry, and background work. Shared capacity also creates noisy-neighbor risk. Per-tenant backup, deletion, migration, and incident containment can be difficult in a pooled model. A practical design may combine shared and isolated tiers rather than enforce one layout for every tenant.

## Why it matters

Tenant boundaries must protect both data access and service quality across every execution path.

## What to know

- [ ] Tenant identity, authorization, partition keys, caches, and async propagation
- [ ] Pooled/siloed/bridge isolation; shared versus dedicated data and compute
- [ ] Noisy neighbors, quotas, fairness, admission, and per-tenant observability
- [ ] Onboarding, customization, tenant migration, deletion, and recovery
- [ ] Trust boundaries, incident containment, cost allocation, and operational scale

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Authentication/authorization; data models; partitioning.

## Learn


Choose resources for your checklist gaps; completing every item is optional. Start with a visual explanation, then use the focused guides and examples. For longer talks or chapters, follow the suggested scope.

- **Video:** [AWS Serverless Office Hours: Lambda tenant isolation](https://www.youtube.com/watch?v=wicD8G0rn1Y) — Use this concrete example of per-tenant execution environments and state isolation.
- **Video:** [Jon Moore: Stop Rate Limiting! Capacity Management Done Right](https://www.youtube.com/watch?v=m64SWl9bfvk) — Focus on Little’s Law, concurrency, and isolating callers; evaluate the proposed policy against your workload.

- **Focused architecture guide:** [Microsoft: Identity in multitenant solutions](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/identity) — Trace tenant identity, authorization, and administrative boundaries.
- **Focused architecture guide:** [Microsoft: Storage and data in multitenant solutions](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/storage-data) — Compare pooled and dedicated data isolation and tenant lifecycle operations.
- **Focused architecture guide:** [Microsoft: Compute in multitenant solutions](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/compute) — Compare shared compute, dedicated capacity, scaling, and noisy neighbors.
- **Engineering article:** [AWS Builders’ Library: Workload isolation using shuffle-sharding](https://aws.amazon.com/builders-library/workload-isolation-using-shuffle-sharding/) — Use the diagrams to reason about tenant blast radius.
- **Engineering article:** [AWS Builders’ Library: Fairness in multi-tenant systems](https://aws.amazon.com/builders-library/fairness-in-multi-tenant-systems/) — Study shared-capacity fairness, limits, and noisy neighbors.
- **Focused guide:** [FinOps Foundation: Allocation](https://www.finops.org/framework/capabilities/allocation/) — Assign shared and direct spend with explicit ownership.

- **Primary:** [Microsoft: Architectural approaches for multitenant solutions](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/overview) — Study isolation, resource sharing, identity, data, and operations; adapt vendor examples to your platform. <a class="resource-details" href="/start-here/resource-catalog/#hro-multitenant" aria-label="Resource details for Microsoft: Architectural approaches for multitenant solutions">Resource details</a>

## Practice

- Design tenant context propagation from API authentication through queue jobs and cache lookups.
- Compare shared tables and dedicated databases for tenant-specific restore, deletion, and regional placement.
- Migrate one large tenant from pooled to isolated capacity without mixed ownership or cross-tenant data exposure.

## Readiness check

Demonstrate isolation of data, capacity, recovery, and operational access, including background processing.

## Related topics

[Partitioning](/designing-and-operating-systems/high-level-system-design/partitioning/) · [Bulkheads](/designing-and-operating-systems/reliability-and-operations/bulkheads/) · [Cost analysis](/designing-and-operating-systems/high-level-system-design/cost-analysis/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._

