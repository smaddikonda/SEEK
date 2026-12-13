---
title: "Pagination and asynchronous races"
description: "An older successful request can overwrite a newer query even when every individual request works."
sidebar:
  order: 22
---

## Definition

Asynchronous UI work can complete in a different order from user intent. Pagination, cursor identity, cancellation, and response guards determine which result may update a particular view.

## Why it matters

An older successful request can overwrite a newer query even when every individual request works.

## What to know

- [ ] Cursor versus offset pagination and query identity
- [ ] Stale response guards and cancellation limits
- [ ] Request deduplication and loading previous data
- [ ] Cleanup on navigation and bounded retries

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Worked example:** [TanStack Query: Paginated queries](https://tanstack.com/query/latest/docs/framework/react/guides/paginated-queries) — Keep page identity and loading behavior coherent.
- **Worked example:** [TanStack Query: Infinite queries](https://tanstack.com/query/latest/docs/framework/react/guides/infinite-queries) — Handle cursors, next-page work, and stale pages.
- **Worked example:** [TanStack Query: Query cancellation](https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation) — Use cancellation without assuming server rollback.
- **Selected guide:** [MDN: AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) — Cancel requests and clean up obsolete work.
- **Selected guide:** [MDN: Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — Handle HTTP errors, credentials, and abort signals.
- **Worked tutorial:** [React: Lifecycle of reactive effects](https://react.dev/learn/lifecycle-of-reactive-effects) — Read synchronization and resynchronization boundaries.
- **YouTube video:** [Tanner Linsley: Server state versus global state](https://www.youtube.com/watch?v=seU46c6Jz7E) — Focus on asynchronous server state and cache ownership.
- **YouTube video:** [Jake Archibald: In the loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Select tasks, microtasks, and rendering order.

## Practice

- Delay the first autocomplete request so it returns last.
- Change filters while a next-page request is in flight.
- Cancel obsolete work and guard against an unavoidable late response.

## Readiness check

Demonstrate that out-of-order responses cannot replace the current query’s results or append an unrelated page.

## Related topics

[Virtualization, search, and autocomplete](/specialization-paths/frontend-engineering-and-ux/virtualization-search-and-autocomplete/) · [Fetching, caching, and invalidation](/specialization-paths/frontend-engineering-and-ux/fetching-caching-and-invalidation/) · [DOM, events, and delegation](/specialization-paths/frontend-engineering-and-ux/dom-events-and-delegation/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
