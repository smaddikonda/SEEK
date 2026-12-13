---
title: "Records, patterns, and modern Java"
description: "Preview syntax or an assumed language level can make a solution impossible to run."
sidebar:
  order: 9
---

## Definition

Modern Java features can make data and branching intent explicit. Records, switch expressions, pattern matching, and virtual threads belong to specific releases; use only features supported by the actual compiler and runtime.

## Why it matters

Preview syntax or an assumed language level can make a solution impossible to run.

## What to know

- [ ] Records, generated contracts, and shallow immutability
- [ ] Switch expressions, exhaustiveness, and null policy
- [ ] Pattern matching and version-specific support
- [ ] Stable versus preview features; virtual-thread role

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked guide:** [Dev.java: Records](https://dev.java/learn/language/oop/records/) — Read generated methods and shallow immutability.
- **Worked guide:** [Dev.java: Pattern matching](https://dev.java/learn/language/fp/pattern-matching/) — Select type patterns and exhaustive branching.
- **Worked guide:** [Dev.java: Lambdas](https://dev.java/learn/language/fp/lambdas/) — Read functional interfaces and captured values.
- **Worked guide:** [Dev.java: Virtual threads](https://dev.java/learn/api/virtual-threads/) — Select blocking I/O, scheduling, and resource limits.
- **Worked guide:** [Dev.java: Generics](https://dev.java/learn/language/fp/generics/) — Select bounds, wildcards, and erasure examples.
- **Worked guide:** [Dev.java: Language basics](https://dev.java/learn/language/constructs/basics/) — Select variables, control flow, and arrays.
- **YouTube video:** [Coding with John: Records](https://www.youtube.com/watch?v=gJ9DYC-jswo) — Read value-like data design and generated methods.
- **YouTube video:** [Java: Records and pattern matching](https://www.youtube.com/watch?v=qZcUVaZtSjM) — Select data modeling and pattern-based branching.

## Practice

- Model a result hierarchy with immutable data carriers.
- Replace fragile casting branches with supported patterns.
- Compile examples using the intended target release without preview flags.

## Readiness check

Demonstrate supported language features while explaining their invariants and the exact runtime assumptions.

## Related topics

[Java object design and immutability](/specialization-paths/java-refresher/object-design-and-immutability/) · [Java equality, hashing, and mutation](/specialization-paths/java-refresher/equality-hashing-and-mutation/) · [Executors, futures, and virtual threads](/specialization-paths/java-refresher/executors-and-virtual-threads/)

[Back to Java refresher](/specialization-paths/java-refresher/)

_Resources reviewed: December 12, 2026._
