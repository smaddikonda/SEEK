---
title: "Common web vulnerabilities"
description: "A field guide to Common web vulnerabilities."
sidebar:
  order: 13
---

## Definition

Common web vulnerabilities arise when browsers, servers, identities, and untrusted data interact across boundaries without the intended protections. Cross-site scripting executes untrusted content in a trusted origin; cross-site request forgery abuses automatically attached credentials. Broken access control, unsafe uploads, path traversal, insecure deserialization, and misconfiguration create other failure paths.

Defenses are context-specific. Output encoding, sanitization where needed, CSRF protection, secure cookies, restrictive content policies, and server-side authorization address different threats. CORS is a browser access policy, not authentication or universal CSRF protection. Use current verification guidance and test relevant paths rather than treating a top-ten list as a complete assessment.

## Why it matters

Web security depends on understanding browser and server semantics, not applying one generic sanitizer or header.

## What to know

- [ ] XSS contexts, output encoding, trusted sanitization, and CSP as defense in depth
- [ ] CSRF, credential attachment, SameSite, anti-CSRF tokens, and origin checks
- [ ] CORS, framing/clickjacking, secure cookies, headers, and origin/site distinctions
- [ ] Access control, uploads, path traversal, deserialization, and prototype-pollution risks
- [ ] Verification standards, framework defaults, safe error handling, and regression tests

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** HTTP; cookies; authorization; input validation.

## Learn

- **Primary:** [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/) — Select applicable verification requirements for the actual application; version and applicability need explicit recording. <a class="resource-details" href="/start-here/resource-catalog/#pse-asvs" aria-label="Resource details for OWASP Application Security Verification Standard">Resource details</a>
- **Complementary:** [OWASP: Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) — Study output contexts, encoding, sanitization, framework behavior, and defense-in-depth limits. <a class="resource-details" href="/start-here/resource-catalog/#pse-xss" aria-label="Resource details for OWASP: Cross Site Scripting Prevention Cheat Sheet">Resource details</a>
- **Complementary:** [OWASP: Cross-Site Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) — Study credential attachment, tokens, origin checks, and SameSite behavior; CORS and authentication are distinct concerns. <a class="resource-details" href="/start-here/resource-catalog/#pse-csrf" aria-label="Resource details for OWASP: Cross-Site Request Forgery Prevention Cheat Sheet">Resource details</a>

## Practice

- Review a local authenticated form and distinguish CSRF defenses from XSS and authorization protections.
- Render user-authored text and limited rich content using the correct encoding or maintained sanitization for each context.
- Audit upload/download and CORS paths with tests for permissions, path confinement, content handling, and browser credential behavior.

## Readiness check

Map relevant vulnerability classes to distinct defenses and verify them without treating browser headers as a replacement for server checks.

## Related topics

[Injection](/designing-and-operating-systems/security-privacy-and-trust/injection/) · [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) · [Input validation](/designing-and-operating-systems/security-privacy-and-trust/input-validation/)

[Back to Security, privacy, and trust](/designing-and-operating-systems/security-privacy-and-trust/)

_Resources reviewed: December 12, 2026._
