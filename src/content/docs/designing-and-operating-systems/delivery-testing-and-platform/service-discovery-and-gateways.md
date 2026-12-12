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

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Kubernetes: Service](https://kubernetes.io/docs/concepts/services-networking/service/) — Ports, selectors, endpoint changes, and Service types.
- **Guide:** [Kubernetes: DNS for Services and Pods](https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/) — Naming, search domains, and DNS record scope.
- **Guide:** [Kubernetes: Gateway API](https://kubernetes.io/docs/concepts/services-networking/gateway/) — Controller roles, route ownership, and implementation boundaries.
- **Guide:** [Kubernetes: Debugging DNS resolution](https://kubernetes.io/docs/tasks/administer-cluster/dns-debugging-resolution/) — Use the step-by-step investigation rather than guessing at DNS.
- **Guide:** [Kubernetes: Debug Services](https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/) — Trace selectors, endpoints, ports, and reachability.
- **Guide:** [Microsoft: API gateways](https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway) — North-south aggregation and gateway tradeoffs.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=11623s) — Watch 3:13:43 onward: Service types and network entry paths. Pair with current Gateway and NetworkPolicy guides.
- **YouTube video:** [TechWorld with Nana: Istio and service mesh](https://www.youtube.com/watch?v=16fgzklcF7Y) — Visual introduction to proxies, communication policy, and mesh responsibilities; an older overview.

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

