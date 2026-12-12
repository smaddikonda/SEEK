---
title: "Identity federation"
description: "A field guide to Identity federation."
sidebar:
  order: 4
---

## Definition

Identity federation lets a system rely on identity information from another trusted authority rather than maintaining an independent login for every user. A relying party accepts assertions under a defined trust relationship, protocol, issuer, audience, and subject-mapping policy. Federation does not delegate every authorization decision to the identity provider.

Signed assertions still require correct validation and contextual use. Account linking, email changes, tenant selection, group mapping, deprovisioning, and provider outages create important edge cases. Stable identity commonly needs issuer and subject together rather than an assumed globally unique email address. Trust onboarding and removal are security-sensitive operations.

## Why it matters

Federation centralizes identity capabilities while adding explicit issuer, lifecycle, and mapping dependencies.

## What to know

- [ ] Identity provider/relying party; assertions, issuer, audience, and trust metadata
- [ ] SAML versus OIDC concepts; signature, time, replay, and protocol validation
- [ ] Stable subject mapping, account linking, tenant binding, and email assumptions
- [ ] Provisioning/deprovisioning, group/role claims, revocation, and session lifetime
- [ ] Provider/key rotation, outages, trust changes, audit, and break-glass access

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Authentication; authorization; token concepts.

## Learn

- **Primary:** [NIST SP 800-63C-4: Federation and Assertions](https://pages.nist.gov/800-63-4/sp800-63c.html) — Study relying-party trust, assertions, identity mapping, and lifecycle; apply relevant assurance requirements deliberately. <a class="resource-details" href="/start-here/resource-catalog/#pse-federation" aria-label="Resource details for NIST SP 800-63C-4: Federation and Assertions">Resource details</a>
- **Complementary:** [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html) — Read roles, code flow, token validation, claims, and security considerations selectively; use maintained protocol libraries. <a class="resource-details" href="/start-here/resource-catalog/#pse-oidc" aria-label="Resource details for OpenID Connect Core 1.0">Resource details</a>

## Practice

- Design federated login for two enterprise tenants and explain how issuer, subject, tenant, and local permissions are bound.
- Handle a changed email and an existing local account without silently linking identities on unverified claims.
- Plan identity-provider key rotation, account deprovisioning, and an outage without bypassing authorization.

## Readiness check

Defend the trust and subject-mapping rules from provider onboarding through deprovisioning and key rotation.

## Related topics

[OAuth and OIDC concepts](/designing-and-operating-systems/security-privacy-and-trust/oauth-oidc-concepts/) · [Authentication](/designing-and-operating-systems/security-privacy-and-trust/authentication/) · [Tenant isolation](/designing-and-operating-systems/security-privacy-and-trust/tenant-isolation/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._
