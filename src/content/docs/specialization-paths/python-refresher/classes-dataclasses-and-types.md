---
title: "Python classes, dataclasses, and typing"
description: "Convenient generated methods and annotations still need ownership, invariants, and clear contracts."
sidebar:
  order: 11
---

## Definition

Python objects expose behavior through attributes and protocols rather than requiring one inheritance hierarchy. Dataclasses reduce value-container boilerplate; type hints aid static analysis but do not enforce runtime validation automatically.

## Why it matters

Convenient generated methods and annotations still need ownership, invariants, and clear contracts.

## What to know

- [ ] Instance/class attributes, properties, and special methods
- [ ] Dataclass defaults, equality, frozen state, and default_factory
- [ ] Duck typing, Protocol, unions, and generics
- [ ] Static hints versus runtime checks and constructor invariants

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: Classes](https://docs.python.org/3/tutorial/classes.html) — Select scope, attributes, inheritance, and iterators.
- **Worked documentation:** [Python: dataclasses](https://docs.python.org/3/library/dataclasses.html) — Read equality, frozen instances, and default_factory.
- **Worked documentation:** [Python: typing](https://docs.python.org/3/library/typing.html) — Select Protocol, unions, generics, and runtime limits.
- **Worked documentation:** [Python: Data model](https://docs.python.org/3/reference/datamodel.html) — Select identity, equality, hashing, and special methods.
- **Worked documentation:** [Python: Control flow and functions](https://docs.python.org/3/tutorial/controlflow.html) — Select loops, functions, defaults, and argument forms.
- **Worked documentation:** [Python: Programming FAQ](https://docs.python.org/3/faq/programming.html) — Select default values, late binding, and assignment questions.
- **YouTube video:** [Corey Schafer: Classes and instances](https://www.youtube.com/watch?v=ZDa-Z5JzLYM) — Follow instance attributes and method calls.
- **YouTube video:** [ArjanCodes: Dataclass decisions](https://www.youtube.com/watch?v=NRIgLNzmnYY) — Compare dataclasses with validation and persistence frameworks.

## Practice

- Design a dataclass without shared mutable defaults.
- Accept a small behavioral protocol instead of a concrete class.
- Reject invalid external data despite a type annotation.

## Readiness check

Demonstrate an understandable object contract with deliberate generated behavior, mutation policy, and validation boundaries.

## Related topics

[Python equality and hashability](/specialization-paths/python-refresher/equality-and-hashability/) · [Python defaults, closures, and scope](/specialization-paths/python-refresher/defaults-closures-and-scope/) · [Python testing, environments, and profiling](/specialization-paths/python-refresher/testing-environments-and-profiling/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
