---
title: "Python heaps, priorities, and bisect"
description: "Priority and sorted-search APIs do not provide interchangeable ordering or complexity guarantees."
sidebar:
  order: 3
---

## Definition

heapq maintains heap order over a list; bisect finds insertion boundaries in sorted sequences. Heap orientation, stable tie-breakers, comparable entries, and list insertion cost must be handled explicitly.

## Why it matters

Priority and sorted-search APIs do not provide interchangeable ordering or complexity guarantees.

## What to know

- [ ] Heapify/push/pop, replacement, and top-K
- [ ] Tuple priorities, tie counters, and non-comparable payloads
- [ ] Min-heaps versus public max-heap APIs added in Python 3.14
- [ ] bisect_left/right boundaries; O(n) list insertion

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: heapq](https://docs.python.org/3/library/heapq.html) — Read priority queues and version notes for max-heaps.
- **Worked documentation:** [Python: bisect](https://docs.python.org/3/library/bisect.html) — Distinguish logarithmic search from linear list insertion.
- **Worked documentation:** [Python: collections](https://docs.python.org/3/library/collections.html) — Select deque, Counter, defaultdict, and OrderedDict.
- **Worked documentation:** [Python: Sorting HOWTO](https://docs.python.org/3/howto/sorting.html) — Read keys, stable ordering, and multi-stage sorting.
- **Worked documentation:** [Python: Built-in types](https://docs.python.org/3/library/stdtypes.html) — Select sequences, mappings, sets, and comparison behavior.
- **University lesson:** [Princeton: Priority queues and binary heaps](https://algs4.cs.princeton.edu/24pq/) — Select binary heap representation, sift operations, and invariants.
- **YouTube video:** [Python: Heaps and heapq worked examples](https://www.youtube.com/watch?v=5Ah-3F0z6IM) — Select heap operations and priority-queue examples; verify max-heap API support.
- **YouTube video:** [Asha Tutorials: Python heapq](https://www.youtube.com/watch?v=baBvzUyaHXk) — Select push/pop, replacement, and top-K examples.

## Practice

- Maintain the largest K items with a bounded heap.
- Use a tie counter for equal-priority custom objects.
- Find a duplicate range using bisect and explain insertion cost.

## Readiness check

Demonstrate correct priorities and duplicate boundaries using APIs available in the chosen runtime version.

## Related topics

[Python sorting and key functions](/specialization-paths/python-refresher/sorting-and-key-functions/) · [Python equality and hashability](/specialization-paths/python-refresher/equality-and-hashability/) · [Python implementation milestone](/specialization-paths/python-refresher/implementation-milestone/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
