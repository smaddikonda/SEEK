---
title: "Offline behavior and synchronization"
description: "A reconnect can duplicate actions or overwrite newer data if offline work lacks identity and conflict handling."
sidebar:
  order: 38
---

## What it is

Offline-capable applications separate locally available reads from queued or rejected writes and reconcile changes when connectivity returns. Service-worker caching, client persistence, and server conflict rules solve distinct parts of the problem.

## Why it matters

A reconnect can duplicate actions or overwrite newer data if offline work lacks identity and conflict handling.

## What to know

- [ ] Service-worker lifecycle and resource caching strategies
- [ ] Local drafts, queued writes, and idempotent replay
- [ ] Conflicts, tombstones, retries, and version compatibility
- [ ] Network uncertainty, update prompts, and sync support limits

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · YouTube video:** [Chrome: Introduction to service workers](https://www.youtube.com/watch?v=jVfXiv03y5c) — Follow install, update, and offline behavior.
- **Selected guide:** [MDN: Service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) — Read install, activate, fetch, and update behavior.
- **Short lesson:** [web.dev: Offline cookbook](https://web.dev/articles/offline-cookbook) — Choose caching strategies for different resource types.
- **Short lesson:** [web.dev: Service-worker lifecycle](https://web.dev/articles/service-worker-lifecycle) — Test waiting, activation, and old clients.
- **Selected guide:** [MDN: IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB) — Read transactions and structured persistence.
- **Selected guide:** [MDN: Background synchronization](https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API) — Read support limits and retry behavior.
- **Worked example:** [TanStack Query: Optimistic updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates) — Snapshot, update, rollback, and reconcile.
- **YouTube video:** [Chrome: Working with IndexedDB](https://www.youtube.com/watch?v=vCumk1sXHcY) — Compare persistent data with navigation state.

## Practice

- Read cached content while offline without implying it is fresh.
- Queue an edit, reconnect twice, and prevent duplicate application.
- Update a service worker while an old tab has an unsent draft.

## Readiness check

Demonstrate safe reconnection, explicit conflicts, and upgrade behavior without silently losing or duplicating user work.

## Related topics

- [Offline-first apps, synchronization, and conflicts](/specialization-paths/mobile-application-engineering/offline-first-and-sync/)
- [Browser storage and navigation](/specialization-paths/frontend-engineering-and-ux/storage-and-navigation/)
- [Real-time updates and collaborative interfaces](/specialization-paths/frontend-engineering-and-ux/realtime-and-collaboration/)
- [Frontend observability and safe releases](/specialization-paths/frontend-engineering-and-ux/frontend-observability-and-releases/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)
