---
title: "Resource limits, signals, and graceful shutdown"
description: "A field guide to Resource limits, signals, and graceful shutdown."
sidebar:
  order: 8
---

## Definition

A container runs processes whose lifecycle includes startup, readiness, signals, child handling, and termination. CPU/memory limits and host scheduling affect behavior independently of application logic. The entrypoint determines whether signals reach the intended process and whether children are reaped correctly.

Graceful shutdown stops accepting new work, handles in-flight operations within a bound, releases resources, and exits with meaningful status. Forced termination must still leave durable work recoverable. Platform termination time, load-balancer draining, and queue ownership need a compatible budget. A healthy startup command does not prove readiness for production traffic.

## Why it matters

Process lifecycle design prevents dropped work, shutdown hangs, and resource-related surprises during deployments.

## What to know

- [ ] Entrypoint/PID 1, exec versus shell wrappers, signals, and child reaping
- [ ] CPU/memory limits, exit causes, OOM, and observable resource pressure
- [ ] Startup versus readiness; admission stop, drain, cleanup, and exit status
- [ ] Grace periods, forced termination, queue leases, retries, and idempotency
- [ ] Logs, diagnostics, restart behavior, and controlled shutdown tests

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Processes; containers; request and queue lifecycles.

## Learn

- **Primary:** [Docker: Run multiple processes in a container](https://docs.docker.com/engine/containers/multi-service_container/) — Study entrypoints, signal delivery, init behavior, and child reaping; prefer a deliberate process model over an unmanaged supervisor. <a class="resource-details" href="/start-here/resource-catalog/#dpe-docker-init" aria-label="Resource details for Docker: Run multiple processes in a container">Resource details</a>
- **Complementary:** [Kubernetes: Pod Lifecycle](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) — Study phases, conditions, restart, termination, and grace behavior; application durability remains a separate concern. <a class="resource-details" href="/start-here/resource-catalog/#dpe-pod-lifecycle" aria-label="Resource details for Kubernetes: Pod Lifecycle">Resource details</a>

## Practice

- Stop a busy local service and verify signal delivery, admission stop, bounded draining, and final exit.
- Terminate a worker before acknowledgement and confirm durable work is safely recovered.
- Compare graceful exit and memory-limit termination using logs, exit information, and resource metrics.

## Readiness check

Demonstrate bounded termination without relying on cleanup code to make unfinished business work durable.

## Related topics

[Startup, readiness, and liveness probes](/designing-and-operating-systems/delivery-testing-and-platform/probes/) · [Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/) · [Container networking, ports, volumes, and persistent data](/designing-and-operating-systems/delivery-testing-and-platform/container-networking-and-storage/) · [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
