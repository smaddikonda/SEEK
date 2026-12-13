---
title: "JavaScript and TypeScript in the browser"
description: "A type-correct component can still retain stale state or block the browser."
sidebar:
  order: 12
---

## Definition

Browser applications combine JavaScript execution and DOM lifecycles with TypeScript’s compile-time analysis. Understanding closures, module boundaries, references, scheduling, and narrowing prevents framework abstractions from concealing basic runtime behavior.

## Why it matters

A type-correct component can still retain stale state or block the browser.

## What to know

- [ ] Scope, closures, prototypes, modules, and reference identity
- [ ] Promises, tasks, microtasks, and event-loop scheduling
- [ ] Cancellation, rejected work, and listener cleanup
- [ ] Narrowing, generics, and discriminated unions

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic HTML, CSS, JavaScript, and HTTP; use the linked topics to fill gaps.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the named sections of longer resources; older videos explain concepts, while current documentation governs APIs and support.

- **Selected guide:** [MDN: Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures) — Read captured state and listener lifetimes.
- **Selected guide:** [MDN: JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) — Use explicit imports and module boundaries.
- **Selected guide:** [MDN: Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) — Handle chaining, failures, and concurrent work.
- **Worked handbook section:** [TypeScript: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — Read control-flow analysis and discriminated unions.
- **Worked handbook section:** [TypeScript: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) — Use type parameters to preserve relationships.
- **Selected guide:** [MDN: AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) — Cancel requests and clean up obsolete work.
- **YouTube video:** [Jake Archibald: In the loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Select tasks, microtasks, and rendering order.
- **YouTube video:** [Fireship: TypeScript introduction](https://www.youtube.com/watch?v=zQnBQ4tB3ZA) — Contrast compile-time types with runtime JavaScript.

## Practice

- Reproduce a stale closure in an event listener.
- Explain the order of promise, timer, and rendering work.
- Represent loading/success/error states as a discriminated union.

## Readiness check

Trace a browser interaction through asynchronous work and explain which guarantees exist only at compile time.

## Related topics

[DOM, events, and delegation](/specialization-paths/frontend-engineering-and-ux/dom-events-and-delegation/) · [Runtime validation at boundaries](/specialization-paths/frontend-engineering-and-ux/runtime-boundary-validation/) · [Pagination and asynchronous races](/specialization-paths/frontend-engineering-and-ux/pagination-and-async-races/)

[Back to Frontend engineering and user experience](/specialization-paths/frontend-engineering-and-ux/)

_Resources reviewed: December 12, 2026._
