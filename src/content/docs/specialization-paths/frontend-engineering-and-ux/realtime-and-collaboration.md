---
title: "Real-time updates and collaborative interfaces"
description: "A live connection alone does not prevent lost edits, duplicate updates, or stale views."
sidebar:
  order: 24
---

## Definition

Real-time interfaces integrate remote changes while users continue working locally. Transport reconnection, event ordering, versioning, presence, and conflict handling determine whether the displayed state converges meaningfully.

## Why it matters

A live connection alone does not prevent lost edits, duplicate updates, or stale views.

## What to know

- [ ] WebSockets versus SSE and reconnect policy
- [ ] Event IDs, deduplication, ordering, and resynchronization
- [ ] Optimistic edits, versions, and conflict resolution
- [ ] Presence versus durable state; CRDT tradeoffs

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Selected guide:** [MDN: WebSocket client](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_client_applications) — Implement connection lifecycle and failure handling.
- **Selected guide:** [MDN: Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) — Read reconnects, event IDs, and stream consumption.
- **Worked tutorial:** [Yjs: Collaborative editor](https://docs.yjs.dev/getting-started/a-collaborative-editor) — Trace shared types, providers, and document updates.
- **Worked tutorial:** [Yjs: Awareness and presence](https://docs.yjs.dev/getting-started/adding-awareness) — Keep transient presence separate from durable content.
- **Worked example:** [TanStack Query: Optimistic updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates) — Snapshot, update, rollback, and reconcile.
- **Worked example:** [TanStack Query: Invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation) — Invalidate scoped data after a mutation.
- **YouTube discussion:** [Kevin Jahns: Real-time collaborative editing](https://www.youtube.com/watch?v=qCBr3CxGo30) — Select conflict resolution and CRDT versus OT tradeoffs.
- **YouTube technical discussion:** [Kevin Jahns: Yjs deep dive](https://www.youtube.com/watch?v=aVTOKGLFuLo) — Select shared-data representation and synchronization; use current docs for APIs.

## Practice

- Disconnect a live view and recover missed events.
- Apply concurrent edits and show an explicit resolution policy.
- Keep cursor presence transient while preserving document changes.

## Readiness check

Demonstrate reconnect and concurrent-edit behavior with no silent loss, duplicated actions, or misleading presence state.

## Related topics

[Offline behavior and synchronization](/specialization-paths/frontend-engineering-and-ux/offline-and-synchronization/) · [Optimistic updates and recovery](/specialization-paths/frontend-engineering-and-ux/optimistic-updates-and-recovery/) · [State ownership and transitions](/specialization-paths/frontend-engineering-and-ux/state-ownership-and-transitions/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
