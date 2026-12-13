---
title: "Java sorting and comparators"
description: "A short subtraction comparator can overflow or collapse distinct values in a sorted set."
sidebar:
  order: 3
---

## Definition

Comparators define an ordering policy distinct from equality. Sorting, ordered collections, and priority queues rely on consistent comparisons, including tie handling and overflow-safe numeric ordering.

## Why it matters

A short subtraction comparator can overflow or collapse distinct values in a sorted set.

## What to know

- [ ] Comparable versus Comparator and contract requirements
- [ ] comparing, thenComparing, reversed, and object-sort stability
- [ ] Integer.compare instead of subtraction; null policy
- [ ] TreeSet/TreeMap consistency with equals and binary-search preconditions

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected API examples:** [Java API: Comparator](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html) — Select comparing, thenComparing, and reversed.
- **Selected API examples:** [Java API: Arrays](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html) — Select sort, binarySearch, and array equality.
- **Selected API examples:** [Java API: Collections](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collections.html) — Select sort, binarySearch, and wrappers.
- **Selected API examples:** [Java API: Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html) — Select compare, parsing, bounds, and boxing behavior.
- **Worked guide:** [Dev.java: Sorted maps](https://dev.java/learn/api/collections-and-streams/collections-framework/sorted-maps/) — Read ordering and range-query examples.
- **Worked guide:** [Dev.java: Lists](https://dev.java/learn/api/collections-and-streams/collections-framework/lists/) — Select access, insertion, and traversal behavior.
- **YouTube video:** [Java: Comparable and Comparator](https://www.youtube.com/watch?v=5VW1hFjuq7Q) — Compare natural order with explicit ordering policies.
- **YouTube video:** [Java: Sequenced collections](https://www.youtube.com/watch?v=9G_0el3RWPE) — Compare ordered collection contracts introduced in Java 21.

## Practice

- Sort records by two fields with a deterministic tie policy.
- Break a subtraction comparator using extreme integers.
- Search a sorted range using the same ordering that created it.

## Readiness check

Demonstrate correct ordering under ties, extreme values, and collection/search operations.

## Related topics

[Java numbers, overflow, and boxing](/specialization-paths/java-refresher/numbers-overflow-and-boxing/) · [Java equality, hashing, and mutation](/specialization-paths/java-refresher/equality-hashing-and-mutation/) · [Java collections and complexity](/specialization-paths/java-refresher/collections-and-complexity/)

[Back to Java refresher](/specialization-paths/java-refresher/)

_Resources reviewed: December 12, 2026._
