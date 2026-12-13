---
title: "Python identity, copying, and mutation"
description: "An apparent independent draft can still share nested mutable objects with its source."
sidebar:
  order: 5
---

## Definition

Assignment binds names to objects; it does not copy their contents. Identity, value equality, shallow copies, deep copies, and mutation during traversal describe different relationships between values and state.

## Why it matters

An apparent independent draft can still share nested mutable objects with its source.

## What to know

- [ ] is versus == and singleton checks
- [ ] Aliasing, shallow/deep copy, and slicing copies
- [ ] Mutation during iteration and defensive boundaries
- [ ] Immutable containers containing mutable values

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: copy](https://docs.python.org/3/library/copy.html) — Compare aliasing, shallow copies, and deep copies.
- **Worked documentation:** [Python: Data model](https://docs.python.org/3/reference/datamodel.html) — Select identity, equality, hashing, and special methods.
- **Worked documentation:** [Python: Data structures](https://docs.python.org/3/tutorial/datastructures.html) — Compare lists, tuples, sets, dictionaries, and queues.
- **Worked documentation:** [Python: Built-in types](https://docs.python.org/3/library/stdtypes.html) — Select sequences, mappings, sets, and comparison behavior.
- **Worked documentation:** [Python: Programming FAQ](https://docs.python.org/3/faq/programming.html) — Select default values, late binding, and assignment questions.
- **Worked documentation:** [Python: Classes](https://docs.python.org/3/tutorial/classes.html) — Select scope, attributes, inheritance, and iterators.
- **YouTube video:** [Corey Schafer: Lists, tuples, and sets](https://www.youtube.com/watch?v=W8KRzm-HUcc) — Compare mutation, ordering, and membership.
- **YouTube video:** [Corey Schafer: Common Python mistakes](https://www.youtube.com/watch?v=zdJEYhA2AZQ) — Select mutable defaults and collection-mutation pitfalls.

## Practice

- Reproduce a nested-list aliasing bug.
- Compare a shallow and deep copy with shared child objects.
- Filter safely without modifying the sequence being traversed.

## Readiness check

Draw and demonstrate the object-sharing relationships and choose a copy/mutation policy that preserves the intended invariant.

## Related topics

[Python defaults, closures, and scope](/specialization-paths/python-refresher/defaults-closures-and-scope/) · [Python equality and hashability](/specialization-paths/python-refresher/equality-and-hashability/) · [Python classes, dataclasses, and typing](/specialization-paths/python-refresher/classes-dataclasses-and-types/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
