---
title: "Bulkheads"
description: "A field guide to Bulkheads."
sidebar:
  order: 14
---

## Definition

Bulkheads separate resources or failure domains so one workload cannot exhaust everything shared with it. Examples include independent connection pools, worker limits, queues, tenant quotas, and deployment cells. The boundary should match the pressure or failure being contained.

Isolation has a utilization and operational cost: capacity reserved for one class may sit idle while another is saturated. Separate queues still share risk if they use one unbounded worker pool or database connection budget. A useful design states the protected resource, admission rule, overflow behavior, and evidence that a noisy or failing workload cannot starve critical work.

## Why it matters

Failure isolation requires real resource boundaries rather than separate names or queues alone.

## What to know

- [ ] Resource/failure boundaries: pools, workers, queues, tenants, and cells
- [ ] Per-class concurrency, queue limits, admission, and reserved capacity
- [ ] Shared downstream limits and hidden coupling
- [ ] Fairness, utilization, overflow/degradation, and priority inversion
- [ ] Isolation tests, metrics, configuration, and operational overhead

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Capacity planning; resource pools; multi-tenancy.

## Learn

- **Primary:** [Microsoft: Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — Study resource isolation, containment, and utilization tradeoffs; verify shared downstream limits. <a class="resource-details" href="/start-here/resource-catalog/#hro-bulkhead" aria-label="Resource details for Microsoft: Bulkhead pattern">Resource details</a>
- **Complementary:** [AWS: Reducing the Scope of Impact with Cell-Based Architecture](https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/) — Study cell boundaries, routing, blast radius, and limits; shared dependencies can undermine apparent isolation. <a class="resource-details" href="/start-here/resource-catalog/#hro-cells" aria-label="Resource details for AWS: Reducing the Scope of Impact with Cell-Based Architecture">Resource details</a>

## Practice

- Separate interactive checkout from large exports and test database, worker, and connection limits under export overload.
- Compare per-tenant pools with weighted shared capacity and justify fairness versus utilization.
- Fail one deployment cell and demonstrate that routing, metadata, and shared dependencies do not spread its resource exhaustion.

## Readiness check

Demonstrate that a saturated or failing workload cannot exhaust the resources reserved for a critical class.

## Related topics

[Load shedding](/designing-and-operating-systems/reliability-and-operations/load-shedding/) · [Multi-tenancy](/designing-and-operating-systems/high-level-system-design/multi-tenancy/) · [Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)

_Resources reviewed: December 12, 2026._
