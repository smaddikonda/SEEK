---
title: "Virtualization, search, and autocomplete"
description: "A fast list is not useful if users cannot navigate, select, or find its contents."
sidebar:
  order: 37
---

## Definition

Virtualization renders a bounded visible range rather than every item. Search and autocomplete combine result freshness, keyboard interaction, and accessible selection; optimizing rendering must preserve discoverability and user context.

## Why it matters

A fast list is not useful if users cannot navigate, select, or find its contents.

## What to know

- [ ] Windowing, overscan, measurement, and stable item IDs
- [ ] Debouncing, cancellation, and out-of-order responses
- [ ] Combobox keyboard behavior and active-descendant state
- [ ] Accessibility, browser find, scrolling, and large-result tradeoffs

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Worked tutorial:** [TanStack Virtual: Introduction](https://tanstack.com/virtual/latest/docs/introduction) — Read range rendering, measurement, and scroll ownership.
- **Short lesson:** [web.dev: Virtualize large lists](https://web.dev/articles/virtualize-long-lists-react-window) — Compare windowing and overscan with real rendering cost.
- **Practical tutorial:** [WAI: Combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) — Implement names, keyboard navigation, and selection.
- **Worked example:** [TanStack Query: Query cancellation](https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation) — Use cancellation without assuming server rollback.
- **Worked guide:** [TanStack Table: Rows](https://tanstack.com/table/latest/docs/guide/rows) — Preserve stable row identity across filtering and pagination.
- **Short lesson:** [web.dev: Optimize long tasks](https://web.dev/articles/optimize-long-tasks) — Break work into useful scheduling boundaries.
- **YouTube creator interview:** [Tanner Linsley: TanStack and large-list performance](https://www.youtube.com/watch?v=l6LbRN0wNqQ) — Select the TanStack Virtual and headless-component discussion.
- **YouTube video:** [Chrome: What is focus?](https://www.youtube.com/watch?v=EFv9ubbZLKw) — Watch keyboard focus and navigation behavior.

## Practice

- Virtualize a large result list and measure rendering cost.
- Build an autocomplete with delayed out-of-order responses.
- Keep focus and selection stable when results are replaced.

## Readiness check

Demonstrate responsive results with correct keyboard selection, current-query data, and documented virtualization limitations.

## Related topics

[Pagination and asynchronous races](/specialization-paths/frontend-engineering-and-ux/pagination-and-async-races/) · [Workers and off-main-thread work](/specialization-paths/frontend-engineering-and-ux/workers-and-off-main-thread-work/) · [Keyboard navigation, focus, and dialogs](/specialization-paths/frontend-engineering-and-ux/keyboard-focus-and-dialogs/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
