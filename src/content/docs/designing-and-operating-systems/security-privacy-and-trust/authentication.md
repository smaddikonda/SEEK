---
title: "Authentication"
description: "A field guide to Authentication."
sidebar:
  order: 2
---

## Definition

Authentication establishes confidence that a claimant controls an identity or authenticator within a defined context. It differs from authorization, which decides what that identity may do. Passwords, passkeys, multifactor methods, and service credentials have different resistance to phishing, theft, replay, and recovery abuse.

The login ceremony is only one part of the lifecycle. Enrollment, session creation, renewal, step-up, credential replacement, logout, and account recovery must preserve the intended assurance. Password verification needs an appropriate salted password-hashing scheme rather than reversible storage. Use maintained identity components and current guidance instead of inventing authentication protocols.

## Why it matters

An account is only as protected as its weakest enrollment, recovery, session, or service-identity path.

## What to know

- [ ] Identity proof versus authenticator control; user versus workload identity
- [ ] Passwords, passkeys, MFA, phishing resistance, and assurance goals
- [ ] Enrollment, session rotation, step-up, expiry, revocation, and recovery
- [ ] Credential stuffing, throttling, enumeration, and secure password hashing
- [ ] Maintained identity providers, transport, session protection, and auditability

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** TLS; cookies and sessions.

## Learn

Choose resources by gaps in **What to know**. Start with an explanation, try a worked example, and consult the reference when you need precision. Full courses and conference talks are optional; use the scope notes below.

### Watch

- [Computerphile: How NOT to store passwords](https://www.youtube.com/watch?v=8ZtInClXe1Q) — Short video · Build intuition for hashes and salts; use current OWASP parameter guidance.
- [Okta: An illustrated guide to OAuth and OpenID Connect](https://www.youtube.com/watch?v=t18YB3xDfXI) — Video · Start with roles and code flow; compare historical flow advice with current PKCE guidance.

### Read and practice

- **Start here:** [OWASP: Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) — Practical guide · Read enumeration defenses, MFA, recovery, and reauthentication.
- **Explore:** [OWASP: Multifactor authentication](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html) — Practical guide · Compare recovery, phishing resistance, and account takeover risks.
- **Explore:** [OWASP: Forgot password](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) — Practical guide · Trace reset-token lifecycle and account enumeration defenses.
- **Explore:** [OWASP: Session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) — Practical guide · Follow creation, rotation, expiry, revocation, and cookie controls.
- **Explore:** [OWASP: Credential stuffing prevention](https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html) — Practical guide · Compare signals, throttling, false positives, and defense layers.

### Further reading and reference

- **Reference:** [NIST SP 800-63B-4: Authentication and Authenticator Management](https://pages.nist.gov/800-63-4/sp800-63b.html) — Study authenticator lifecycle, phishing resistance, recovery, and assurance; normative applicability depends on the organization's requirements. <a class="resource-details" href="/start-here/resource-catalog/#pse-authentication" aria-label="Resource details for NIST SP 800-63B-4: Authentication and Authenticator Management">Resource details</a>
- **Reference:** [OWASP: Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) — Use current password-hashing guidance and migration considerations; choose parameters using the security and performance context. <a class="resource-details" href="/start-here/resource-catalog/#pse-password-storage" aria-label="Resource details for OWASP: Password Storage Cheat Sheet">Resource details</a>

## Practice

- Design login, session renewal, logout, and lost-authenticator recovery with explicit assurance and revocation behavior.
- Compare password-plus-OTP and phishing-resistant authenticators for a sensitive action using current identity guidance.
- Review a service login flow for enumeration, rate limiting, session fixation, and secrets accidentally placed in logs.

## Readiness check

Explain how identity assurance survives enrollment, login, session use, and recovery without confusing it with permission.

## Related topics

[Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) · [Identity federation](/designing-and-operating-systems/security-privacy-and-trust/identity-federation/) · [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/) · [Cookies and sessions](/technical-foundations/networking-and-web-foundations/cookies-and-sessions/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._

