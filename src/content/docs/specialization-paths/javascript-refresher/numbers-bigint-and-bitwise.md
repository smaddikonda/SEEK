---
title: "JavaScript numbers, BigInt, and bitwise operations"
description: "Large identifiers, integer boundaries, and bitwise tricks can silently lose information."
sidebar:
  order: 6
---

## Definition

Number uses binary floating-point representation, while BigInt represents arbitrary-size integers with different operator and interoperability rules. Number bitwise operations impose 32-bit behavior that may invalidate numeric shortcuts.

## Why it matters

Large identifiers, integer boundaries, and bitwise tricks can silently lose information.

## What to know

- [ ] Safe integers, precision, rounding, and NaN
- [ ] BigInt creation, division, mixed operands, and serialization
- [ ] 32-bit Number bitwise coercion versus BigInt
- [ ] Bounds checks and explicit numeric-domain choices

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected guide/examples:** [MDN: Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) — Select safe integers, floating point, and bounds.
- **Selected guide/examples:** [MDN: BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) — Read mixed-type restrictions, division, and serialization.
- **Selected guide/examples:** [MDN: Bitwise AND](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND) — Read Number coercion to 32-bit integers versus BigInt.
- **Selected guide/examples:** [MDN: NaN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN) — Distinguish numeric NaN checks and coercion.
- **Interactive lesson:** [JavaScript.info: Numbers](https://javascript.info/number) — Inspect precision, rounding, and numeric conversion.
- **Selected guide/examples:** [MDN: Grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types) — Select declarations, types, coercion, and literals.
- **YouTube video:** [Avito engineers: BigInt](https://www.youtube.com/watch?v=tsPmYfIlu2M) — Select safe integers, creation, and mixed-number limitations.
- **YouTube video:** [Computerphile: Floating-point numbers](https://www.youtube.com/watch?v=PZRI1IfStY0) — Understand binary fractions and rounding.

## Practice

- Demonstrate integer precision loss beyond the safe range.
- Preserve a large integer parsed from text using BigInt.
- Break a bitwise midpoint shortcut with a large index.

## Readiness check

Choose a numeric representation from input bounds and explain precision, conversion, bitwise, and serialization edge cases.

## Related topics

[JavaScript sorting and comparators](/specialization-paths/javascript-refresher/sorting-and-comparators/) · [JavaScript equality, coercion, and mutation](/specialization-paths/javascript-refresher/equality-coercion-and-mutation/) · [JavaScript implementation milestone](/specialization-paths/javascript-refresher/implementation-milestone/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
