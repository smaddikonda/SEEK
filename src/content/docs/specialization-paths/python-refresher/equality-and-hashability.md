---
title: "Python equality and hashability"
description: "A plausible custom class can silently violate lookup or deduplication assumptions."
sidebar:
  order: 6
---

## Definition

Python hashing and equality determine how dictionary keys and set members behave. Equal objects must produce equal hashes, while equality-relevant state must stay stable during membership; dataclasses and custom methods change these contracts.

## Why it matters

A plausible custom class can silently violate lookup or deduplication assumptions.

## What to know

- [ ] __eq__, __hash__, identity, and NotImplemented
- [ ] Hashable keys versus mutable equality state
- [ ] Tuple elements, frozen dataclasses, and nested mutation
- [ ] Dictionary/set membership and collision handling

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: Data model](https://docs.python.org/3/reference/datamodel.html) — Select identity, equality, hashing, and special methods.
- **Worked documentation:** [Python: dataclasses](https://docs.python.org/3/library/dataclasses.html) — Read equality, frozen instances, and default_factory.
- **Worked documentation:** [Python: Built-in types](https://docs.python.org/3/library/stdtypes.html) — Select sequences, mappings, sets, and comparison behavior.
- **Worked documentation:** [Python: Data structures](https://docs.python.org/3/tutorial/datastructures.html) — Compare lists, tuples, sets, dictionaries, and queues.
- **Worked documentation:** [Python: collections](https://docs.python.org/3/library/collections.html) — Select deque, Counter, defaultdict, and OrderedDict.
- **Worked documentation:** [Python: Classes](https://docs.python.org/3/tutorial/classes.html) — Select scope, attributes, inheritance, and iterators.
- **YouTube video:** [Corey Schafer: Special methods](https://www.youtube.com/watch?v=3ohzBxoFHAY) — Select representation and operator contracts.
- **YouTube video:** [Corey Schafer: Dictionaries](https://www.youtube.com/watch?v=daefaLgNkw0) — Practice key/value operations and iteration.

## Practice

- Implement and test a small immutable key.
- Explain why a tuple containing a list is unhashable.
- Change equality-relevant state after insertion and diagnose the failure.

## Readiness check

Demonstrate consistent equality and hashing for custom keys and explain why apparent immutability is insufficient.

## Related topics

[Python identity, copying, and mutation](/specialization-paths/python-refresher/identity-copying-and-mutation/) · [Python classes, dataclasses, and typing](/specialization-paths/python-refresher/classes-dataclasses-and-types/) · [Python recursion and memoization](/specialization-paths/python-refresher/recursion-and-memoization/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
