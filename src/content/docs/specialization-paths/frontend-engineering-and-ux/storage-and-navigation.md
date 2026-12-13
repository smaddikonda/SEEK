---
title: "Browser storage and navigation"
description: "Local persistence and browser history must remain consistent with user expectations and access boundaries."
sidebar:
  order: 4
---

## Definition

Browser storage persists client data with different lifetime, capacity, and isolation properties. Navigation and URL state determine what users can share, reload, bookmark, and recover through browser history.

## Why it matters

Local persistence and browser history must remain consistent with user expectations and access boundaries.

## What to know

- [ ] Local/session storage versus IndexedDB
- [ ] Transactions, quotas, eviction, and storage failure
- [ ] URL parameters, history, reload, and back/forward
- [ ] Sensitive data, versioning, and logout cleanup

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic browser use and HTTP requests.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Selected guide:** [MDN: Web Storage](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) — Compare local and session storage and their limits.
- **Selected guide:** [MDN: IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB) — Read transactions and structured persistence.
- **Selected guide:** [MDN: History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API) — Test pushState, popstate, and navigation restoration.
- **Selected guide:** [MDN: URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) — Represent shareable filter and pagination state.
- **Selected guide:** [MDN: Storage quotas](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) — Plan for quota failures and eviction.
- **Selected guide:** [MDN: Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) — Compare HttpOnly, Secure, SameSite, and browser storage.
- **YouTube video:** [Chrome: Working with IndexedDB](https://www.youtube.com/watch?v=vCumk1sXHcY) — Compare persistent data with navigation state.
- **YouTube video:** [Chrome: Introduction to service workers](https://www.youtube.com/watch?v=jVfXiv03y5c) — Follow install, update, and offline behavior.

## Practice

- Persist a draft with an explicit storage-failure fallback.
- Keep filters shareable through the URL and history.
- Clear private cached state on logout and test another account.

## Readiness check

Show correct reload/back behavior and controlled persistence under quota failure, eviction, and account changes.

## Related topics

[Routing, code splitting, and metadata](/specialization-paths/frontend-engineering-and-ux/routing-code-splitting-and-seo/) · [Offline behavior and synchronization](/specialization-paths/frontend-engineering-and-ux/offline-and-synchronization/) · [Sessions, third parties, and privacy](/specialization-paths/frontend-engineering-and-ux/sessions-third-parties-and-privacy/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
