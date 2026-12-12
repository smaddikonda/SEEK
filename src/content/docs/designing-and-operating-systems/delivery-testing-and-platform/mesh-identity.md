---
title: "Workload identity, mutual TLS, and certificate lifecycle"
description: "A field guide to Workload identity, mutual TLS, and certificate lifecycle."
sidebar:
  order: 30
---

## Definition

Workload identity names and authenticates a running service under a trust domain and issuance policy. Mutual TLS can authenticate both communication peers while protecting transport confidentiality and integrity. It does not automatically establish what an end user may do or whether a particular workload is authorized for an operation.

Issuance, bootstrap, private-key custody, trust bundles, rotation, revocation behavior, and expiry are part of the system. Policy must bind the authenticated identity to allowed destinations or actions. Mixed encrypted/plaintext modes and external gateways create additional boundaries. Test identity renewal and trust changes, not only initial connection success.

## Why it matters

Encrypted traffic can still be unauthorized, and an untested identity lifecycle can become an outage dependency.

## What to know

- [ ] Workload identifiers, trust domains, issuers, attestation, and bootstrap
- [ ] mTLS peer authentication versus encryption versus application authorization
- [ ] Keys, trust bundles, rotation, expiry, compromise, and revocation limits
- [ ] Gateway/external/mixed-mode boundaries; workload and end-user identity propagation
- [ ] Policy verification, certificate evidence, renewal failures, and recovery

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** TLS; authorization; service mesh.

Explain the purpose and tradeoffs broadly; take this to the stated depth when you build or operate the relevant platform capability.

## Learn

Start with an explanation or demo, then use the focused guides to close gaps in **What to know**. These are alternatives and complements; you do not need to finish every resource. Videos drawn from longer courses are for the indicated section, not the entire course.

- **Guide:** [SPIFFE: Overview](https://spiffe.io/docs/latest/spiffe-about/overview/) — Trust domains and workload identity documents.
- **Guide:** [Istio: Security](https://istio.io/latest/docs/concepts/security/) — Identity, mTLS, and authorization boundaries.
- **Tutorial:** [Istio: Authentication policy](https://istio.io/latest/docs/tasks/security/authentication/authn-policy/) — Test permissive and strict peer authentication.
- **Guide:** [Kubernetes: Good practices for Secrets](https://kubernetes.io/docs/concepts/security/secrets-good-practices/) — Least privilege, encryption, and secret exposure.
- **Tutorial:** [Istio: Bookinfo application](https://istio.io/latest/docs/examples/bookinfo/) — Use the example to follow mesh request paths.
- **YouTube video:** [TechWorld with Nana: Istio and service mesh](https://www.youtube.com/watch?v=16fgzklcF7Y) — Visual introduction to proxies, communication policy, and mesh responsibilities; an older overview.
- **YouTube video:** [TechWorld with Nana: Istio setup tutorial](https://www.youtube.com/watch?v=voAyroDb6xk) — Follow the demo selectively to see mesh components and request paths; check current installation instructions.
- **Guide:** [Kubernetes: RBAC good practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/) — Review authority and escalation risks.

## Practice

- Map workload identity to allowed service calls and show a valid certificate that is nevertheless denied by policy.
- Rotate a trust bundle in a test setup with old and new identities active and observe renewal.
- Trace encryption termination across an ingress, mesh hop, and external service and identify plaintext or independent trust boundaries.

## Readiness check

Verify peer identity, permission, and certificate lifecycle separately across every required communication path.

## Related topics

[Load balancing and network policies](/designing-and-operating-systems/delivery-testing-and-platform/network-policies/) · [Configuration, ConfigMaps, Secrets, and access controls](/designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets/) · [Dependency isolation, telemetry, and cross-service debugging](/designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging/)

[Back to Delivery, testing, and platform engineering](/designing-and-operating-systems/delivery-testing-and-platform/)

_Resources reviewed: December 12, 2026._

