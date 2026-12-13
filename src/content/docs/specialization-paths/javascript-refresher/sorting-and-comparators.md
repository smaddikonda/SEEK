---
title: "JavaScript sorting and comparators"
description: "Numeric arrays can appear correctly sorted on small examples while failing on ordinary multi-digit values."
sidebar:
  order: 4
---

## Definition

JavaScript’s default array sort compares string representations unless supplied a comparator. Sorting mutates the original array, while copying alternatives require runtime support; comparator consistency and stable tie policies remain essential.

## Why it matters

Numeric arrays can appear correctly sorted on small examples while failing on ordinary multi-digit values.

## What to know

- [ ] Lexicographic default versus numeric/custom comparison
- [ ] Comparator sign, consistency, stable ties, and missing values
- [ ] sort mutation versus toSorted and copied arrays
- [ ] Locale-sensitive text and explicit normalization policy

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected guide/examples:** [MDN: Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) — Read default string ordering, stability, and comparator rules.
- **Selected guide/examples:** [MDN: Array.toSorted](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted) — Compare copying sort with in-place mutation; check support.
- **Interactive lesson:** [JavaScript.info: Array methods](https://javascript.info/array-methods) — Practice searching, sorting, transforming, and iteration.
- **Interactive lesson:** [JavaScript.info: Object references and copying](https://javascript.info/object-copy) — Distinguish aliasing, shallow copies, and identity.
- **Selected guide/examples:** [MDN: Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) — Select safe integers, floating point, and bounds.
- **Selected guide/examples:** [MDN: Equality comparisons](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness) — Compare strict equality, Object.is, and SameValueZero.
- **YouTube video:** [Web Dev Simplified: Copying array methods](https://www.youtube.com/watch?v=3CBD5JZJJKw) — Compare mutation with copying sort/reverse operations.
- **YouTube video:** [Syntax: Maps and sets](https://www.youtube.com/watch?v=De6JOU9yaGM) — Compare keys, membership, and object/array alternatives.

## Practice

- Sort numeric values including negatives and multi-digit numbers.
- Sort records by multiple fields without mutating shared input.
- Define a policy for NaN and missing fields.

## Readiness check

Demonstrate correct deterministic ordering and the intended mutation behavior on edge inputs.

## Related topics

[JavaScript numbers, BigInt, and bitwise operations](/specialization-paths/javascript-refresher/numbers-bigint-and-bitwise/) · [JavaScript equality, coercion, and mutation](/specialization-paths/javascript-refresher/equality-coercion-and-mutation/) · [JavaScript queues, deques, and heaps](/specialization-paths/javascript-refresher/queues-heaps-and-priorities/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
