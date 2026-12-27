---
title: "OAuth and OIDC concepts"
description: "Correct protocol boundaries prevent treating an arbitrary token or redirect result as proof of identity and permission."
sidebar:
  order: 5
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
### Watch

- [Okta: An illustrated guide to OAuth and OpenID Connect](https://www.youtube.com/watch?v=t18YB3xDfXI) — Video · Start with roles and code flow; compare historical flow advice with current PKCE guidance.
- [Okta: OAuth 2.0 and OpenID Connect in plain English](https://www.youtube.com/watch?v=996OiexHze0) — Video · Select the distinction between delegated authorization and identity authentication.

### Read and practice

- **Start with this:** [Aaron Parecki: OAuth 2 simplified](https://aaronparecki.com/oauth-2-simplified/#roles) — Original article · Read roles and authorization-code sections; use current PKCE guidance rather than legacy password grants.
- **Explore:** [Aaron Parecki: PKCE](https://www.oauth.com/oauth2-servers/pkce/) — Open book section · Follow verifier/challenge binding for authorization codes.
- **Explore:** [Okta: OAuth 2.0 and OpenID Connect overview](https://developer.okta.com/docs/concepts/oauth-openid/) — Illustrated guide · Compare access tokens, ID tokens, scopes, and code flow.
- **Explore:** [PortSwigger Academy: OAuth authentication](https://portswigger.net/web-security/oauth) — Tutorial and labs · Follow flows, account linking, redirect validation, and token misuse. Read the explanation, then try one relevant lab.
- **Explore:** [PortSwigger Academy: JWT attacks](https://portswigger.net/web-security/jwt) — Tutorial and labs · Trace verification, algorithm, issuer, and key-selection assumptions. Read the explanation, then try one relevant lab.
- **Explore:** [OWASP: Session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) — Practical guide · Follow creation, rotation, expiry, revocation, and cookie controls.

### Further reading and reference

- **Reference:** [RFC 9700: Best Current Practice for OAuth 2.0 Security](https://www.rfc-editor.org/rfc/rfc9700) — Study current threat mitigations, secure flows, PKCE, redirect protection, and token handling; pair with OIDC for authentication. <a class="resource-details" href="/start-here/resource-catalog/#pse-oauth-bcp" aria-label="Resource details for RFC 9700: Best Current Practice for OAuth 2.0 Security">Resource details</a>
- **Reference:** [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html) — Read roles, code flow, token validation, claims, and security considerations selectively; use maintained protocol libraries. <a class="resource-details" href="/start-here/resource-catalog/#pse-oidc" aria-label="Resource details for OpenID Connect Core 1.0">Resource details</a>
- **Reference:** [ByteByteGo: OAuth 2 Explained In Simple Terms](https://www.youtube.com/watch?v=ZV5yTm4pT8g) — A visual introduction to delegated access; the older overview is not complete current flow guidance, so use RFC 9700 and OIDC for implementation. <a class="resource-details" href="/start-here/resource-catalog/#pse-oauth-video" aria-label="Resource details for ByteByteGo: OAuth 2 Explained In Simple Terms">Resource details</a>

## Practice

- Draw an authorization-code flow with PKCE and identify who may receive or validate each token.
- Test a local integration with wrong issuer/audience, expired tokens, and mismatched redirect or request-binding values.
- Design refresh-token handling, logout, and delegated-access revocation without assuming that every access token immediately stops working.

## Readiness check

Explain and validate a standards-based integration without substituting access tokens for identity assertions or trusting decoded claims alone.

## Related topics

- [Mobile identity, sessions, and secure storage](/specialization-paths/mobile-application-engineering/identity-and-secure-storage/)
- [Identity federation](/designing-and-operating-systems/security-privacy-and-trust/identity-federation/)
- [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/)
- [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/)
- [TLS](/technical-foundations/networking-and-web-foundations/tls/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)
