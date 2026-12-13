---
title: "Java generics and exceptions"
description: "Unchecked casts and broad catches can hide contract violations until production."
sidebar:
  order: 7
---

## Definition

Generics express type relationships without duplicating implementation. Exceptions describe failure paths that must preserve useful context, resource cleanup, and the caller’s ability to respond appropriately.

## Why it matters

Unchecked casts and broad catches can hide contract violations until production.

## What to know

- [ ] Type parameters, bounds, wildcards, and erasure
- [ ] Invariance and producer/consumer variance
- [ ] Checked/unchecked exceptions and exception translation
- [ ] Try-with-resources, finally, and suppressed failures

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked guide:** [Dev.java: Generics](https://dev.java/learn/language/fp/generics/) — Select bounds, wildcards, and erasure examples.
- **Worked guide:** [Dev.java: Exceptions](https://dev.java/learn/language/annotations-exceptions/exceptions/) — Select checked/unchecked errors and resource handling.
- **Worked guide:** [Dev.java: Interfaces](https://dev.java/learn/language/oop/interfaces/) — Use explicit behavior contracts and implementations.
- **Worked guide:** [Dev.java: Classes and objects](https://dev.java/learn/language/oop/classes-objects/) — Read constructors, fields, methods, and object identity.
- **Worked guide:** [Dev.java: Optional](https://dev.java/learn/api/collections-and-streams/streams/optionals/) — Model absence and avoid unsafe extraction.
- **Selected API examples:** [Java API: Object equality and hashing](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html) — Read equals/hashCode contracts and their relationship.
- **YouTube video:** [Coding with John: Generics](https://www.youtube.com/watch?v=K1iu1kXkVoA) — Follow reusable types and generic methods.
- **YouTube video:** [Coding with John: Exceptions](https://www.youtube.com/watch?v=1XAfapkBQjk) — Trace try/catch/finally and propagation.

## Practice

- Implement a bounded generic utility without raw types.
- Explain why a list of a subtype is not a list of its base type.
- Close a resource correctly when both work and cleanup fail.

## Readiness check

Demonstrate type-safe reuse and a failure path with reliable cleanup and preserved diagnostic context.

## Related topics

[Java object design and immutability](/specialization-paths/java-refresher/object-design-and-immutability/) · [Java lambdas, streams, and collectors](/specialization-paths/java-refresher/lambdas-streams-and-collectors/) · [Java testing and tooling](/specialization-paths/java-refresher/testing-and-tooling/)

[Back to Java refresher](/specialization-paths/java-refresher/)

_Resources reviewed: December 12, 2026._
