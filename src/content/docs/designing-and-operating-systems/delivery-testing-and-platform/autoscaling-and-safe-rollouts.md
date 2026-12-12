---
title: "Autoscaling, rollout, rollback, and safe termination"
description: "A field guide to Autoscaling, rollout, rollback, and safe termination."
sidebar:
  order: 22
---

## Definition

Autoscaling changes capacity based on observed demand and policy. Rollouts replace workload versions while maintaining the allowed availability and resource envelope. Both interact with startup time, quotas, placement, dependency limits, and control-loop delay.

A metric can lag or fail, and adding replicas can increase connections or contention at a shared destination. Scale-down and rollout require traffic draining and safe recovery of unfinished work. A rollback restores a prior workload version, not necessarily compatible database state or external effects. Validate transitions under peak load, reduced capacity, and mixed versions.

## Why it matters

Capacity and version changes are distributed transitions whose safety depends on more than the desired replica count.

## What to know

- [ ] Horizontal/vertical/node scaling concepts; signals, delays, limits, and stabilization
- [ ] Rollout surge/unavailability, readiness, placement, and shared capacity
- [ ] Warmup, cold starts, downstream connection budgets, and metric failure
- [ ] Drain, termination grace, queue recovery, state compatibility, and rollback limits
- [ ] Failure headroom, observability, stop conditions, and transition tests

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Probes; resource scheduling; deployment compatibility.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

- **Primary:** [Kubernetes: Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/) — Study control-loop signals, metrics, scaling behavior, and limits; scaling delay and shared destinations still constrain recovery. <a class="resource-details" href="/start-here/resource-catalog/#dpe-hpa" aria-label="Resource details for Kubernetes: Horizontal Pod Autoscaling">Resource details</a>
- **Complementary:** [Kubernetes: Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) — Study rollout and rollback, revisions, surge, and availability; database and external effects remain outside workload rollback. <a class="resource-details" href="/start-here/resource-catalog/#dpe-deployments" aria-label="Resource details for Kubernetes: Deployments">Resource details</a>
- **Complementary:** [Kubernetes: Pod Lifecycle](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) — Study phases, conditions, restart, termination, and grace behavior; application durability remains a separate concern. <a class="resource-details" href="/start-here/resource-catalog/#dpe-pod-lifecycle" aria-label="Resource details for Kubernetes: Pod Lifecycle">Resource details</a>

## Practice

- Test a burst with slow startup and verify admission protection while autoscaling catches up.
- Roll out under constrained quota and placement, explaining why new replicas may remain pending.
- Scale down a queue worker mid-task and verify durable progress, duplicate safety, and bounded termination.

## Readiness check

Defend scaling and rollout policy through delays, resource constraints, mixed state, and safe termination.

## Related topics

[Requests, limits, quotas, placement, and disruption budgets](/designing-and-operating-systems/delivery-testing-and-platform/resource-placement-and-disruption/) · [Resource limits, signals, and graceful shutdown](/designing-and-operating-systems/delivery-testing-and-platform/container-lifecycle/) · [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
