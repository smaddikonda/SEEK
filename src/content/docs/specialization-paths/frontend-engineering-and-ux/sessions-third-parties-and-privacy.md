---
title: "Sessions, third parties, and privacy"
description: "A valid session should not expose credentials, private tenant state, or unnecessary behavioral data."
sidebar:
  order: 41
---

## Definition

Browser identity and privacy design controls credential storage, external scripts, embedded content, and collected telemetry. Cookie attributes and sandboxing reduce specific risks but do not replace server authorization or data minimization.

## Why it matters

A valid session should not expose credentials, private tenant state, or unnecessary behavioral data.

## What to know

- [ ] Cookies, sessions, token storage, and XSS/CSRF tradeoffs
- [ ] HttpOnly/Secure/SameSite and logout cleanup
- [ ] Third-party scripts, iframe sandbox, and permissions
- [ ] Consent, data minimization, analytics, and retention

## Depth and priority

**Depth:** Defend. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Selected guide:** [OWASP: Session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) — Select cookie scope, expiry, and session handling.
- **Selected guide:** [MDN: Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) — Compare HttpOnly, Secure, SameSite, and browser storage.
- **Selected guide:** [OWASP: CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) — Compare tokens, origins, and cookie attributes.
- **Selected guide:** [MDN: iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) — Read sandbox, permissions, and cross-origin isolation boundaries.
- **Selected guide:** [OWASP: Third-party JavaScript](https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html) — Review dependency, tag, and external-script risk.
- **Selected principles:** [W3C: Privacy principles](https://www.w3.org/TR/privacy-principles/) — Select data minimization and meaningful user control.
- **YouTube video:** [OWASP: XSS is dead, we just do not get it](https://www.youtube.com/watch?v=Ja4r1ogZjSY) — Select output-sink failures and prevention limits; historical examples illustrate the threat.
- **YouTube walkthrough:** [Chrome: Test without third-party cookies](https://www.youtube.com/watch?v=3wtz3-O8z7Y) — Test embedding and session breakage; use current docs for browser settings.

## Practice

- Compare session cookies with JavaScript-readable token storage.
- Embed third-party content with the minimum needed capabilities.
- Remove personal data from analytics and test logout/account switching.

## Readiness check

Defend credential and third-party boundaries with evidence of scoped access, minimized data, and correct account lifecycle behavior.

## Related topics

[Browser storage and navigation](/specialization-paths/frontend-engineering-and-ux/storage-and-navigation/) · [Browser security and safe rendering](/specialization-paths/frontend-engineering-and-ux/browser-security-and-safe-rendering/) · [Frontend observability and safe releases](/specialization-paths/frontend-engineering-and-ux/frontend-observability-and-releases/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
