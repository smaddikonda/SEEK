---
title: "Complex workflows and data-heavy tables"
description: "A dense interface becomes unreliable when selection, permissions, or unsaved work loses its meaning."
sidebar:
  order: 36
---

## What it is

Complex interfaces coordinate task progress, permissions, large datasets, and changing server state. Tables and interactive grids have different semantics and interaction requirements; explicit data identity and workflow transitions preserve user context.

## Why it matters

A dense interface becomes unreliable when selection, permissions, or unsaved work loses its meaning.

## What to know

- [ ] Workflow states, drafts, validation, and partial failure
- [ ] Tables versus grids and accessible header relationships
- [ ] Stable row IDs, selection, sorting, and server pagination
- [ ] Multi-tenant permissions and authorization at action boundaries

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Practical tutorial:** [WAI: Tables tutorial](https://www.w3.org/WAI/tutorials/tables/) — Associate headers and captions with data.
- **Practical tutorial:** [WAI: Grid pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) — Distinguish a data table from an interactive grid.
- **Worked guide:** [TanStack Table: Overview](https://tanstack.com/table/latest/docs/overview) — Read headless responsibilities and data/column modeling.
- **Worked guide:** [TanStack Table: Rows](https://tanstack.com/table/latest/docs/guide/rows) — Preserve stable row identity across filtering and pagination.
- **Worked tutorial:** [XState: State machines](https://stately.ai/docs/xstate/v5/machines) — Model events, transitions, and explicit states.
- **Worked example:** [TanStack Query: Paginated queries](https://tanstack.com/query/latest/docs/framework/react/guides/paginated-queries) — Keep page identity and loading behavior coherent.
- **YouTube video:** [Tanner Linsley: Server state versus global state](https://www.youtube.com/watch?v=seU46c6Jz7E) — Focus on asynchronous server state and cache ownership.
- **YouTube video:** [Chrome: What is focus?](https://www.youtube.com/watch?v=EFv9ubbZLKw) — Watch keyboard focus and navigation behavior.

## Practice

- Design a multi-step approval flow with saved drafts.
- Keep selected rows stable while sorting and paginating.
- Compare a read-only table with an editable grid.

## Readiness check

Demonstrate a task-preserving workflow and data view under paging, permission changes, validation errors, and partial completion.

## Related topics

- [State ownership and transitions](/specialization-paths/frontend-engineering-and-ux/state-ownership-and-transitions/)
- [Virtualization, search, and autocomplete](/specialization-paths/frontend-engineering-and-ux/virtualization-search-and-autocomplete/)
- [Interaction design, feedback, and recovery](/specialization-paths/frontend-engineering-and-ux/interaction-and-recovery/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)
