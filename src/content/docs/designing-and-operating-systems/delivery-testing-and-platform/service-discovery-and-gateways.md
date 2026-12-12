---
title: "Service discovery, Services, DNS, ingress, and gateways"
description: "A field guide to Service discovery, Services, DNS, ingress, and gateways."
sidebar:
  order: 25
---

## Definition

Service discovery maps a logical destination to reachable workload endpoints. Kubernetes Services provide stable service abstractions while Pods change; DNS supplies names, and endpoint/routing components realize connectivity. Ingress and Gateway APIs express different traffic-entry policies whose behavior depends on an installed controller.

Declaring a routing object does not create every supporting load balancer, certificate, address, or permission automatically. Client caching, readiness changes, stale endpoints, and internal versus external paths affect observed behavior. Trace name resolution and each hop, including where TLS and authentication terminate, before attributing failures to the application.

## Why it matters

Logical service names only help when the complete resolution and routing path is understood.

## What to know

- [ ] Service discovery, DNS, Services, EndpointSlices, and changing endpoints
- [ ] Service types, ports, selectors, readiness, and client connection reuse
- [ ] Ingress versus Gateway APIs; classes/controllers and implementation support
- [ ] Internal/external entry, TLS termination, identity, and route ownership
- [ ] DNS caches, stale connections, propagation, observability, and diagnosis

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** DNS; proxies; Kubernetes service concepts.

## Learn

- **Primary:** [Kubernetes: Service](https://kubernetes.io/docs/concepts/services-networking/service/) — Study logical endpoints, types, selectors, and routing responsibilities; implementation and connection reuse affect observed behavior. <a class="resource-details" href="/start-here/resource-catalog/#dpe-services" aria-label="Resource details for Kubernetes: Service">Resource details</a>
- **Complementary:** [Kubernetes: Gateway API](https://kubernetes.io/docs/concepts/services-networking/gateway/) — Study role-oriented routing resources and controller support; installing an API does not supply every implementation component. <a class="resource-details" href="/start-here/resource-catalog/#dpe-gateway" aria-label="Resource details for Kubernetes: Gateway API">Resource details</a>

## Practice

- Trace a test request from public name through gateway, Service, endpoint, and Pod, marking TLS boundaries.
- Change a Service selector or readiness state and inspect endpoint updates and client connection behavior.
- Debug a missing route by separating DNS, controller reconciliation, address allocation, TLS, and backend reachability.

## Readiness check

Explain the configured and observed route, including the controller and infrastructure responsible for each step.

## Related topics

[Load balancing and network policies](/designing-and-operating-systems/delivery-testing-and-platform/network-policies/) · [Control plane versus data plane](/designing-and-operating-systems/delivery-testing-and-platform/control-and-data-planes/) · [Dependency isolation, telemetry, and cross-service debugging](/designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
