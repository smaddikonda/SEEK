---
title: "Cookies and sessions"
description: "A field guide to Cookies and sessions."
sidebar:
  order: 10
---

## Definition

A cookie is browser-managed state associated with a server-defined scope and sent with qualifying HTTP requests. Servers set cookies using Set-Cookie; browsers later attach Cookie headers according to domain, path, security, and same-site rules. Cookies can carry a session identifier, preferences, or other state.

A session represents continuity across requests. With a server-side session, an opaque cookie identifier references server-held state. Other approaches store signed claims in client-held tokens. Signing detects modification; it does not necessarily encrypt the data or make immediate revocation easy.

Cookies are sent automatically, which makes cross-site request forgery an important design concern. HttpOnly limits script access to a cookie, Secure limits transport to secure contexts as defined by browser rules, and SameSite constrains cross-site sending. These controls complement application defenses; they do not replace authorization or prevent all effects of cross-site scripting.

## Why it matters

Session design influences login security, logout, horizontal scaling, cross-site integration, and incident response.

## What to know

- [ ] Set-Cookie versus Cookie; domain/path scope, expiration, and host-only cookies
- [ ] Secure, HttpOnly, SameSite; origin versus site and browser restrictions
- [ ] Opaque sessions versus self-contained tokens; rotation, expiration, and revocation
- [ ] CSRF protection; XSS consequences; credentialed CORS
- [ ] Session fixation, logout, shared session stores, and concurrent requests

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** HTTP semantics and versions; TLS.

Use the checklist to find gaps, then practice at the stated depth. Protocol internals beyond the checklist are optional unless your role needs them.

## Learn

- **Primary:** [MDN: Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) — Cookie lifecycle, scope, attributes, and browser behavior. <a class="resource-details" href="/start-here/resource-catalog/#net-cookies-doc" aria-label="Resource details for MDN: Using HTTP cookies">Resource details</a>
- **Complementary:** [OWASP: Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) — Session identifiers, rotation, expiration, and lifecycle security. <a class="resource-details" href="/start-here/resource-catalog/#net-session-doc" aria-label="Resource details for OWASP: Session Management Cheat Sheet">Resource details</a>

## Practice

- Design session creation, privilege-change rotation, expiration, and logout for a multi-instance web application.
- Inspect cookies in DevTools for a local test application. Explain which are readable by scripts and which requests include them.
- Diagnose a cross-site login flow that fails only in a browser. Check SameSite, Secure, credential mode, CORS, and browser storage restrictions.

## Readiness check

Defend a session strategy with clear revocation, CSRF protection, and scaling behavior, and distinguish authentication from authorization.

## Related topics

[TLS](/technical-foundations/networking-and-web-foundations/tls/) · [Caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/) · [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)

_Resources reviewed: December 12, 2026._
