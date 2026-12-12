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

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [Kubernetes: Network Policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) — Try additive allow rules and default-deny examples.
- **Guide:** [Kubernetes: Service](https://kubernetes.io/docs/concepts/services-networking/service/) — Ports, selectors, endpoint changes, and Service types.
- **Guide:** [Kubernetes: Debug Services](https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/) — Trace selectors, endpoints, ports, and reachability.
- **Guide:** [Kubernetes: Debugging DNS resolution](https://kubernetes.io/docs/tasks/administer-cluster/dns-debugging-resolution/) — Use the step-by-step investigation rather than guessing at DNS.
- **Guide:** [Kubernetes: RBAC good practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/) — Review authority and escalation risks.
- **Guide:** [Kubernetes: Configure security context](https://kubernetes.io/docs/tasks/configure-pod-container/security-context/) — Try non-root identity, capabilities, and filesystem controls.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=11623s) — Watch 3:13:43 onward: Service types and network entry paths. Pair with current Gateway and NetworkPolicy guides.
- **YouTube video:** [TechWorld with Nana: Istio and service mesh](https://www.youtube.com/watch?v=16fgzklcF7Y) — Visual introduction to proxies, communication policy, and mesh responsibilities; an older overview.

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

