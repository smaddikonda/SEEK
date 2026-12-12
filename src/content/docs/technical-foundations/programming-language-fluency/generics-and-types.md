---
title: "Generics and types"
description: "Concepts, resources, and practice for generics and types."
sidebar:
  order: 6
---

## Definition

Types describe permitted values and operations; generics express relationships that remain valid across multiple types. A type parameter can preserve the relationship between inputs and outputs instead of discarding information through untyped values or broad casts.

Constraints restrict which operations are available. Subtyping, variance, inference, and runtime representation differ across languages. Static acceptance is not a guarantee that external input is valid: data arriving from a network or file still needs appropriate runtime checks.

## Why it matters

Designing reusable APIs that preserve useful guarantees and expose fewer invalid states.

## What to know

- [ ] Type parameters and constraints
- [ ] Inference, subtyping, variance, and assignability
- [ ] Nullable values and tagged/discriminated unions
- [ ] Compile-time guarantees versus runtime validation
- [ ] Erasure or runtime type representation; unsafe casts

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Functions and basic type checking.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **YouTube tutorial:** [Coding with John: Generics in Java](https://www.youtube.com/watch?v=K1iu1kXkVoA) — Build a generic class and method before tackling wildcards and erasure.
- **Tutorial:** [Dev.java: Generics](https://dev.java/learn/generics/) — Work bounded types, wildcards, inference, and erasure examples.
- **Tutorial:** [TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) — Read discriminated unions, exhaustive checks, and nullability examples.
- **Guide:** [TypeScript Handbook: Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html) — Study structural assignability and the documented unsoundness boundaries.
- **University reading:** [MIT Software Construction: Static Checking](https://web.mit.edu/6.031/www/sp21/classes/01-static-checking/) — Compare static checks, runtime checks, and the limits of type guarantees.
- **University reading:** [MIT Software Construction: Interfaces, Generics, and Enums](https://web.mit.edu/6.031/www/sp21/classes/12-interfaces-generics-enums/) — Connect subtyping, generic abstractions, and enum-based domain models.
- **YouTube conference talk:** [Devoxx: Java Generics — Past, Present and Futurit](https://www.youtube.com/watch?v=LEAoMMEIUXk) — Watch the generics and erasure explanation; the future-feature discussion is historical, not a current roadmap.
- **Open book chapter:** [Rust Book: Defining an Enum](https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html) — Represent alternatives and optional values while avoiding contradictory fields.

- **Reference:** [TypeScript Handbook: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) — Express reusable relationships without discarding type information. <a class="resource-details" href="/start-here/resource-catalog/#generic-ts" aria-label="Resource details for TypeScript Handbook: Generics">Resource details</a>

## Practice

- Implement a generic cache or stack without unsafe casts.
- Model success and multiple failure outcomes so callers must distinguish them.
- Accept external JSON and demonstrate why a type annotation alone does not validate it.

## Readiness check

Explain which errors the compiler prevents, which remain at runtime, and why a generic abstraction is useful.

## Related topics

[Error handling](/technical-foundations/programming-language-fluency/error-handling/) · [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/) · [Error models](/technical-foundations/software-construction-and-lld/error-models/)

[Back to Programming language fluency](/technical-foundations/programming-language-fluency/)

_Resources reviewed: December 12, 2026._

