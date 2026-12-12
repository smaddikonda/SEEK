---
title: "Sorting and comparators"
description: "Concepts, resources, and practice for sorting and comparators."
sidebar:
  order: 9
---

## Definition

Sorting arranges values according to an ordering relation. A comparator encodes that relation, often combining multiple fields and explicit tie-breakers. Correctness depends on consistency, including transitivity and how equivalent values are treated.

Stable sorting preserves the original relative order of equivalent elements when the implementation promises it. Ordered sets and maps can use ordering to determine key equivalence, which may differ from an object’s equality definition. A short comparator that subtracts integers can be incorrect when subtraction overflows.

## Why it matters

Producing predictable ordering in reports, heaps, and ordered collections.

## What to know

- [ ] Natural versus custom ordering
- [ ] Comparator consistency, transitivity, and ties
- [ ] Stable versus unstable sorting
- [ ] Null handling, numeric edge cases, and locale-sensitive order
- [ ] Ordered-collection equivalence and multi-field comparison

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Collections and numeric behavior.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Hands-on guide:** [Python: Sorting Techniques](https://docs.python.org/3/howto/sorting.html) — Work key functions, stable sorting, multi-field order, and comparator conversion.
- **Worked reference:** [MDN: Array.prototype.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) — Read comparator constraints, stability, in-place mutation, and numeric-sort examples.
- **Guide:** [MDN: Equality Comparisons and Sameness](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness) — Compare strict equality, Object.is, SameValueZero, and collection behavior.
- **University reading:** [MIT Software Construction: Equality](https://web.mit.edu/6.031/www/sp21/classes/15-equality/) — Compare identity, observational equality, hashing, and mutable-key hazards.
- **Tutorial:** [Python Tutorial: Floating-Point Arithmetic](https://docs.python.org/3/tutorial/floatingpoint.html) — Observe representation error, rounding, and why display precision is not exactness.
- **YouTube conference talk:** [Devoxx: Java Collections Puzzlers](https://www.youtube.com/watch?v=w6hhjg_gt_M) — Use concrete collection edge cases to challenge assumptions about equality, ordering, and mutation.
- **University reading:** [MIT Software Construction: Testing](https://web.mit.edu/6.031/www/sp21/classes/03-testing/) — Use partitions, boundary cases, and test selection; work the small examples.
- **YouTube tutorial:** [Java: Write Efficient, Bug-free and Simple Comparators — JEP Café 17](https://www.youtube.com/watch?v=lFbBI85oTnY) — Build chained comparisons and avoid subtle comparator and arithmetic mistakes.

- **Reference:** [Java Comparator API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Comparator.html) — Specify consistent ordering and tie-breakers. <a class="resource-details" href="/start-here/resource-catalog/#comparator-java" aria-label="Resource details for Java Comparator API">Resource details</a>

## Practice

- Sort jobs by priority, then creation time, then identifier with explicit tie handling.
- Construct a comparator that overflows or violates transitivity; replace it and test boundaries.
- Compare duplicate handling in a hash set and an ordered set when ordering differs from equality.

## Readiness check

State the ordering contract and verify it across ties, extreme values, and collection use.

## Related topics

[Equality and hashing](/technical-foundations/programming-language-fluency/equality-and-hashing/) · [Numeric behavior and overflow](/technical-foundations/programming-language-fluency/numeric-behavior-and-overflow/) · [Standard collections](/technical-foundations/programming-language-fluency/standard-collections/)

[Back to Programming language fluency](/technical-foundations/programming-language-fluency/)

_Resources reviewed: December 12, 2026._

