---
title: "Python iterators, generators, and comprehensions"
description: "A consumed iterator cannot simply be reused, and a concise pipeline can still materialize excessive data."
sidebar:
  order: 9
---

## Definition

Iteration separates a source from the process consuming values. Generators and iterator tools produce values lazily; comprehensions can improve clarity while still allocating results or capturing state in surprising ways.

## Why it matters

A consumed iterator cannot simply be reused, and a concise pipeline can still materialize excessive data.

## What to know

- [ ] Iterable versus iterator and StopIteration
- [ ] yield, generator expressions, and exhaustion
- [ ] Comprehensions, itertools recipes, and lazy composition
- [ ] Resource lifetime, repeated passes, and memory behavior

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: Functional programming HOWTO](https://docs.python.org/3/howto/functional.html) — Select iterator, generator, and pipeline examples.
- **Worked documentation:** [Python: itertools](https://docs.python.org/3/library/itertools.html) — Use composable iterator recipes without unnecessary lists.
- **Worked documentation:** [Python: Control flow and functions](https://docs.python.org/3/tutorial/controlflow.html) — Select loops, functions, defaults, and argument forms.
- **Worked documentation:** [Python: Classes](https://docs.python.org/3/tutorial/classes.html) — Select scope, attributes, inheritance, and iterators.
- **Worked documentation:** [Python: Built-in types](https://docs.python.org/3/library/stdtypes.html) — Select sequences, mappings, sets, and comparison behavior.
- **Worked documentation:** [Python: Data model](https://docs.python.org/3/reference/datamodel.html) — Select identity, equality, hashing, and special methods.
- **YouTube video:** [Corey Schafer: Iterators](https://www.youtube.com/watch?v=jTYiNjvnHZY) — Implement and consume the iteration protocol.
- **YouTube video:** [Corey Schafer: Generators](https://www.youtube.com/watch?v=bD05uGo_sVI) — Trace lazy production and memory tradeoffs.

## Practice

- Implement an iterator and equivalent generator.
- Consume a one-pass input without assuming it can restart.
- Replace a large intermediate list with a bounded lazy pipeline.

## Readiness check

Demonstrate correct one-pass behavior and explain when laziness improves memory use or complicates ownership.

## Related topics

[Python recursion and memoization](/specialization-paths/python-refresher/recursion-and-memoization/) · [Python asyncio and cancellation](/specialization-paths/python-refresher/asyncio-and-cancellation/) · [Python collections and operation costs](/specialization-paths/python-refresher/collections-and-operation-costs/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
