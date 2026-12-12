---
title: "Equality and hashing"
description: "Concepts, resources, and practice for equality and hashing."
sidebar:
  order: 3
---

## Definition

Equality defines when values count as equivalent for a particular abstraction. Identity asks whether two references denote the same object. Hashing maps a value to a hash code used to narrow searches; collisions mean a hash is not proof of equality.

Hash-based collections depend on a consistent equality/hash contract. Mutating the fields used by that contract after insertion can make entries difficult to retrieve. Languages and libraries differ in their defaults, so inspect the actual contract rather than assuming structural or identity comparison.

## Why it matters

Preventing subtle lookup, deduplication, caching, and key-design bugs.

## What to know

- [ ] Identity versus logical equality
- [ ] Reflexivity, symmetry, transitivity, and consistency
- [ ] Equal values must have compatible hashes
- [ ] Collisions and collection lookup behavior
- [ ] Mutable keys and composite key design

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Objects and maps.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Java Object API: equals and hashCode](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Object.html) — Read the equality and hashing guarantees precisely. <a class="resource-details" href="/start-here/resource-catalog/#object-contract" aria-label="Resource details for Java Object API: equals and hashCode">Resource details</a>

## Practice

- Implement equality and hashing for a composite identifier; test equivalent and distinct objects.
- Insert a mutable key into a map, change a key field, and explain the observed lookup behavior.
- Create unequal keys with the same hash and verify that the collection still distinguishes them.

## Readiness check

Explain the contract and defend key design, including why hash equality alone is insufficient.

## Related topics

[Standard collections](/technical-foundations/programming-language-fluency/standard-collections/) · [Mutability](/technical-foundations/programming-language-fluency/mutability/) · [Invariants](/technical-foundations/software-construction-and-lld/invariants/)

[Back to Programming language fluency](/technical-foundations/programming-language-fluency/)

_Resources reviewed: December 12, 2026._
