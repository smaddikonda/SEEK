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

- **Primary:** [Istio: Data Plane Modes](https://istio.io/latest/docs/overview/dataplane-modes/) — Compare sidecar and ambient placement and capabilities; verify support and behavior for the selected version. <a class="resource-details" href="/start-here/resource-catalog/#dpe-mesh-modes" aria-label="Resource details for Istio: Data Plane Modes">Resource details</a>
- **Complementary:** [Istio: Ambient data plane](https://istio.io/latest/docs/ambient/architecture/data-plane/) — Study node-level transport and waypoint processing boundaries; sidecarless does not mean proxyless or universally equivalent. <a class="resource-details" href="/start-here/resource-catalog/#dpe-ambient" aria-label="Resource details for Istio: Ambient data plane">Resource details</a>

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
