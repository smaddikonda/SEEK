---
title: "Optimistic updates and recovery"
description: "Immediate feedback must not silently turn an unconfirmed operation into an apparent durable result."
sidebar:
  order: 23
---

## Definition

Optimistic updates predict a successful server mutation to provide immediate feedback. They require an explicit rollback or reconciliation policy for rejection, concurrent changes, duplicate actions, and partial success.

## Why it matters

Immediate feedback must not silently turn an unconfirmed operation into an apparent durable result.

## What to know

- [ ] Pending, confirmed, failed, and conflict states
- [ ] Snapshots, rollback, invalidation, and server reconciliation
- [ ] Concurrent mutations, idempotency, and ordering
- [ ] Undo, retry, and preserving user work

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Worked example:** [TanStack Query: Optimistic updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates) — Snapshot, update, rollback, and reconcile.
- **Worked example:** [TanStack Query: Invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation) — Invalidate scoped data after a mutation.
- **Worked example:** [TanStack Query: Query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys) — Represent all data dependencies in the cache key.
- **Worked tutorial:** [React: Reducers and context](https://react.dev/learn/scaling-up-with-reducer-and-context) — Keep transitions explicit and scopes understandable.
- **Practical tutorial:** [WAI: User notifications in forms](https://www.w3.org/WAI/tutorials/forms/notifications/) — Show and associate actionable validation errors.
- **Illustrated article:** [Nielsen Norman Group: Ten usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) — Select status visibility, error prevention, and user control.
- **YouTube video:** [Tanner Linsley: Server state versus global state](https://www.youtube.com/watch?v=seU46c6Jz7E) — Focus on asynchronous server state and cache ownership.
- **YouTube video:** [Tanner Linsley: All about React Query](https://www.youtube.com/watch?v=DocXo3gqGdI) — Select fetching, stale data, and cache updates.

## Practice

- Implement optimistic editing with an explicit pending state.
- Reject a mutation and restore the correct prior value.
- Reconcile two edits that finish in the opposite order.

## Readiness check

Demonstrate responsive updates and truthful recovery under rejection, concurrency, and uncertain server completion.

## Related topics

[Real-time updates and collaborative interfaces](/specialization-paths/frontend-engineering-and-ux/realtime-and-collaboration/) · [Interaction design, feedback, and recovery](/specialization-paths/frontend-engineering-and-ux/interaction-and-recovery/) · [Offline behavior and synchronization](/specialization-paths/frontend-engineering-and-ux/offline-and-synchronization/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
