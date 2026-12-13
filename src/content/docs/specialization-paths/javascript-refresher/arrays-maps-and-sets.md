---
title: "Arrays, objects, Maps, and Sets"
description: "Object-key coercion and reference identity can invalidate a superficially correct solution."
sidebar:
  order: 2
---

## Definition

JavaScript arrays model indexed sequences, objects expose properties, and Map/Set provide keyed collections with explicit equality and iteration behavior. Container selection should reflect required operations and key semantics.

## Why it matters

Object-key coercion and reference identity can invalidate a superficially correct solution.

## What to know

- [ ] Array versus object versus Map and Set
- [ ] String/symbol object keys versus arbitrary Map keys
- [ ] Insertion order, SameValueZero, and reference-valued keys
- [ ] Membership, traversal, mutation, and complexity assumptions

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected guide/examples:** [MDN: Indexed collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections) — Compare arrays, traversal, and typed arrays.
- **Selected guide/examples:** [MDN: Keyed collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections) — Compare Map/Set with object-property storage.
- **Selected guide/examples:** [MDN: Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) — Read key equality and insertion-order behavior.
- **Selected guide/examples:** [MDN: Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) — Read membership and value-equality rules.
- **Selected guide/examples:** [MDN: Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects) — Select property keys, prototypes, and mutation.
- **Selected guide/examples:** [MDN: for...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) — Compare values/iterables with property enumeration.
- **YouTube video:** [Syntax: Maps and sets](https://www.youtube.com/watch?v=De6JOU9yaGM) — Compare keys, membership, and object/array alternatives.
- **YouTube video:** [Fun Fun Function: Iterators](https://www.youtube.com/watch?v=W4brAobC2Hc) — Build and consume a custom iterator.

## Practice

- Count frequencies using Map and compare an object implementation.
- Deduplicate primitive values and separately handle object identities.
- Explain array holes and property enumeration versus value iteration.

## Readiness check

Choose the right container and demonstrate ordering, membership, and key behavior on edge cases.

## Related topics

[JavaScript equality, coercion, and mutation](/specialization-paths/javascript-refresher/equality-coercion-and-mutation/) · [JavaScript queues, deques, and heaps](/specialization-paths/javascript-refresher/queues-heaps-and-priorities/) · [JavaScript implementation milestone](/specialization-paths/javascript-refresher/implementation-milestone/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
