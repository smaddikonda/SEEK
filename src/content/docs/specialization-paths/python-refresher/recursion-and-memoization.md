---
title: "Python recursion and memoization"
description: "A mathematically correct recurrence can exceed recursion depth or retain too much cached data."
sidebar:
  order: 10
---

## Definition

Recursion expresses a problem through smaller calls; memoization reuses results for repeated states. Stack depth, cache keys, purity, eviction, and input size determine whether the implementation remains correct and bounded.

## Why it matters

A mathematically correct recurrence can exceed recursion depth or retain too much cached data.

## What to know

- [ ] Base cases, stack depth, and iterative equivalents
- [ ] cache/lru_cache keys, hashability, and eviction
- [ ] Mutable inputs/results, side effects, and cache lifetime
- [ ] Time/space analysis including integer and container costs

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: functools](https://docs.python.org/3/library/functools.html) — Select cmp_to_key, cache, and lru_cache examples.
- **Worked documentation:** [Python: sys](https://docs.python.org/3/library/sys.html) — Select recursion limits and interpreter-version information.
- **Worked documentation:** [Python: Control flow and functions](https://docs.python.org/3/tutorial/controlflow.html) — Select loops, functions, defaults, and argument forms.
- **Worked documentation:** [Python: Built-in types](https://docs.python.org/3/library/stdtypes.html) — Select sequences, mappings, sets, and comparison behavior.
- **Worked documentation:** [Python: Data model](https://docs.python.org/3/reference/datamodel.html) — Select identity, equality, hashing, and special methods.
- **Worked documentation:** [Python: Profilers](https://docs.python.org/3/library/profile.html) — Select cProfile output and cumulative versus self time.
- **YouTube video:** [mCoding: Beyond the recursion limit](https://www.youtube.com/watch?v=1dUpHL5Yg8E) — Replace recursive calls with an explicit stack.
- **YouTube video:** [Corey Schafer: Generators](https://www.youtube.com/watch?v=bD05uGo_sVI) — Trace lazy production and memory tradeoffs.

## Practice

- Convert a deep recursive traversal into an explicit stack.
- Memoize a repeated-state recurrence with a bounded key space.
- Show a cached mutable result leaking changes between callers.

## Readiness check

Defend the recurrence, depth, and cache lifecycle, then implement an iterative fallback when needed.

## Related topics

[Python equality and hashability](/specialization-paths/python-refresher/equality-and-hashability/) · [Python testing, environments, and profiling](/specialization-paths/python-refresher/testing-environments-and-profiling/) · [Python implementation milestone](/specialization-paths/python-refresher/implementation-milestone/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
