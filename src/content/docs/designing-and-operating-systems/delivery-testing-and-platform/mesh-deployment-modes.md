---
title: "Sidecar and sidecarless or ambient approaches"
description: "A field guide to Sidecar and sidecarless or ambient approaches."
sidebar:
  order: 29
---

## Definition

Mesh data planes can place traffic-processing components alongside each workload or share parts of the processing layer at node or other boundaries. Sidecars associate a proxy with a workload instance. Ambient or sidecarless approaches change where transport and optional application-layer processing occur; they do not remove all proxies or operating cost.

Capabilities, identity scope, isolation, resource accounting, visibility, and failure blast radius differ by implementation and version. A shared component can simplify workload rollout while changing failure and policy boundaries. Compare actual supported traffic and security behavior rather than relying on deployment-mode names.

## Why it matters

Proxy placement changes operations and trust assumptions as much as packaging convenience.

## What to know

- [ ] Per-workload versus shared/node data-plane components
- [ ] L4 transport versus optional L7 processing and implementation-specific paths
- [ ] Identity, policy scope, isolation, resource attribution, and blast radius
- [ ] Deployment/upgrade lifecycle, onboarding, compatibility, and observability
- [ ] Feature/version matrix, mixed modes, migration, and measured cost

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Service mesh; control/data planes; network identity.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Istio: Data plane modes](https://istio.io/latest/docs/overview/dataplane-modes/) — Compare placement, capability, and operating costs.
- **Guide:** [Istio: Ambient data plane](https://istio.io/latest/docs/ambient/architecture/data-plane/) — Separate node-level transport and waypoint processing.
- **Guide:** [Istio: Architecture](https://istio.io/latest/docs/ops/deployment/architecture/) — Follow configuration from control plane to proxies.
- **Guide:** [Istio: Security](https://istio.io/latest/docs/concepts/security/) — Identity, mTLS, and authorization boundaries.
- **Tutorial:** [Istio: Bookinfo application](https://istio.io/latest/docs/examples/bookinfo/) — Use the example to follow mesh request paths.
- **YouTube video:** [TechWorld with Nana: Istio and service mesh](https://www.youtube.com/watch?v=16fgzklcF7Y) — Visual introduction to proxies, communication policy, and mesh responsibilities; an older overview.
- **YouTube video:** [TechWorld with Nana: Istio setup tutorial](https://www.youtube.com/watch?v=voAyroDb6xk) — Follow the demo selectively to see mesh components and request paths; check current installation instructions.
- **Guide:** [Kubernetes: Resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) — Requests, limits, scheduling, CPU throttling, and OOM.

## Practice

- Draw the actual traffic and identity path for one sidecar implementation and one ambient implementation.
- Compare failure of one sidecar with a shared node component and document impacted workloads.
- Create a requirements-to-feature matrix before choosing a mode, including L7 policy, traffic types, telemetry, and migration support.

## Readiness check

Defend a deployment mode using verified capabilities, trust boundaries, failure scope, and operational cost.

## Related topics

[Service mesh purpose and operational costs](/designing-and-operating-systems/delivery-testing-and-platform/service-mesh/) · [Workload identity, mutual TLS, and certificate lifecycle](/designing-and-operating-systems/delivery-testing-and-platform/mesh-identity/) · [Choosing libraries, gateways, or a mesh](/designing-and-operating-systems/delivery-testing-and-platform/connectivity-selection/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

