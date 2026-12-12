---
title: Python refresher
description: An optional language path for readers who choose Python as their interview language.
sidebar:
  order: 4
---

For readers who choose Python. Pair it with [Coding and problem solving](/technical-foundations/coding-and-problem-solving/) instead of studying the language separately first.

## Concept inventory

- [ ] Types, strings, lists, tuples, dictionaries, sets, loops, functions, classes, exceptions
- [ ] `list`, `dict`, `set`, `collections.deque`, `collections.defaultdict`, `collections.Counter`, `heapq`, `bisect`
- [ ] Sorting: `sorted`, `list.sort`, `key` functions, stability, `functools.cmp_to_key`
- [ ] Correctness traps: mutable default arguments, `is` versus `==`, shallow versus deep copy, slicing copies, late-binding closures, modifying a collection while iterating
- [ ] Hashability and mutable keys; `__eq__` and `__hash__` contract
- [ ] Numeric behavior: arbitrary-precision integers, floor division and modulo with negatives, float rounding
- [ ] Complexity of built-ins: `list.insert(0, x)`, `in` on a list versus a set, string concatenation in loops, `heapq` as a min-heap only
- [ ] Recursion limit, iteration versus recursion, memoization with `functools.lru_cache`
- [ ] Iterators, generators, comprehensions, `itertools`
- [ ] Object model: dataclasses, properties, protocols and duck typing, type hints
- [ ] Concurrency: threads, the GIL, `multiprocessing`, `asyncio`, and when each applies
- [ ] Testing and tooling: `pytest`, `unittest`, virtual environments, profiling with `cProfile`

## Milestone

Implement BFS, a heap-based top-K solution, binary search, and an LRU cache without basic API lookups.

References to curate: [The Python Tutorial](https://docs.python.org/3/tutorial/) and [The Python Standard Library](https://docs.python.org/3/library/) (official).
