---
title: "Python numeric semantics"
description: "Arbitrary-precision integers do not make every numerical operation exact or cheap."
sidebar:
  order: 7
---

## Definition

Python integers grow beyond fixed machine-word bounds, but floating-point values remain approximate. Division, modulo, conversion, decimal arithmetic, and NaN behavior require explicit assumptions about signs and precision.

## Why it matters

Arbitrary-precision integers do not make every numerical operation exact or cheap.

## What to know

- [ ] Arbitrary precision and bit-length-dependent cost
- [ ] Floor division and modulo with negative operands
- [ ] Binary floats, NaN, tolerance, and rounding
- [ ] Decimal construction and numeric interoperability

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: Numbers, strings, and lists](https://docs.python.org/3/tutorial/introduction.html) — Run the introductory examples and inspect mutation.
- **Worked documentation:** [Python: Built-in types](https://docs.python.org/3/library/stdtypes.html) — Select sequences, mappings, sets, and comparison behavior.
- **Worked documentation:** [Python: Floating-point arithmetic](https://docs.python.org/3/tutorial/floatingpoint.html) — Follow representation and rounding examples.
- **Worked documentation:** [Python: decimal](https://docs.python.org/3/library/decimal.html) — Read construction and precision/context examples.
- **Worked documentation:** [Python: math](https://docs.python.org/3/library/math.html) — Select isclose and finite/NaN handling.
- **Worked documentation:** [Python: Numeric types](https://docs.python.org/3/library/numbers.html) — Compare numeric abstractions and interoperability.
- **YouTube video:** [Corey Schafer: Integers and floats](https://www.youtube.com/watch?v=khKv-8q7YmY) — Compare arithmetic, conversion, and rounding.
- **YouTube video:** [Computerphile: Floating-point numbers](https://www.youtube.com/watch?v=PZRI1IfStY0) — Understand binary fractions and rounding.

## Practice

- Compare division/modulo results for both operand signs.
- Test a floating calculation using a justified tolerance.
- Choose integer or Decimal representation for an exact-value task.

## Readiness check

Explain numeric behavior on negative values, large integers, and approximate results without relying on accidental rounding.

## Related topics

[Python sorting and key functions](/specialization-paths/python-refresher/sorting-and-key-functions/) · [Python heaps, priorities, and bisect](/specialization-paths/python-refresher/heaps-and-bisect/) · [Python implementation milestone](/specialization-paths/python-refresher/implementation-milestone/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
