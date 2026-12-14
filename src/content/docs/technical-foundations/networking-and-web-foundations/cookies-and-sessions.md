---
title: "Cookies and sessions"
description: "Session design influences login security, logout, horizontal scaling, cross-site integration, and incident response."
sidebar:
  order: 10
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Guide:** [MDN: Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) — Work through scope, expiry, Secure, HttpOnly, and SameSite.
- **YouTube tutorial:** [Hussein Nasser: HTTP Cookies Crash Course](https://www.youtube.com/watch?v=sovAIX4doOE) — Follow cookie attributes and session security; use the current MDN guide for newer browser restrictions.
- **YouTube video:** [ByteByteGo: SSL, TLS, HTTPS Explained](https://www.youtube.com/watch?v=j9QmMEWmcfo) — Watch the certificate and key-exchange overview before the packet walkthrough.
- **Scoped security guide:** [OWASP: Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) — Read session ID generation, rotation, expiry, and logout; skip unrelated platform details.
- **Scoped security guide:** [OWASP: Cross-Site Request Forgery Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) — Compare synchronizer tokens, double-submit cookies, and SameSite as defense in depth.
- **Illustrated article:** [web.dev: SameSite cookies explained](https://web.dev/articles/samesite-cookies-explained) — Distinguish same-site from same-origin and test cross-site cookie behavior.
- **Short explainer:** [OWASP: Session fixation](https://owasp.org/www-community/attacks/Session_fixation) — Understand why login must rotate the session identifier.
- **Guide with examples:** [MDN: Cross-Origin Resource Sharing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) — Work through simple requests, preflights, and credentialed requests.

## Practice

- Design session creation, privilege-change rotation, expiration, and logout for a multi-instance web application.
- Inspect cookies in DevTools for a local test application. Explain which are readable by scripts and which requests include them.
- Diagnose a cross-site login flow that fails only in a browser. Check SameSite, Secure, credential mode, CORS, and browser storage restrictions.

## Readiness check

Defend a session strategy with clear revocation, CSRF protection, and scaling behavior, and distinguish authentication from authorization.

## Related topics

- [TLS](/technical-foundations/networking-and-web-foundations/tls/)
- [Caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/)
- [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/)

[Back to Networking and web foundations](/technical-foundations/networking-and-web-foundations/)
