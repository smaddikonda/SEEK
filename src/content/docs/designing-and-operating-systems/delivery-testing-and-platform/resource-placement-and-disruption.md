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

- **Primary:** [Kubernetes: Resource Management for Pods and Containers](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) — Study requests, limits, scheduling, and enforcement; behavior depends on resource type and runtime. <a class="resource-details" href="/start-here/resource-catalog/#dpe-k8s-resources" aria-label="Resource details for Kubernetes: Resource Management for Pods and Containers">Resource details</a>
- **Complementary:** [Kubernetes: Disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) — Study voluntary/involuntary disruption and budget limits; a budget cannot supply spare capacity or prevent every outage. <a class="resource-details" href="/start-here/resource-catalog/#dpe-disruptions" aria-label="Resource details for Kubernetes: Disruptions">Resource details</a>
- **Complementary:** [Kubernetes: Assigning Pods to Nodes](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/) — Study selectors, affinity, topology, and related scheduling constraints; verify recovery remains schedulable. <a class="resource-details" href="/start-here/resource-catalog/#dpe-placement" aria-label="Resource details for Kubernetes: Assigning Pods to Nodes">Resource details</a>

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
