---
title: "Orchestration: desired state and reconciliation"
description: "A field guide to Orchestration: desired state and reconciliation."
sidebar:
  order: 16
---

## Definition

Orchestration coordinates where workloads run and how their observed state approaches declared intent. Controllers repeatedly compare actual and desired state and attempt corrective actions; schedulers place work according to available resources and constraints. This is ongoing reconciliation, not a one-time command.

Convergence can be delayed or blocked by capacity, policy, failed dependencies, or conflicting controllers. Restarting a process does not repair an application invariant or lost data. Declarative systems need observability, ownership, idempotent operations, and sensible behavior when dependencies disappear. Simpler managed execution can meet needs without operating a general-purpose cluster.

## Why it matters

Understanding reconciliation explains both automated recovery and why an apparently valid specification may never become ready.

## What to know

- [ ] Desired/observed state, reconciliation loops, idempotence, and convergence
- [ ] Scheduling, resource fit, constraints, controllers, and ownership
- [ ] Control-plane versus workload failures; eventual observation and retries
- [ ] Health signals, restarts, application correctness, and state recovery
- [ ] Conflict/drift, status/conditions/events, operator evidence, and alternatives

## Depth and priority

**Depth:** Explain. **Priority:** Core for this track. **Prerequisites:** Processes; resource capacity; distributed failure.

## Learn

- **Primary:** [Kubernetes: Controllers](https://kubernetes.io/docs/concepts/architecture/controller/) — Study desired state, observed state, control loops, and ownership; convergence can fail or be delayed. <a class="resource-details" href="/start-here/resource-catalog/#dpe-controllers" aria-label="Resource details for Kubernetes: Controllers">Resource details</a>
- **Complementary:** [ByteByteGo: Kubernetes Explained in 6 Minutes](https://www.youtube.com/watch?v=TlHvYWVUZyc) — A visual architecture refresher; use current official docs for APIs, runtime integration, and supported features. <a class="resource-details" href="/start-here/resource-catalog/#dpe-k8s-video" aria-label="Resource details for ByteByteGo: Kubernetes Explained in 6 Minutes">Resource details</a>

## Practice

- Describe a desired three-replica service after a process dies and after capacity becomes insufficient.
- Inspect a nonconverging local workload and identify whether scheduling, image retrieval, policy, or application readiness blocks it.
- Compare a small managed worker service with a cluster deployment and identify the requirement that justifies orchestration complexity.

## Readiness check

Explain the reconciliation path, its authority, and why process recovery is not equivalent to business recovery.

## Related topics

[Kubernetes control plane, nodes, pods, and controllers](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-architecture/) · [Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-workloads/) · [Developer experience, self-service, and paved paths](/designing-and-operating-systems/delivery-testing-and-platform/developer-experience/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
