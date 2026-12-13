---
title: "Functional tools, iterators, and generators"
description: "A compact pipeline may allocate heavily or hide an empty-input and mutation bug."
sidebar:
  order: 8
---

## Definition

JavaScript supports explicit loops and collection transformations alongside extensible iteration protocols. map/filter/reduce/flatMap, iterables, and generators differ in allocation, eagerness, side effects, and how they expose intermediate state.

## Why it matters

A compact pipeline may allocate heavily or hide an empty-input and mutation bug.

## What to know

- [ ] map/filter/reduce/flatMap and explicit-loop tradeoffs
- [ ] Iterable/iterator protocols and generator suspension
- [ ] for...of values versus for...in properties
- [ ] One-pass inputs, laziness, errors, and cleanup

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected guide/examples:** [MDN: Iterators and generators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators) — Implement an iterator protocol and a generator.
- **Selected guide/examples:** [MDN: for...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) — Compare values/iterables with property enumeration.
- **Selected guide/examples:** [MDN: Array.reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) — Choose an initial value and inspect empty inputs.
- **Selected guide/examples:** [MDN: Array.flatMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap) — Read one-level flattening and allocation implications.
- **Interactive lesson:** [JavaScript.info: Array methods](https://javascript.info/array-methods) — Practice searching, sorting, transforming, and iteration.
- **Selected guide/examples:** [MDN: Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) — Select parameters, rest arguments, and closure examples.
- **YouTube video:** [Fun Fun Function: Generators](https://www.youtube.com/watch?v=QOnUcU8U_XE) — Follow suspension, yield, and consumption.
- **YouTube video:** [Fun Fun Function: Iterators](https://www.youtube.com/watch?v=W4brAobC2Hc) — Build and consume a custom iterator.

## Practice

- Implement a small custom iterable and generator.
- Rewrite a transformation as a readable loop and a pipeline.
- Handle an empty reduce input and document any mutation.

## Readiness check

Demonstrate correct iteration over a one-pass source and justify the chosen transformation style.

## Related topics

[Promises and event-loop scheduling](/specialization-paths/javascript-refresher/promises-and-event-loop/) · [Arrays, objects, Maps, and Sets](/specialization-paths/javascript-refresher/arrays-maps-and-sets/) · [Scope, closures, this, and prototypes](/specialization-paths/javascript-refresher/scope-this-and-prototypes/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
