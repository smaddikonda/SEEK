---
title: "Scope, closures, this, and prototypes"
description: "Passing a method as a callback can change behavior even when the function body is unchanged."
sidebar:
  order: 7
---

## Definition

Lexical scope determines which bindings a function can access; this depends on invocation form except for arrows’ lexical capture. Prototype chains provide property lookup and underlie class syntax.

## Why it matters

Passing a method as a callback can change behavior even when the function body is unchanged.

## What to know

- [ ] var hoisting versus let/const and temporal dead zones
- [ ] Closure capture and loop bindings
- [ ] Method/unbound calls, bind/call, and arrow this
- [ ] Prototype lookup, class methods, and own properties

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected guide/examples:** [MDN: Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures) — Trace lexical captures and loop binding.
- **Selected guide/examples:** [MDN: this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) — Compare call sites, bind, methods, and arrows.
- **Selected guide/examples:** [MDN: Prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain) — Follow property lookup and class/prototype relationships.
- **Selected guide/examples:** [MDN: Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) — Select parameters, rest arguments, and closure examples.
- **Selected guide/examples:** [MDN: Grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types) — Select declarations, types, coercion, and literals.
- **Selected guide/examples:** [MDN: Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects) — Select property keys, prototypes, and mutation.
- **YouTube video:** [Fireship: Closures](https://www.youtube.com/watch?v=vKJpN5FAeF4) — Review lexical capture with a small example.
- **YouTube video:** [Fireship: this](https://www.youtube.com/watch?v=YOlr79NaAtQ) — Compare method, unbound, and arrow behavior.

## Practice

- Predict a loop of callbacks using var and let.
- Pass a method as a callback and repair its receiver.
- Trace an inherited property through the prototype chain.

## Readiness check

Explain binding and lookup for a callback example without relying on a framework’s conventions.

## Related topics

[JavaScript syntax, functions, and modules](/specialization-paths/javascript-refresher/syntax-functions-and-modules/) · [Functional tools, iterators, and generators](/specialization-paths/javascript-refresher/functional-tools-and-iteration/) · [JavaScript runtime, memory, and workers](/specialization-paths/javascript-refresher/runtime-memory-and-workers/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
