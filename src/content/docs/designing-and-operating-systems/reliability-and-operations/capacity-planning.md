---
title: "Capacity planning"
description: "Production reliability requires capacity before a bottleneck or failure makes it urgently necessary."
sidebar:
  order: 17
---

## What it is

Capacity planning maintains enough usable resources to meet service goals under expected demand and specified failures. It combines workload forecasts, measured limits, headroom, deployment constraints, and procurement or provisioning lead times. It continues after the initial design estimate.

Nominal instance count is not effective capacity if a dependency, quota, hot key, or startup delay is limiting. Autoscaling needs useful signals and time to act; failover and rolling deployments temporarily reduce supply or increase demand. Load tests should identify the safe operating region and recovery behavior. Forecast uncertainty should become explicit scenarios and review triggers.

## Why it matters

Production reliability requires capacity before a bottleneck or failure makes it urgently necessary.

## What to know

- [ ] Forecasts, peaks/bursts, seasonality, growth, and uncertainty
- [ ] Measured saturation, goodput, latency, dependency limits, and quotas
- [ ] Headroom, failure/maintenance capacity, rollout overlap, and cold starts
- [ ] Autoscaling signals, lag, stabilization, provisioning lead time, and limits
- [ ] Load tests, bottleneck models, cost, ownership, and review cadence

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Capacity estimation; metrics; overload.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Open book chapter:** [Google SRE: Managing Load](https://sre.google/workbook/managing-load/) — Capacity, overload, and controlled degradation.
- **Guide:** [Kubernetes: Resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) — Requests, limits, scheduling, CPU throttling, and OOM.
- **Guide:** [Kubernetes: Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/) — Focus on scaling signals, stabilization, and limits.
- **Open book chapter:** [Google SRE: Reliable Product Launches at Scale](https://sre.google/sre-book/reliable-product-launches/) — Read launch readiness and dependency planning.
- **Practitioner article:** [AWS Builders’ Library: Static stability using Availability Zones](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/) — Reserve capacity before a failure occurs.
- **Practitioner article:** [AWS Builders’ Library: Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — Work age, drain rate, and recovery runway.
- **YouTube video:** [SREcon: Capacity Planning at Scale](https://www.youtube.com/watch?v=nmv2FSTP470) — Forecast demand and reserve fleet capacity.
- **YouTube video:** [SREcon: Load Shedding](https://www.youtube.com/watch?v=fEaQsWmO5j8) — Study admission policy and overload experience.
- **Further reading:** [Google SRE Workbook: Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/) — Use quantitative design, concrete requirements, and failure-domain reasoning; adapt the worked example rather than memorizing it. <a class="resource-details" href="/start-here/resource-catalog/#hro-nalsd" aria-label="Resource details for Google SRE Workbook: Non-Abstract Large System Design">Resource details</a>

## Practice

- Plan for a seasonal peak plus one failed zone using measured per-instance limits and downstream quotas.
- Test an autoscaling policy against a sudden burst and slow startup. Define admission protection while new capacity warms.
- Forecast storage and connection limits and identify when a request for higher quotas or a new architecture must start.

## Readiness check

Present a capacity plan tied to measured limits, uncertainty, failure headroom, lead time, and overload protection.

## Related topics

- [Autoscaling, elasticity, and load distribution](/designing-and-operating-systems/cloud-and-infrastructure-engineering/autoscaling-and-elasticity/)
- [Capacity estimation](/designing-and-operating-systems/high-level-system-design/capacity-estimation/)
- [Load shedding](/designing-and-operating-systems/reliability-and-operations/load-shedding/)
- [Cost analysis](/designing-and-operating-systems/high-level-system-design/cost-analysis/)

[Back to Reliability and production operations](/designing-and-operating-systems/reliability-and-operations/)
