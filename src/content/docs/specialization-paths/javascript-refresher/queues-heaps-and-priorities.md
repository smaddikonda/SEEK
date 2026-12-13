---
title: "JavaScript queues, deques, and heaps"
description: "Missing a suitable container should not force quadratic traversal or repeated full sorting."
sidebar:
  order: 3
---

## Definition

Interview environments may require implementing queues and priority queues directly. A head-index queue or ring buffer avoids repeated front shifting, while a binary heap maintains a comparator-defined extremum with bounded update cost.

## Why it matters

Missing a suitable container should not force quadratic traversal or repeated full sorting.

## What to know

- [ ] Array.shift movement and head-index/ring-buffer queues
- [ ] Heap representation, sift-up/down, and comparator invariants
- [ ] Stable ties, stale entries, and min/max orientation
- [ ] Amortized cost, storage compaction, and runtime-provided APIs

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked implementation:** [JavaScript Algorithms: Binary heap](https://github.com/trekhleb/javascript-algorithms/tree/master/src/data-structures/heap) — Inspect sift operations and tests; implement your own version.
- **Worked implementation:** [JavaScript Algorithms: Queue](https://github.com/trekhleb/javascript-algorithms/tree/master/src/data-structures/queue) — Compare linked queue operations with shifting an array.
- **Selected guide/examples:** [MDN: Array.shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift) — Examine element movement before using it in a queue.
- **Selected guide/examples:** [MDN: Indexed collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections) — Compare arrays, traversal, and typed arrays.
- **Interactive lesson:** [JavaScript.info: Array](https://javascript.info/array) — Compare stack/queue operations and their costs.
- **University lesson:** [Princeton: Priority queues and binary heaps](https://algs4.cs.princeton.edu/24pq/) — Select binary heap representation, sift operations, and invariants.
- **YouTube video:** [JavaScript binary-heap implementation](https://www.youtube.com/watch?v=ifNlv0N5wT8) — Follow sift-up, sift-down, and comparator behavior.
- **YouTube video:** [William Fiset: Priority queues and heaps](https://www.youtube.com/watch?v=HCEr35qpawQ) — Compare heap invariants and min/max orientation.

## Practice

- Implement and test a comparator-based binary heap.
- Use a head-index queue for BFS and release consumed references.
- Maintain bounded top-K results without sorting after each insertion.

## Readiness check

Implement queue and heap operations from memory and justify correctness and amortized operation costs.

## Related topics

[JavaScript sorting and comparators](/specialization-paths/javascript-refresher/sorting-and-comparators/) · [Arrays, objects, Maps, and Sets](/specialization-paths/javascript-refresher/arrays-maps-and-sets/) · [JavaScript implementation milestone](/specialization-paths/javascript-refresher/implementation-milestone/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
