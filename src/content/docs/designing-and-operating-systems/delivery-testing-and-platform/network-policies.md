---
title: "Load balancing and network policies"
description: "A field guide to Load balancing and network policies."
sidebar:
  order: 26
---

## Definition

Load balancing selects eligible endpoints for traffic; network policy constrains which connections are allowed. They solve different problems and may be implemented by different platform components. Kubernetes NetworkPolicy behavior depends on a supporting network implementation and its documented enforcement scope.

Policies are typically additive and need explicit ingress and egress reasoning; namespace placement alone does not imply deny-by-default. DNS, identity, control-plane, and observability dependencies need deliberate allowance. Connection-level policy is not application authorization or a universal encryption boundary. Test both intended access and prohibited paths through the actual implementation.

## Why it matters

A route can exist but be forbidden, or be allowed while targeting an unhealthy endpoint.

## What to know

- [ ] Endpoint eligibility, distribution scope, connection reuse, and traffic skew
- [ ] NetworkPolicy selectors, ingress/egress, additive rules, and default-deny design
- [ ] Network implementation support, enforcement scope, ports, protocols, and exceptions
- [ ] DNS/control/identity dependencies; application versus transport authorization
- [ ] Policy tests, rollout safety, logs, packet evidence, and failure diagnosis

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Services; network paths; authorization.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

- **Primary:** [Kubernetes: Network Policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) — Study additive ingress/egress policy, selectors, and implementation requirements; transport reachability is not application authorization. <a class="resource-details" href="/start-here/resource-catalog/#dpe-network-policy" aria-label="Resource details for Kubernetes: Network Policies">Resource details</a>
- **Complementary:** [Kubernetes: Service](https://kubernetes.io/docs/concepts/services-networking/service/) — Study logical endpoints, types, selectors, and routing responsibilities; implementation and connection reuse affect observed behavior. <a class="resource-details" href="/start-here/resource-catalog/#dpe-services" aria-label="Resource details for Kubernetes: Service">Resource details</a>

## Practice

- Apply a default-deny policy in a disposable namespace and permit only required application and DNS paths.
- Verify which component performs load balancing and which enforces policy in the chosen cluster.
- Introduce a restrictive egress rule and distinguish blocked identity/DNS calls from an unhealthy backend.

## Readiness check

Demonstrate intended reachability and denied paths with the actual network implementation and its limitations recorded.

## Related topics

[Service discovery, Services, DNS, ingress, and gateways](/designing-and-operating-systems/delivery-testing-and-platform/service-discovery-and-gateways/) · [Namespaces, RBAC, and workload isolation](/designing-and-operating-systems/delivery-testing-and-platform/workload-isolation/) · [Workload identity, mutual TLS, and certificate lifecycle](/designing-and-operating-systems/delivery-testing-and-platform/mesh-identity/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._
