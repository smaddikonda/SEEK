---
title: "Startup, readiness, and liveness probes"
description: "A field guide to Startup, readiness, and liveness probes."
sidebar:
  order: 21
---

## Definition

Probes provide different signals to the platform. Startup probes protect slow initialization from premature health evaluation. Readiness determines whether a workload should receive eligible service traffic; liveness can trigger a restart when the configured failure condition occurs. These signals must match the application's actual lifecycle.

An overloaded dependency should not automatically cause every caller to restart. Expensive or synchronized probes can worsen an outage, and transient readiness failure can redirect pressure to fewer replicas. Choose endpoints, thresholds, budgets, and dependency checks deliberately. Validate user outcomes and queue recovery rather than equating a green probe with full correctness.

## Why it matters

Bad health checks can convert an ordinary slowdown into a restart cascade or traffic concentration.

## What to know

- [ ] Startup/readiness/liveness responsibilities and interactions
- [ ] Application initialization, traffic eligibility, restart policy, and graceful shutdown
- [ ] Dependency depth, probe cost, timeouts, thresholds, and synchronization
- [ ] Overload, cascading restarts, reduced ready capacity, and recovery
- [ ] HTTP/TCP/exec/gRPC options, version support, events, and failure testing

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Application lifecycle; request routing; Kubernetes probe model.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Kubernetes: Configure probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) — Try startup, liveness, and readiness independently in the examples.
- **Guide:** [Kubernetes: Pod lifecycle](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) — Read termination flow, grace periods, and restart behavior.
- **Practitioner article:** [AWS Builders’ Library: Implementing health checks](https://aws.amazon.com/builders-library/implementing-health-checks/) — Avoid fleet-wide restarts from dependency checks.
- **Guide:** [Kubernetes: Resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) — Requests, limits, scheduling, CPU throttling, and OOM.
- **Open book chapter:** [Google SRE: Addressing Cascading Failures](https://sre.google/sre-book/handling-overload/) — Study feedback loops under overload.
- **Guide:** [Kubernetes: Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) — Focus on rollout strategy, revisions, and rollback.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=320s) — Watch 5:20–22:29: Pod, Service, configuration, and workload components as a visual foundation for this topic.
- **YouTube video:** [TechWorld with Nana: Docker tutorial](https://www.youtube.com/watch?v=3c-iBn73dDE&t=3435s) — Watch 57:15–1:06:39: inspect and debug a running container; pair with the lifecycle guide for termination semantics.

## Practice

- Configure a slow-starting test service so initialization does not create a restart loop.
- Fail an optional and a critical dependency and decide whether readiness, liveness, neither, or a degraded mode should change.
- Load-test probe behavior and ensure a slow shared dependency does not restart every replica or overwhelm the remaining ready instances.

## Readiness check

Demonstrate health signals that reflect lifecycle and preserve stable behavior during startup, overload, dependency failure, and shutdown.

## Related topics

[Resource limits, signals, and graceful shutdown](/designing-and-operating-systems/delivery-testing-and-platform/container-lifecycle/) · [Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/) · [Dependency isolation, telemetry, and cross-service debugging](/designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

