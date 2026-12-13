---
title: "Python defaults, closures, and scope"
description: "A function that works once may retain hidden state or return the final loop value repeatedly."
sidebar:
  order: 8
---

## Definition

Python evaluates default argument expressions when a function is defined and resolves closure bindings when used. These timing rules interact with mutable objects, loop variables, and local/global/nonlocal scope.

## Why it matters

A function that works once may retain hidden state or return the final loop value repeatedly.

## What to know

- [ ] Definition-time defaults versus per-call allocation
- [ ] Late binding, closure cells, and default capture
- [ ] Local/global/nonlocal names and shadowing
- [ ] Ownership of mutable arguments and explicit sentinels

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: Control flow and functions](https://docs.python.org/3/tutorial/controlflow.html) — Select loops, functions, defaults, and argument forms.
- **Worked documentation:** [Python: Programming FAQ](https://docs.python.org/3/faq/programming.html) — Select default values, late binding, and assignment questions.
- **Worked documentation:** [Python: Classes](https://docs.python.org/3/tutorial/classes.html) — Select scope, attributes, inheritance, and iterators.
- **Worked documentation:** [Python: Data model](https://docs.python.org/3/reference/datamodel.html) — Select identity, equality, hashing, and special methods.
- **Worked documentation:** [Python: copy](https://docs.python.org/3/library/copy.html) — Compare aliasing, shallow copies, and deep copies.
- **Worked documentation:** [Python: Built-in types](https://docs.python.org/3/library/stdtypes.html) — Select sequences, mappings, sets, and comparison behavior.
- **YouTube video:** [Corey Schafer: Mutable default arguments](https://www.youtube.com/watch?v=_JGmemuINww) — Explain definition-time evaluation and per-call state.
- **YouTube video:** [Corey Schafer: Closures](https://www.youtube.com/watch?v=swU3c34d2NQ) — Trace captured bindings and returned functions.

## Practice

- Repair a shared mutable default without changing the API meaning.
- Create callbacks that retain different loop values.
- Explain a nonlocal state update and its testability cost.

## Readiness check

Predict repeated-call and callback behavior and demonstrate deliberate state ownership without accidental capture.

## Related topics

[Python identity, copying, and mutation](/specialization-paths/python-refresher/identity-copying-and-mutation/) · [Python iterators, generators, and comprehensions](/specialization-paths/python-refresher/iterators-generators-and-comprehensions/) · [Python syntax, functions, and errors](/specialization-paths/python-refresher/syntax-functions-and-errors/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
