---
title: "TypeScript contracts and runtime limits"
description: "A compiled program can still receive invalid JSON or violate an asserted type."
sidebar:
  order: 12
---

## Definition

TypeScript adds structural static analysis to JavaScript without changing its runtime semantics. Narrowing, generics, discriminated unions, unknown, and explicit validation express useful contracts while exposing the limits of assertions and any.

## Why it matters

A compiled program can still receive invalid JSON or violate an asserted type.

## What to know

- [ ] Structural compatibility and generic relationships
- [ ] Unions, narrowing, exhaustiveness, and discriminants
- [ ] unknown versus any and unsafe type assertions
- [ ] Runtime schemas, external boundaries, and module targets

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic programming and a runnable JavaScript environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked handbook section:** [TypeScript: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — Read control flow and discriminated unions.
- **Worked handbook section:** [TypeScript: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) — Preserve relationships across reusable functions.
- **Worked handbook section:** [TypeScript: Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html) — Read structural typing and unsoundness boundaries.
- **Code tutorial:** [Zod: Basics](https://zod.dev/basics) — Validate unknown external data before trusting types.
- **Selected guide/examples:** [MDN: Equality comparisons](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness) — Compare strict equality, Object.is, and SameValueZero.
- **Selected guide/examples:** [MDN: Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) — Read imports, exports, and loading boundaries.
- **YouTube video:** [Fireship: TypeScript](https://www.youtube.com/watch?v=zQnBQ4tB3ZA) — Contrast static analysis with JavaScript runtime behavior.
- **YouTube video:** [Matt Pocock: Testing TypeScript](https://www.youtube.com/watch?v=HyqHhjKMnyE) — Select type-aware test cases and inference limitations.

## Practice

- Represent success/failure as an exhaustive discriminated union.
- Replace an any boundary with unknown and validation.
- Preserve a generic input/output relationship without casting.

## Readiness check

Demonstrate meaningful static checks alongside runtime rejection of invalid external data and explain the guarantees of each.

## Related topics

[JavaScript equality, coercion, and mutation](/specialization-paths/javascript-refresher/equality-coercion-and-mutation/) · [JavaScript testing, debugging, and tooling](/specialization-paths/javascript-refresher/testing-debugging-and-tooling/) · [JavaScript syntax, functions, and modules](/specialization-paths/javascript-refresher/syntax-functions-and-modules/)

[Back to JavaScript refresher](/specialization-paths/javascript-refresher/)

_Resources reviewed: December 12, 2026._
