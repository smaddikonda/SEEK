---
title: "Namespaces, RBAC, and workload isolation"
description: "Isolation claims must follow actual authority and shared resources rather than namespace labels."
sidebar:
  order: 24
---

## What it is

Workload isolation combines identity, policy, resource, network, node, and administrative boundaries. Kubernetes namespaces organize resources and policy scope, but are not by themselves complete security or resource boundaries. RBAC governs API actions; other controls govern runtime privilege, network reachability, storage, and capacity.

Tenants can still share nodes, kernels, cluster controllers, and platform administrators. Trust level and impact requirements determine whether separate namespaces, node pools, clusters, or accounts are appropriate. Include build/deployment identities, service accounts, quotas, admission, and direct storage access in the effective authority model. Test prohibited paths and noisy-neighbor behavior.

## Why it matters

Isolation claims must follow actual authority and shared resources rather than namespace labels.

## What to know

- [ ] Namespace scope, API/RBAC identity, service accounts, and effective permissions
- [ ] Pod security/admission, kernel/node sharing, capabilities, and storage access
- [ ] Network policies, quotas, limit ranges, and noisy-neighbor containment
- [ ] Cluster/node/account separation, administrator trust, and tenancy requirements
- [ ] Negative tests, audit, identity lifecycle, policy drift, and incident boundaries

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Tenant isolation; least privilege; Kubernetes concepts.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Guide:** [Kubernetes: Namespaces](https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/) — API scope and isolation limits.
- **Guide:** [Kubernetes: RBAC good practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/) — Review authority and escalation risks.
- **Guide:** [Kubernetes: Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/) — Compare baseline and restricted runtime controls.
- **Guide:** [Kubernetes: Network Policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) — Try additive allow rules and default-deny examples.
- **Guide:** [Kubernetes: Resource quotas](https://kubernetes.io/docs/concepts/policy/resource-quotas/) — Namespace consumption budgets and admission behavior.
- **Guide:** [Kubernetes: Configure security context](https://kubernetes.io/docs/tasks/configure-pod-container/security-context/) — Try non-root identity, capabilities, and filesystem controls.
- **YouTube video:** [TechWorld with Nana: Kubernetes tutorial](https://www.youtube.com/watch?v=X48VuDVv0do&t=6376s) — Watch 1:46:16–2:01:52: Kubernetes namespace scope. Kernel namespaces and security isolation require the separate guides.
- **YouTube video:** [TechWorld with Nana: Docker tutorial](https://www.youtube.com/watch?v=3c-iBn73dDE&t=3435s) — Watch 57:15–1:06:39: inspect and debug a running container; pair with the lifecycle guide for termination semantics.
- **Further reading:** [Kubernetes: Multi-tenancy](https://kubernetes.io/docs/concepts/security/multi-tenancy/) — Study isolation models, namespace/cluster boundaries, and trust assumptions; no single namespace control establishes complete isolation. <a class="resource-details" href="/start-here/resource-catalog/#dpe-k8s-tenancy" aria-label="Resource details for Kubernetes: Multi-tenancy">Resource details</a>
- **Further reading:** [Kubernetes: RBAC](https://kubernetes.io/docs/reference/access-authn-authz/rbac/) — Study role/binding scope, service identities, and privilege implications; test effective authority and escalation paths. <a class="resource-details" href="/start-here/resource-catalog/#dpe-rbac" aria-label="Resource details for Kubernetes: RBAC">Resource details</a>

## Practice

- Build a tenant threat model and compare namespace, node-pool, and cluster boundaries.
- Test an application identity against prohibited API actions, cross-namespace data access, and privileged workload creation.
- Saturate one tenant's allowed capacity in a disposable setup and verify both resource and administrative containment.

## Readiness check

Demonstrate the API, runtime, data, network, and capacity boundaries appropriate to the tenants' trust model.

## Related topics

- [Workload and runtime hardening](/designing-and-operating-systems/security-privacy-and-trust/workload-and-runtime-hardening/)
- [Configuration, ConfigMaps, Secrets, and access controls](/designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets/)
- [Load balancing and network policies](/designing-and-operating-systems/delivery-testing-and-platform/network-policies/)
- [Templates, platform APIs, and policy enforcement](/designing-and-operating-systems/delivery-testing-and-platform/platform-apis-and-policies/)
- [Tenant isolation](/designing-and-operating-systems/security-privacy-and-trust/tenant-isolation/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)
