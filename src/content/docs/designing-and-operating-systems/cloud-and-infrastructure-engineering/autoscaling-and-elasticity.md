---
title: "Autoscaling, elasticity, and load distribution"
description: "Match compute capacity to demand while keeping failure headroom and avoiding oscillation."
sidebar:
  order: 4
---

## What it is

Elasticity adjusts resources with demand. Horizontal scaling adds or removes workers; vertical scaling changes worker capacity. Autoscalers implement feedback loops using metrics, targets, limits, and timing policies. Load balancers and routing determine how added capacity receives work.

The useful signal may be queue age, concurrency, utilization, or request rate rather than CPU alone. Startup latency, quotas, cooldown, backpressure, and failure headroom constrain reaction speed.

## Why it matters

Match compute capacity to demand while keeping failure headroom and avoiding oscillation.

## What to know

- [ ] Horizontal versus vertical scaling; load balancing and health
- [ ] Demand signals, targets, min/max, cooldown and warm-up
- [ ] Scale-in safety, draining, state and ongoing work
- [ ] Queue backlogs, capacity saturation, and overload protection
- [ ] Quota headroom, multi-zone failure, and cost

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Virtual machines; latency and throughput.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · guide:** [Microsoft: Autoscaling guidance](https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling/) — Read scaling policies, signals, limits, and operational pitfalls.
- **Watch · YouTube:** [Auto Scaling and Load Balancing on AWS](https://www.youtube.com/watch?v=0mwgbiJae5Q) — Connect traffic distribution, health checks, and fleet size.
- **Watch · YouTube:** [Google Cloud: Introduction to GKE Autoscaling](https://www.youtube.com/watch?v=cFhch7hozRg) — Compare workload and node scaling; focus on feedback signals.
- **Read · guide:** [Google Cloud: Scaling based on load balancing serving capacity](https://docs.cloud.google.com/compute/docs/autoscaler/scaling-load-balancing) — Compare load-balancer capacity with instance counts.
- **Read · guide:** [Google Cloud: Scaling based on CPU utilization](https://docs.cloud.google.com/compute/docs/autoscaler/scaling-cpu) — Study utilization targets, initialization, and scale-in behavior.
- **Read · guide:** [Kubernetes: Autoscaling Workloads](https://kubernetes.io/docs/concepts/workloads/autoscaling/) — Distinguish horizontal and vertical workload scaling.
- **Read · guide:** [Google SRE: Managing Load](https://sre.google/workbook/managing-load/) — Read demand, load balancing, overload, and capacity decisions.
- **Read · guide:** [AWS Builders' Library: Static stability using Availability Zones](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/) — Study spare capacity and resilience without depending on new provisioning.

## Practice

- Design an autoscaler for a bursty queue processor: choose a signal and estimate how initialization delay affects backlog.
- Simulate a sudden traffic drop plus a zone failure; predict capacity and safe scale-in conditions.

## Readiness check

Defend an autoscaling policy whose behavior remains safe when the metric lags, a worker fails, or the quota is reached.

## Related topics

- [Inference capacity, batching, and performance](/specialization-paths/machine-learning-engineering-and-mlops/inference-capacity-and-performance/)
- [Virtual machines, instance types, and machine images](/designing-and-operating-systems/cloud-and-infrastructure-engineering/virtual-machines-and-images/)
- [Managed container platforms and orchestration choices](/designing-and-operating-systems/cloud-and-infrastructure-engineering/managed-container-platforms/)
- [Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/)

[Back to Cloud and infrastructure engineering](/designing-and-operating-systems/cloud-and-infrastructure-engineering/)
