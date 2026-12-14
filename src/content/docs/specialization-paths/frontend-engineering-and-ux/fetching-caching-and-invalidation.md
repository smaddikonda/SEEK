---
title: "Fetching, caching, and invalidation"
description: "A fast cached response can still be wrong for the user, tenant, or current query."
sidebar:
  order: 21
---

## What it is

Server-state management coordinates asynchronous reads with freshness, identity, and update policies. Cache keys describe dependencies; invalidation and reconciliation keep displayed data aligned with authoritative server state.

## Why it matters

A fast cached response can still be wrong for the user, tenant, or current query.

## What to know

- [ ] Query keys, freshness, deduplication, and refetch rules
- [ ] Request errors, cancellation, and retry budgets
- [ ] Scoped invalidation and mutation reconciliation
- [ ] Server cache versus local/URL state

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Worked example:** [TanStack Query: Important defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults) — Read freshness, retries, and refetch behavior.
- **Worked example:** [TanStack Query: Invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation) — Invalidate scoped data after a mutation.
- **Worked example:** [TanStack Query: Query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys) — Represent all data dependencies in the cache key.
- **Selected guide:** [MDN: Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — Handle HTTP errors, credentials, and abort signals.
- **Worked example:** [TanStack Query: Query cancellation](https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation) — Use cancellation without assuming server rollback.
- **Worked tutorial:** [React: Choosing state structure](https://react.dev/learn/choosing-the-state-structure) — Avoid duplication, contradictions, and deep nesting.
- **YouTube video:** [Tanner Linsley: Server state versus global state](https://www.youtube.com/watch?v=seU46c6Jz7E) — Focus on asynchronous server state and cache ownership.
- **YouTube video:** [Tanner Linsley: All about React Query](https://www.youtube.com/watch?v=DocXo3gqGdI) — Select fetching, stale data, and cache updates.

## Practice

- Cache a paginated query with all dependencies in its key.
- Update an entity and invalidate only affected views.
- Switch tenants and prove cached results cannot cross the boundary.

## Readiness check

Demonstrate correct freshness and invalidation behavior under mutation, reconnect, and account changes.

## Related topics

- [Pagination and asynchronous races](/specialization-paths/frontend-engineering-and-ux/pagination-and-async-races/)
- [Optimistic updates and recovery](/specialization-paths/frontend-engineering-and-ux/optimistic-updates-and-recovery/)
- [State ownership and transitions](/specialization-paths/frontend-engineering-and-ux/state-ownership-and-transitions/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)
