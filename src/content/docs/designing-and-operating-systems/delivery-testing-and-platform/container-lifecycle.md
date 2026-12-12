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

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Docker: Run multiple processes](https://docs.docker.com/engine/containers/multi-service_container/) — PID 1, signals, and child-process handling.
- **Guide:** [Kubernetes: Pod lifecycle](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) — Read termination flow, grace periods, and restart behavior.
- **Guide:** [Docker: Resource constraints](https://docs.docker.com/engine/containers/resource_constraints/) — CPU and memory accounting, limits, and failure.
- **Guide:** [Kubernetes: Configure probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) — Try startup, liveness, and readiness independently in the examples.
- **Practitioner article:** [AWS Builders’ Library: Implementing health checks](https://aws.amazon.com/builders-library/implementing-health-checks/) — Avoid fleet-wide restarts from dependency checks.
- **YouTube video:** [TechWorld with Nana: Docker tutorial](https://www.youtube.com/watch?v=3c-iBn73dDE&t=3435s) — Watch 57:15–1:06:39: inspect and debug a running container; pair with the lifecycle guide for termination semantics.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=320s) — Watch 5:20–22:29: Pod, Service, configuration, and workload components as a visual foundation for this topic.
- **Guide:** [Kubernetes: Resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) — Requests, limits, scheduling, CPU throttling, and OOM.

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

