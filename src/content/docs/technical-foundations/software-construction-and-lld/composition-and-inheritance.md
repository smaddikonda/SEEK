---
title: "Composition and inheritance"
description: "Concepts, resources, and practice for composition and inheritance."
sidebar:
  order: 5
---

## Definition

Composition builds behavior by connecting collaborators. Inheritance defines a relationship in which a subtype inherits behavior or structure and may override it. Both can reduce duplication, but they create different dependencies.

Choose inheritance when the subtype can satisfy the base abstraction’s behavioral expectations. Shared code alone is insufficient justification. Composition can make behavior easier to replace, at the cost of wiring and delegation. Prefer the simpler relationship that supports the actual variation.

## Why it matters

Avoiding brittle hierarchies and making behavior changes easier to reason about.

## What to know

- [ ] Has-a versus is-a relationships
- [ ] Delegation and collaborator boundaries
- [ ] Behavioral substitutability and overrides
- [ ] Base-class coupling and fragile assumptions
- [ ] Runtime variation versus fixed type hierarchies

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Objects and interfaces.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Python Tutorial: Classes](https://docs.python.org/3/tutorial/classes.html) — Trace shared objects and method behavior. <a class="resource-details" href="/start-here/resource-catalog/#python-aliasing" aria-label="Resource details for Python Tutorial: Classes">Resource details</a>
- **Complementary:** [Dev.java: Object Oriented Programming](https://dev.java/learn/language/oop/) — Compare class responsibilities, interfaces, and inheritance. <a class="resource-details" href="/start-here/resource-catalog/#oop-java" aria-label="Resource details for Dev.java: Object Oriented Programming">Resource details</a>

## Practice

- Model discount behavior first with subclasses, then collaborators; compare change impact.
- Find a subtype that violates a base contract and redesign the relationship.
- Add one new behavior without duplicating orchestration or exposing internals.

## Readiness check

Defend the relationship using substitutability and expected changes rather than a blanket preference.

## Related topics

[Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/) · [Extensibility](/technical-foundations/software-construction-and-lld/extensibility/) · [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
