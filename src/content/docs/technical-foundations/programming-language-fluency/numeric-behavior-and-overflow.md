---
title: "Numeric behavior and overflow"
description: "Concepts, resources, and practice for numeric behavior and overflow."
sidebar:
  order: 8
---

## Definition

Numeric behavior includes range, representation, rounding, conversion, and arithmetic rules. Fixed-width integers can exceed their representable range, while floating-point values approximate many real numbers. The result may wrap, raise an error, or behave differently according to the language and operation.

Choose representations from required precision and range. Validate intermediate calculations as well as final results. Exact decimal amounts, identifiers, counters, and measurements need different policies; replacing every number with a larger type does not eliminate rounding or conversion mistakes.

## Why it matters

Preventing boundary failures in arithmetic, ordering, and financial or measurement logic.

## What to know

- [ ] Integer width, signedness, and overflow behavior
- [ ] Checked arithmetic and widening before operations
- [ ] Floating-point precision, NaN, and infinities
- [ ] Division, remainder, rounding, and conversions
- [ ] Exact decimal representations and range validation

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic arithmetic.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Tutorial:** [Python Tutorial: Floating-Point Arithmetic](https://docs.python.org/3/tutorial/floatingpoint.html) — Observe representation error, rounding, and why display precision is not exactness.
- **Focused documentation:** [Python: decimal — Decimal Fixed-Point and Floating-Point Arithmetic](https://docs.python.org/3/library/decimal.html) — Read the introductory examples, precision, and rounding controls for exact decimal work.
- **Guide:** [MDN: Numbers and Strings](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings) — Focus on Number, safe integers, BigInt, conversion, and numeric literals.
- **Worked reference:** [MDN: Array.prototype.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) — Read comparator constraints, stability, in-place mutation, and numeric-sort examples.
- **YouTube video:** [Computerphile: Floating Point Numbers](https://www.youtube.com/watch?v=PZRI1IfStY0) — Build intuition for binary fractions, precision, and why money needs deliberate numeric representation.
- **Hands-on guide:** [Python: Sorting Techniques](https://docs.python.org/3/howto/sorting.html) — Work key functions, stable sorting, multi-field order, and comparator conversion.
- **University reading:** [MIT Software Construction: Testing](https://web.mit.edu/6.031/www/sp21/classes/03-testing/) — Use partitions, boundary cases, and test selection; work the small examples.
- **YouTube explainer:** [Computerphile: Binary Addition and Overflow](https://www.youtube.com/watch?v=WN8i5cwjkSE) — Work through fixed-width addition and when a mathematical result exceeds the representation.

- **Reference:** [Java Math API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Math.html) — Explore checked integer operations and numerical edge cases. <a class="resource-details" href="/start-here/resource-catalog/#numeric-java" aria-label="Resource details for Java Math API">Resource details</a>

## Practice

- Test multiplication near integer limits and fix overflow in an intermediate result.
- Compare decimal arithmetic strategies for a price calculation with an explicit rounding rule.
- Handle NaN, infinity, and boundary inputs in a numeric validation function.

## Readiness check

Explain the chosen range and precision policy and produce tests that reveal unsafe conversions.

## Related topics

[Sorting and comparators](/technical-foundations/programming-language-fluency/sorting-and-comparators/) · [Testing tools](/technical-foundations/programming-language-fluency/testing-tools/) · [Invariants](/technical-foundations/software-construction-and-lld/invariants/)

[Back to Programming language fluency](/technical-foundations/programming-language-fluency/)

_Resources reviewed: December 12, 2026._

