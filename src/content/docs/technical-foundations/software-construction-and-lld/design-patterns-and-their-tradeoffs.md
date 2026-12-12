---
title: "Design patterns and their tradeoffs"
description: "Concepts, resources, and practice for design patterns and their tradeoffs."
sidebar:
  order: 15
---

## Definition

A design pattern names a recurring arrangement of responsibilities used to solve a class of problems. Patterns provide vocabulary and starting points, not requirements to introduce extra classes.

Evaluate the problem, variation, dependencies, and failure behavior before choosing a pattern. Strategy, adapter, factory, observer, decorator, and command each solve different concerns. A direct function or simple conditional may be sufficient; the pattern earns its place when it makes the actual constraints clearer.

## Why it matters

Recognizing useful structures while avoiding design by pattern count.

## What to know

- [ ] Intent and consequences of common patterns
- [ ] Strategy, adapter, factory, decorator, observer, and command
- [ ] Composition, lifecycle, and error handling
- [ ] Language features that simplify a pattern
- [ ] Alternatives and overengineering risks

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Interfaces and composition.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Game Programming Patterns: Command](https://gameprogrammingpatterns.com/command.html) — Study an operation represented as an object. <a class="resource-details" href="/start-here/resource-catalog/#patterns-command" aria-label="Resource details for Game Programming Patterns: Command">Resource details</a>

## Practice

- Represent an action as a command, then add undo with explicit limits.
- Adapt an external client behind a small interface without leaking its data types.
- Compare a strategy object with a function for a variable pricing rule and choose the simpler fit.

## Readiness check

Explain the concrete problem solved and the new costs introduced by the pattern.

## Related topics

[Extensibility](/technical-foundations/software-construction-and-lld/extensibility/) · [Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/) · [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
