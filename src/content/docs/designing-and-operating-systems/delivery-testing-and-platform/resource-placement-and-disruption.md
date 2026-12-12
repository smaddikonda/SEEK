---
title: "Requests, limits, quotas, placement, and disruption budgets"
description: "A field guide to Requests, limits, quotas, placement, and disruption budgets."
sidebar:
  order: 20
---

## Definition

Resource requests inform workload placement and capacity accounting; limits constrain resource use under the runtime's documented behavior. CPU throttling and memory-related termination are different outcomes. Namespace quotas, placement rules, affinity, topology spreading, and disruption budgets address other scheduling or isolation concerns.

A PodDisruptionBudget restricts supported voluntary disruptions; it does not prevent hardware failures or supply missing capacity. Overly strict placement or budgets can block maintenance and rollouts. Define failure headroom and shared dependency limits, then validate behavior under contention and node loss rather than assuming a schedulable specification is a reliable one.

## Why it matters

Scheduling policy changes both utilization and the ability to maintain or recover a service.

## What to know

- [ ] Requests versus limits; CPU/memory behavior and scheduler accounting
- [ ] Quotas, limit ranges, capacity headroom, overcommit, and workload fairness
- [ ] Affinity/anti-affinity, taints/tolerations, topology, and placement constraints
- [ ] Disruption budgets, voluntary versus involuntary disruption, and maintenance
- [ ] Unschedulable work, rollout surge, autoscaling, and resource evidence

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Resource saturation; Kubernetes scheduling.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Kubernetes: Resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) — Requests, limits, scheduling, CPU throttling, and OOM.
- **Guide:** [Kubernetes: Assigning Pods to nodes](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/) — Select node affinity and topology sections.
- **Guide:** [Kubernetes: Taints and tolerations](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/) — Work through the scheduling examples.
- **Guide:** [Kubernetes: Disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) — Voluntary disruption versus involuntary loss and budget limitations.
- **Guide:** [Kubernetes: Resource quotas](https://kubernetes.io/docs/concepts/policy/resource-quotas/) — Namespace consumption budgets and admission behavior.
- **Guide:** [Kubernetes: Horizontal Pod Autoscaling](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/) — Focus on scaling signals, stabilization, and limits.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=320s) — Watch 5:20–22:29: Pod, Service, configuration, and workload components as a visual foundation for this topic.
- **YouTube video:** [SREcon: Capacity Planning at Scale](https://www.youtube.com/watch?v=nmv2FSTP470) — Forecast demand and reserve fleet capacity.

## Practice

- Size requests from measured demand and limits from an explicit protection policy, then test contention.
- Drain a node in a disposable cluster with a disruption budget and explain a blocked operation.
- Simulate a zone loss and determine whether placement rules, spare capacity, and quotas permit recovery.

## Readiness check

Defend resource and disruption policy using measured demand, maintenance behavior, and actual recovery capacity.

## Related topics

[Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/) · [Startup, readiness, and liveness probes](/designing-and-operating-systems/delivery-testing-and-platform/probes/) · [Namespaces, RBAC, and workload isolation](/designing-and-operating-systems/delivery-testing-and-platform/workload-isolation/) · [Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

