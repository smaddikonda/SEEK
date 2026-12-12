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

- **Primary:** [Kubernetes: Configure Liveness, Readiness and Startup Probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) — Study distinct probe behaviors and implementation options; test initialization, overload, and dependency failure. <a class="resource-details" href="/start-here/resource-catalog/#dpe-probes" aria-label="Resource details for Kubernetes: Configure Liveness, Readiness and Startup Probes">Resource details</a>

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
