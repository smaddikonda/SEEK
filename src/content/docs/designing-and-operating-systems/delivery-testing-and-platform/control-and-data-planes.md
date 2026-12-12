---
title: "Control plane versus data plane"
description: "A field guide to Control plane versus data plane."
sidebar:
  order: 28
---

## Definition

A control plane defines or distributes desired configuration, policy, identity, and topology. A data plane performs the live traffic or workload actions governed by that information. The distinction is useful across orchestration, gateways, meshes, networking, and cloud services, but exact boundaries vary.

A control-plane outage may leave existing traffic functioning with cached state while blocking updates or new identities. A data-plane failure can break requests even when configuration APIs are healthy. Stale configuration, version skew, cache lifetime, and certificate expiry connect the two. Define availability and recovery for each rather than assuming one health signal covers both.

## Why it matters

Separating configuration authority from live execution clarifies failure scope and recovery dependencies.

## What to know

- [ ] Configuration/identity/topology authority versus live execution
- [ ] Distribution, caches, acknowledgement, propagation, and version skew
- [ ] Control outage versus data failure; new versus existing workloads
- [ ] Stale state, certificate expiry, restart behavior, and recovery dependencies
- [ ] Independent telemetry, failure tests, access control, and ownership

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Orchestration; proxies; service mesh concepts.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Istio: Architecture](https://istio.io/latest/docs/ops/deployment/architecture/) — Follow configuration from control plane to proxies.
- **Guide:** [Kubernetes: Components](https://kubernetes.io/docs/concepts/overview/components/) — Control-plane versus node duties.
- **Guide:** [Kubernetes: Controllers](https://kubernetes.io/docs/concepts/architecture/controller/) — Follow desired state, observed state, and reconciliation.
- **Guide:** [Istio: Data plane modes](https://istio.io/latest/docs/overview/dataplane-modes/) — Compare placement, capability, and operating costs.
- **Guide:** [Istio: Ambient data plane](https://istio.io/latest/docs/ambient/architecture/data-plane/) — Separate node-level transport and waypoint processing.
- **YouTube video:** [TechWorld with Nana: Istio and service mesh](https://www.youtube.com/watch?v=16fgzklcF7Y) — Visual introduction to proxies, communication policy, and mesh responsibilities; an older overview.
- **YouTube video:** [TechWorld with Nana: Istio setup tutorial](https://www.youtube.com/watch?v=voAyroDb6xk) — Follow the demo selectively to see mesh components and request paths; check current installation instructions.
- **Practitioner article:** [AWS Builders’ Library: Static stability using Availability Zones](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/) — Reserve capacity before a failure occurs.

## Practice

- Stop a mesh control component in a disposable setup and compare existing traffic, new workloads, configuration changes, and identity renewal.
- Trace a routing policy from API acceptance to the proxy that actually enforces it.
- Define separate health and recovery criteria for configuration distribution and user traffic.

## Readiness check

Explain what continues, becomes stale, or fails when either plane is unavailable and how that changes over time.

## Related topics

[Service mesh purpose and operational costs](/designing-and-operating-systems/delivery-testing-and-platform/service-mesh/) · [Workload identity, mutual TLS, and certificate lifecycle](/designing-and-operating-systems/delivery-testing-and-platform/mesh-identity/) · [Dependency isolation, telemetry, and cross-service debugging](/designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

