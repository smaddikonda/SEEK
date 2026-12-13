---
title: "Java numbers, overflow, and boxing"
description: "Correct-looking arithmetic can fail only on extreme or precision-sensitive cases."
sidebar:
  order: 5
---

## Definition

Java numeric types have explicit ranges and conversion rules. Integer overflow, floating-point approximation, boxing, and decimal representation each require a deliberate policy for the problem’s input bounds.

## Why it matters

Correct-looking arithmetic can fail only on extreme or precision-sensitive cases.

## What to know

- [ ] int/long bounds, widening, narrowing, and division
- [ ] Overflow before assignment and exact arithmetic checks
- [ ] Boxing/unboxing, null wrappers, and identity
- [ ] BigInteger and BigDecimal construction, equality, and ordering

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked guide:** [Dev.java: Numbers and strings](https://dev.java/learn/language/constructs/numbers-strings/) — Read numeric types and immutable text.
- **Selected API examples:** [Java API: Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html) — Select compare, parsing, bounds, and boxing behavior.
- **Selected API examples:** [Java API: Math](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html) — Select exact arithmetic and overflow-reporting methods.
- **Selected API examples:** [Java API: BigInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigInteger.html) — Use arbitrary-precision arithmetic when bounds require it.
- **Selected API examples:** [Java API: BigDecimal](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html) — Compare construction, scale-sensitive equality, and ordering.
- **Worked guide:** [Dev.java: Language basics](https://dev.java/learn/language/constructs/basics/) — Select variables, control flow, and arrays.
- **YouTube video:** [Cody Henrichsen: Numeric overflow](https://www.youtube.com/watch?v=yHV9vGRcDgk) — Compare integer bounds with floating-point overflow.
- **YouTube video:** [Computerphile: Floating-point numbers](https://www.youtube.com/watch?v=PZRI1IfStY0) — Understand binary fractions and rounding.

## Practice

- Overflow an intermediate int before assigning it to long.
- Test a comparator and midpoint calculation at numeric bounds.
- Compare decimal construction from text and from a floating value.

## Readiness check

Defend numeric types from input bounds and show edge tests for overflow, precision, and boxing failures.

## Related topics

[Java sorting and comparators](/specialization-paths/java-refresher/sorting-and-comparators/) · [Java syntax, types, and methods](/specialization-paths/java-refresher/syntax-types-and-methods/) · [Java implementation milestone](/specialization-paths/java-refresher/implementation-milestone/)

[Back to Java refresher](/specialization-paths/java-refresher/)

_Resources reviewed: December 12, 2026._
