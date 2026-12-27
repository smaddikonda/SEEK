---
title: "Cost analysis"
description: "Cost is a design constraint whose tradeoffs include reliability, latency, and engineering effort."
sidebar:
  order: 16
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Video:** [FinOps Foundation: Making Unit Economics Actionable](https://www.youtube.com/watch?v=jNF3SP95NQo) — A short talk connecting technical unit costs to business decisions.
- **Video:** [FinOps Foundation: A Developer’s Guide to Unit Economics](https://www.youtube.com/watch?v=uSVvDKYxo_A) — Focus on the developer checklist and cost feedback examples.

- **Focused guide:** [FinOps Foundation: Unit economics](https://www.finops.org/framework/capabilities/unit-economics/) — Define business units, cost per unit, and decision context.
- **Focused guide:** [FinOps Foundation: Allocation](https://www.finops.org/framework/capabilities/allocation/) — Assign shared and direct spend with explicit ownership.
- **Focused guide:** [FinOps Foundation: Forecasting](https://www.finops.org/framework/capabilities/forecasting/) — Connect demand assumptions, uncertainty, and forecast revision.
- **Focused guide:** [FinOps Foundation: Usage optimization](https://www.finops.org/framework/capabilities/usage-optimization/) — Identify waste and utilization opportunities while preserving service needs.
- **Hands-on guide:** [AWS Pricing Calculator: Getting started](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/getting-started.html) — Build an estimate from workload assumptions; record region, date, and exclusions.
- **Engineering article:** [AWS Builders’ Library: Caching challenges and strategies](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) — Start with modal behavior, cold caches, and source protection.

- **Resource:** [AWS Well-Architected: Cost Optimization Pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html) — Study cost ownership, resource usage, pricing models, and optimization; use current regional prices for numerical estimates. <a class="resource-details" href="/start-here/resource-catalog/#hro-cost-framework" aria-label="Resource details for AWS Well-Architected: Cost Optimization Pillar">Resource details</a>

## Practice

- Estimate cost per completed export, including temporary storage, retries, transfer, and telemetry.
- Compare two architectures at present load and ten times that load using dated, region-specific pricing inputs.
- Model a cache outage and a large backfill. Define cost limits that do not silently discard required business work.

## Readiness check

Present a cost model with stated inputs, unit costs, sensitivity, operational effort, and quality tradeoffs.

## Related topics

- [Cloud pricing, cost allocation, and FinOps](/designing-and-operating-systems/cloud-and-infrastructure-engineering/cloud-cost-and-finops/)
- [Capacity estimation](/designing-and-operating-systems/high-level-system-design/capacity-estimation/)
- [Quality attributes](/designing-and-operating-systems/high-level-system-design/quality-attributes/)
- [Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/)

[Back to High-level system design](/designing-and-operating-systems/high-level-system-design/)
