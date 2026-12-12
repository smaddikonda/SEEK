---
title: "OAuth and OIDC concepts"
description: "A field guide to OAuth and OIDC concepts."
sidebar:
  order: 5
---

## Definition

OAuth provides delegated authorization to protected resources; OpenID Connect adds an identity layer for authentication. A client, authorization server, resource server, and user have different roles. Access tokens and ID tokens have different intended recipients and purposes, even when both happen to use JWT syntax.

Secure integrations need current flow guidance, authorization-code protection with PKCE where applicable, exact redirect handling, and appropriate request binding. Validate issuer, audience, signatures, expiry, and protocol-specific claims with maintained libraries. Client authentication differs for public and confidential clients. Token storage, refresh, revocation, and consent determine ongoing exposure after the initial redirect.

## Why it matters

Correct protocol boundaries prevent treating an arbitrary token or redirect result as proof of identity and permission.

## What to know

- [ ] OAuth roles, scopes, access/refresh tokens, consent, and OIDC ID tokens
- [ ] Authorization code and PKCE; public/confidential clients and redirect rules
- [ ] State/nonce and request binding; issuer/audience/signature/expiry validation
- [ ] JWT versus opaque tokens; discovery/JWKS, key rotation, and introspection
- [ ] Storage, refresh/revocation, least scopes, token substitution, and current security BCP

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Federation; HTTP redirects; TLS; authorization.

## Learn

- **Primary:** [RFC 9700: Best Current Practice for OAuth 2.0 Security](https://www.rfc-editor.org/rfc/rfc9700) — Study current threat mitigations, secure flows, PKCE, redirect protection, and token handling; pair with OIDC for authentication. <a class="resource-details" href="/start-here/resource-catalog/#pse-oauth-bcp" aria-label="Resource details for RFC 9700: Best Current Practice for OAuth 2.0 Security">Resource details</a>
- **Complementary:** [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html) — Read roles, code flow, token validation, claims, and security considerations selectively; use maintained protocol libraries. <a class="resource-details" href="/start-here/resource-catalog/#pse-oidc" aria-label="Resource details for OpenID Connect Core 1.0">Resource details</a>
- **Complementary:** [ByteByteGo: OAuth 2 Explained In Simple Terms](https://www.youtube.com/watch?v=ZV5yTm4pT8g) — A visual introduction to delegated access; the older overview is not complete current flow guidance, so use RFC 9700 and OIDC for implementation. <a class="resource-details" href="/start-here/resource-catalog/#pse-oauth-video" aria-label="Resource details for ByteByteGo: OAuth 2 Explained In Simple Terms">Resource details</a>

## Practice

- Draw an authorization-code flow with PKCE and identify who may receive or validate each token.
- Test a local integration with wrong issuer/audience, expired tokens, and mismatched redirect or request-binding values.
- Design refresh-token handling, logout, and delegated-access revocation without assuming that every access token immediately stops working.

## Readiness check

Explain and validate a standards-based integration without substituting access tokens for identity assertions or trusting decoded claims alone.

## Related topics

[Identity federation](/designing-and-operating-systems/security-privacy-and-trust/identity-federation/) · [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) · [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/) · [TLS](/technical-foundations/networking-and-web-foundations/tls/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._
