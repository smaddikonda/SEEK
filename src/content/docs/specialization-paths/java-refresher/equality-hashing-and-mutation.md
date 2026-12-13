---
title: "Java equality, hashing, and mutation"
description: "A mutable key can become unreachable even though it still exists inside the map."
sidebar:
  order: 4
---

## Definition

Object identity compares references; value equality follows a class contract. Hash-based collections require compatible equals and hashCode behavior and keys whose equality-relevant state remains stable while stored.

## Why it matters

A mutable key can become unreachable even though it still exists inside the map.

## What to know

- [ ] == versus equals and null-safe comparison
- [ ] Symmetry/transitivity and equal objects sharing a hash
- [ ] Mutable keys, arrays, strings, and records
- [ ] Boxing identity traps and shallow versus deep immutability

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Basic programming and a runnable Java environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Selected API examples:** [Java API: Object equality and hashing](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html) — Read equals/hashCode contracts and their relationship.
- **Worked guide:** [Dev.java: Choosing map keys](https://dev.java/learn/api/collections-and-streams/collections-framework/choosing-keys/) — Study equality and mutable-key failures.
- **Worked guide:** [Dev.java: Maps](https://dev.java/learn/api/collections-and-streams/collections-framework/maps/) — Read key lookup, updates, and iteration.
- **Worked guide:** [Dev.java: Collection factory methods](https://dev.java/learn/api/collections-and-streams/collections-framework/factory-methods/) — Compare unmodifiable factories and mutable copies.
- **Worked guide:** [Dev.java: Records](https://dev.java/learn/language/oop/records/) — Read generated methods and shallow immutability.
- **Selected API examples:** [Java API: Arrays](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html) — Select sort, binarySearch, and array equality.
- **YouTube video:** [Will Tollefson: equals/hashCode contract](https://www.youtube.com/watch?v=8cI6cqASR98) — Follow object equality and hashing examples.
- **YouTube video:** [Coding with John: Records](https://www.youtube.com/watch?v=gJ9DYC-jswo) — Read value-like data design and generated methods.

## Practice

- Implement a value key with matching equality and hashing.
- Mutate a stored key and explain the lookup failure.
- Compare arrays by identity and by content.

## Readiness check

Show reliable membership and lookup using custom keys and explain when identity comparison is intentional.

## Related topics

[Java object design and immutability](/specialization-paths/java-refresher/object-design-and-immutability/) · [Records, patterns, and modern Java](/specialization-paths/java-refresher/records-patterns-and-modern-java/) · [Java collections and complexity](/specialization-paths/java-refresher/collections-and-complexity/)

[Back to Java refresher](/specialization-paths/java-refresher/)

_Resources reviewed: December 12, 2026._
