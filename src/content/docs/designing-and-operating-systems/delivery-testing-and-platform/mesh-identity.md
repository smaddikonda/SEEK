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

- **Primary:** [SPIFFE: Overview](https://spiffe.io/docs/latest/spiffe-about/overview/) — Study workload identity, trust domains, and identity documents; identity authentication still needs authorization policy. <a class="resource-details" href="/start-here/resource-catalog/#dpe-spiffe" aria-label="Resource details for SPIFFE: Overview">Resource details</a>
- **Complementary:** [Istio: Security](https://istio.io/latest/docs/concepts/security/) — Study identity, peer authentication, authorization, and certificate lifecycle; verify gateways and mixed-mode boundaries. <a class="resource-details" href="/start-here/resource-catalog/#dpe-mesh-security" aria-label="Resource details for Istio: Security">Resource details</a>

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
