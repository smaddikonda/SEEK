---
title: "Kubernetes control plane, nodes, pods, and controllers"
description: "A field guide to Kubernetes control plane, nodes, pods, and controllers."
sidebar:
  order: 17
---

## Definition

Kubernetes exposes an API for declaring workloads and uses control-plane components plus node agents and runtimes to realize them. Pods are the scheduling and shared execution context for one or more containers. Controllers manage higher-level lifecycle rather than making a Pod a durable machine.

The API server, state storage, scheduler, controllers, node agent, networking, and runtime have distinct responsibilities. A control-plane problem can differ from an already-running workload failure. Platform versions, networking plugins, and managed-service choices change operating details. Learn ownership and observation paths before troubleshooting from memorized component names.

## Why it matters

A responsibility model makes scheduling, startup, connectivity, and recovery failures easier to locate.

## What to know

- [ ] API server, state store, scheduler, controller manager, and node agents
- [ ] Nodes, container runtime interfaces, Pods, shared context, and replacement
- [ ] Specifications/status, controllers, ownership, and API operations
- [ ] Control-plane availability versus workload execution and dependency failures
- [ ] kubectl descriptions/events/logs; version, plugin, and managed-service boundaries

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Containers; orchestration; networking.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Kubernetes: Components](https://kubernetes.io/docs/concepts/overview/components/) — Control-plane versus node duties.
- **Guide:** [Kubernetes: Objects](https://kubernetes.io/docs/concepts/overview/working-with-objects/) — Read specification and status through a small manifest.
- **Guide:** [Kubernetes: Controllers](https://kubernetes.io/docs/concepts/architecture/controller/) — Follow desired state, observed state, and reconciliation.
- **Guide:** [Kubernetes: Pods](https://kubernetes.io/docs/concepts/workloads/pods/) — Shared network and storage context; replacement rather than repair.
- **Guide:** [Kubernetes: Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) — Focus on rollout strategy, revisions, and rollback.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=1349s) — Watch 22:29–34:47: control-plane and node architecture; distinguish configuration from live execution.
- **YouTube video:** [TechWorld with Nana: Docker tutorial](https://www.youtube.com/watch?v=3c-iBn73dDE&t=3435s) — Watch 57:15–1:06:39: inspect and debug a running container; pair with the lifecycle guide for termination semantics.
- **Guide:** [Istio: Architecture](https://istio.io/latest/docs/ops/deployment/architecture/) — Follow configuration from control plane to proxies.
- **Further reading:** [ByteByteGo: Kubernetes Explained in 6 Minutes](https://www.youtube.com/watch?v=TlHvYWVUZyc) — A visual architecture refresher; use current official docs for APIs, runtime integration, and supported features. <a class="resource-details" href="/start-here/resource-catalog/#dpe-k8s-video" aria-label="Resource details for ByteByteGo: Kubernetes Explained in 6 Minutes">Resource details</a>

## Practice

- Draw a deployment request from API admission through scheduling, image retrieval, startup, and readiness.
- Explain which existing work may continue during a control-plane outage and which actions depend on it.
- Use a disposable cluster to distinguish Pending, image-pull failure, crash/restart, and unready conditions.

## Readiness check

Trace responsibility and evidence through the control and node paths without treating Pods as persistent hosts.

## Related topics

[Orchestration: desired state and reconciliation](/designing-and-operating-systems/delivery-testing-and-platform/orchestration/) · [Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-workloads/) · [Startup, readiness, and liveness probes](/designing-and-operating-systems/delivery-testing-and-platform/probes/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

