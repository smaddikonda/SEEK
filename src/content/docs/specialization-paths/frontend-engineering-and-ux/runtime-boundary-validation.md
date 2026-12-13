---
title: "Runtime validation at boundaries"
description: "Unvalidated data can corrupt UI state or reach unsafe rendering and action paths."
sidebar:
  order: 13
---

## Definition

Runtime validation checks data entering an application through APIs, storage, URLs, messages, or forms. Type declarations and JSON parsing alone cannot establish that external values satisfy a domain contract.

## Why it matters

Unvalidated data can corrupt UI state or reach unsafe rendering and action paths.

## What to know

- [ ] unknown versus asserted static types
- [ ] Schema parsing, discriminated results, and refinements
- [ ] Versioned API/storage contracts and migration
- [ ] Safe failure messages, telemetry, and trust boundaries

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Code tutorial:** [Zod: Basics](https://zod.dev/basics) — Parse untrusted input and handle validation errors.
- **Selected examples:** [Zod: Defining schemas](https://zod.dev/api) — Select objects, unions, refinements, and transforms.
- **Worked handbook section:** [TypeScript: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — Read control-flow analysis and discriminated unions.
- **Selected guide:** [MDN: JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) — Distinguish successful parsing from valid application data.
- **Selected guide:** [MDN: Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — Handle HTTP errors, credentials, and abort signals.
- **Practical tutorial:** [WAI: User notifications in forms](https://www.w3.org/WAI/tutorials/forms/notifications/) — Show and associate actionable validation errors.
- **YouTube video:** [Fireship: TypeScript introduction](https://www.youtube.com/watch?v=zQnBQ4tB3ZA) — Contrast compile-time types with runtime JavaScript.
- **YouTube video:** [Chrome: Find form issues with DevTools](https://www.youtube.com/watch?v=Rb-LALxgsfY) — Watch autofill, validation, and inspection.

## Practice

- Validate an API response before updating state.
- Load an obsolete draft format and migrate or reject it.
- Handle a malformed query parameter without crashing the route.

## Readiness check

Demonstrate boundary rejection and recovery for malformed, outdated, and semantically invalid data.

## Related topics

[Forms and native validation](/specialization-paths/frontend-engineering-and-ux/forms-and-validation/) · [Browser security and safe rendering](/specialization-paths/frontend-engineering-and-ux/browser-security-and-safe-rendering/) · [Fetching, caching, and invalidation](/specialization-paths/frontend-engineering-and-ux/fetching-caching-and-invalidation/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
