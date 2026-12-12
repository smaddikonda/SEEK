---
title: "Cost analysis"
description: "A field guide to Cost analysis."
sidebar:
  order: 16
---

## Definition

Cost analysis connects an architecture's resource use to workload and business value. It includes compute, storage, requests, transfer, replication, observability, managed-service fees, and operational labor. Unit cost per useful operation is often more informative than the total monthly bill alone.

A useful model separates fixed and variable costs and tests sensitivity to growth, skew, cache misses, failures, and backfills. A cheaper steady-state design can have expensive recovery or a high operational burden. Pricing is time- and region-dependent, so a design should show assumptions and measurement methods rather than embed undated prices as facts.

## Why it matters

Cost is a design constraint whose tradeoffs include reliability, latency, and engineering effort.

## What to know

- [ ] Workload-derived compute/storage/request/transfer and telemetry costs
- [ ] Fixed/variable costs; unit economics, utilization, and allocation
- [ ] Replication, retention, cache misses, retries, backfills, and failure modes
- [ ] Managed versus self-managed total cost and operational labor
- [ ] Sensitivity, budgets, forecasting, waste detection, and reliability tradeoffs

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Capacity estimation; quality attributes.

## Learn

- **Primary:** [AWS Well-Architected: Cost Optimization Pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html) — Study cost ownership, resource usage, pricing models, and optimization; use current regional prices for numerical estimates. <a class="resource-details" href="/start-here/resource-catalog/#hro-cost-framework" aria-label="Resource details for AWS Well-Architected: Cost Optimization Pillar">Resource details</a>

## Practice

- Estimate cost per completed export, including temporary storage, retries, transfer, and telemetry.
- Compare two architectures at present load and ten times that load using dated, region-specific pricing inputs.
- Model a cache outage and a large backfill. Define cost limits that do not silently discard required business work.

## Readiness check

Present a cost model with stated inputs, unit costs, sensitivity, operational effort, and quality tradeoffs.

## Related topics

[Capacity estimation](/designing-and-operating-systems/high-level-system-design/capacity-estimation/) · [Quality attributes](/designing-and-operating-systems/high-level-system-design/quality-attributes/) · [Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)

_Resources reviewed: December 12, 2026._
