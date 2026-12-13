---
title: "Python collections and operation costs"
description: "Short syntax can conceal repeated linear scans or unnecessary copying."
sidebar:
  order: 2
---

## Definition

Python containers support different access, ordering, and mutation contracts. Lists, tuples, dictionaries, sets, deque, Counter, and defaultdict should be selected by operations and invariants, including their practical complexity.

## Why it matters

Short syntax can conceal repeated linear scans or unnecessary copying.

## What to know

- [ ] list/tuple/dict/set and ordering/hashability
- [ ] deque for queue operations; Counter/defaultdict
- [ ] Membership, front insertion, slicing, and string building costs
- [ ] Safe iteration, mutation, and ownership

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: Data structures](https://docs.python.org/3/tutorial/datastructures.html) — Compare lists, tuples, sets, dictionaries, and queues.
- **Worked documentation:** [Python: Built-in types](https://docs.python.org/3/library/stdtypes.html) — Select sequences, mappings, sets, and comparison behavior.
- **Worked documentation:** [Python: collections](https://docs.python.org/3/library/collections.html) — Select deque, Counter, defaultdict, and OrderedDict.
- **Worked documentation:** [Python: heapq](https://docs.python.org/3/library/heapq.html) — Read priority queues and version notes for max-heaps.
- **Worked documentation:** [Python: Functional programming HOWTO](https://docs.python.org/3/howto/functional.html) — Select iterator, generator, and pipeline examples.
- **Worked documentation:** [Python: Sorting HOWTO](https://docs.python.org/3/howto/sorting.html) — Read keys, stable ordering, and multi-stage sorting.
- **YouTube video:** [Corey Schafer: Lists, tuples, and sets](https://www.youtube.com/watch?v=W8KRzm-HUcc) — Compare mutation, ordering, and membership.
- **YouTube video:** [mCoding: Hidden quadratic work](https://www.youtube.com/watch?v=PXWL_Xzyrp4) — Inspect membership and repeated traversal costs.

## Practice

- Use deque for BFS and compare list front removal.
- Replace repeated list membership with a set where appropriate.
- Count frequencies without accidentally creating unwanted default entries.

## Readiness check

Choose containers from required operations and identify hidden traversal or copying costs in a proposed solution.

## Related topics

[Python heaps, priorities, and bisect](/specialization-paths/python-refresher/heaps-and-bisect/) · [Python identity, copying, and mutation](/specialization-paths/python-refresher/identity-copying-and-mutation/) · [Python implementation milestone](/specialization-paths/python-refresher/implementation-milestone/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
