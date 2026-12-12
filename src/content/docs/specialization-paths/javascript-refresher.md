---
title: JavaScript refresher
description: An optional language path for readers who choose JavaScript or TypeScript as their interview language.
sidebar:
  order: 5
---

For readers who choose JavaScript or TypeScript. Pair it with [Coding and problem solving](/technical-foundations/coding-and-problem-solving/) instead of studying the language separately first.

## Concept inventory

- [ ] Types, strings, arrays, objects, functions, classes, destructuring, spread and rest, modules
- [ ] `Array`, `Map`, `Set`, `Object`, and when to use `Map` over a plain object
- [ ] Missing built-ins: no heap or deque, `Array.prototype.shift` cost, writing your own priority queue
- [ ] Sorting: default `sort` is lexicographic, comparator functions, stability
- [ ] Correctness traps: `==` versus `===`, `NaN`, `null` versus `undefined`, truthiness, `var` hoisting, reference equality of objects and arrays, mutation during iteration
- [ ] Numeric behavior: IEEE 754 doubles, safe integer range, `BigInt`, bitwise operators on 32-bit integers
- [ ] Scope and closures, `this` binding, arrow functions, prototypes
- [ ] Functional tools: `map`, `filter`, `reduce`, `flatMap`, and when an explicit loop is clearer
- [ ] Asynchrony: the event loop, microtasks versus macrotasks, callbacks, promises, `async` and `await`, error propagation, `Promise.all` and `Promise.allSettled`
- [ ] Iterators and generators, `for...of` versus `for...in`
- [ ] Runtime: V8 memory model, garbage collection, Node.js versus browser environments, blocking the event loop, worker threads
- [ ] TypeScript: structural typing, unions and narrowing, generics, `unknown` versus `any`
- [ ] Testing and tooling: Jest or Vitest, linting, bundlers, debugging with DevTools or the Node inspector

## Milestone

Implement BFS, a heap-based top-K solution, binary search, and an LRU cache without basic API lookups. Include a hand-written priority queue.

References to curate: [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) and [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) (official).
