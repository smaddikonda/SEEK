---
title: "JavaScript equality, coercion, and mutation"
description: "A convenient truthiness check can discard valid zero/false values or mistake a new object for an existing one."
sidebar:
  order: 5
---

## Definition

JavaScript has several equality relations with different coercion and numeric behavior. Reference identity, truthiness, shallow copies, nullish values, and mutation must be considered separately when implementing comparisons or state changes.

## Why it matters

A convenient truthiness check can discard valid zero/false values or mistake a new object for an existing one.

## What to know

- [ ] ==, ===, Object.is, and SameValueZero
- [ ] NaN, null/undefined, truthiness, and nullish defaults
- [ ] Reference identity and shallow/deep-copy limits
- [ ] Mutation during iteration and ownership boundaries

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected guide/examples:** [MDN: Equality comparisons](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness) — Compare strict equality, Object.is, and SameValueZero.
- **Selected guide/examples:** [MDN: NaN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN) — Distinguish numeric NaN checks and coercion.
- **Interactive lesson:** [JavaScript.info: Comparisons](https://javascript.info/comparison) — Work through coercion and null/undefined edge cases.
- **Interactive lesson:** [JavaScript.info: Object references and copying](https://javascript.info/object-copy) — Distinguish aliasing, shallow copies, and identity.
- **Selected guide/examples:** [MDN: Spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax) — Read shallow copying and argument expansion.
- **Selected guide/examples:** [MDN: Grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types) — Select declarations, types, coercion, and literals.
- **YouTube video:** [Kyle Simpson: Type coercion](https://www.youtube.com/watch?v=6F96SjxEI5E) — Select explicit versus implicit conversions and equality.
- **YouTube video:** [Web Dev Simplified: Copying array methods](https://www.youtube.com/watch?v=3CBD5JZJJKw) — Compare mutation with copying sort/reverse operations.

## Practice

- Compare falsy-but-valid values with missing values.
- Show why two structurally similar objects are different Map keys.
- Repair a shallow-copy bug involving nested arrays.

## Readiness check

Predict edge-case comparisons and demonstrate intentional defaults and mutation without relying on accidental coercion.

## Related topics

[Scope, closures, this, and prototypes](/specialization-paths/javascript-refresher/scope-this-and-prototypes/) · [Arrays, objects, Maps, and Sets](/specialization-paths/javascript-refresher/arrays-maps-and-sets/) · [TypeScript contracts and runtime limits](/specialization-paths/javascript-refresher/typescript-contracts/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
