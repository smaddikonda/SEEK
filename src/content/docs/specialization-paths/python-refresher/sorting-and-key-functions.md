---
title: "Python sorting and key functions"
description: "An elegant sort can still mutate shared input or order equal items incorrectly for the task."
sidebar:
  order: 4
---

## Definition

Python sorting uses key functions to define comparable values and guarantees stable ordering. sorted creates a new list; list.sort mutates in place, so ownership and the return value are part of the contract.

## Why it matters

An elegant sort can still mutate shared input or order equal items incorrectly for the task.

## What to know

- [ ] sorted versus list.sort and None return
- [ ] Stable ordering, tuple keys, reverse, and multi-stage sorts
- [ ] key extraction versus cmp_to_key adaptation
- [ ] Missing values, mixed types, and deterministic tie policies

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: Sorting HOWTO](https://docs.python.org/3/howto/sorting.html) — Read keys, stable ordering, and multi-stage sorting.
- **Worked documentation:** [Python: functools](https://docs.python.org/3/library/functools.html) — Select cmp_to_key, cache, and lru_cache examples.
- **Worked documentation:** [Python: Built-in types](https://docs.python.org/3/library/stdtypes.html) — Select sequences, mappings, sets, and comparison behavior.
- **Worked documentation:** [Python: Data structures](https://docs.python.org/3/tutorial/datastructures.html) — Compare lists, tuples, sets, dictionaries, and queues.
- **Worked documentation:** [Python: Control flow and functions](https://docs.python.org/3/tutorial/controlflow.html) — Select loops, functions, defaults, and argument forms.
- **Worked documentation:** [Python: Data model](https://docs.python.org/3/reference/datamodel.html) — Select identity, equality, hashing, and special methods.
- **YouTube video:** [Corey Schafer: Sorting](https://www.youtube.com/watch?v=D3JvDWO-BY4) — Compare sorted, sort, reverse, and key functions.
- **YouTube video:** [Corey Schafer: Functions](https://www.youtube.com/watch?v=9Os0o3wzS_I) — Select parameters, return values, and scope.

## Practice

- Sort objects by two fields without changing the input.
- Use stability deliberately in a two-pass sort.
- Handle missing values through an explicit comparable key.

## Readiness check

Demonstrate a deterministic order under ties and missing values while preserving the intended ownership contract.

## Related topics

[Python numeric semantics](/specialization-paths/python-refresher/numeric-semantics/) · [Python iterators, generators, and comprehensions](/specialization-paths/python-refresher/iterators-generators-and-comprehensions/) · [Python heaps, priorities, and bisect](/specialization-paths/python-refresher/heaps-and-bisect/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
