---
title: "Cohesion and coupling"
description: "Concepts, resources, and practice for cohesion and coupling."
sidebar:
  order: 6
---

## Definition

Cohesion describes how strongly a module’s responsibilities belong together. Coupling describes the dependencies between modules, including shared data, assumptions, timing, and deployment constraints.

The goal is not zero dependencies. It is to make related behavior understandable together while keeping changes from spreading unnecessarily. A module split that adds interfaces but preserves shared internal assumptions may increase complexity without reducing meaningful coupling.

## Why it matters

Choosing module boundaries that match reasons to change and remain understandable.

## What to know

- [ ] Responsibility and change boundaries
- [ ] Data, control, temporal, and semantic dependencies
- [ ] Shared state and hidden assumptions
- [ ] Dependency direction and cyclic dependencies
- [ ] Tradeoffs between local duplication and broad coupling

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Modules and interfaces.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Microsoft: Architectural Principles](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles) — Evaluate separation of concerns, encapsulation, and coupling. <a class="resource-details" href="/start-here/resource-catalog/#architecture-ms" aria-label="Resource details for Microsoft: Architectural Principles">Resource details</a>

## Practice

- Split a service that validates orders, sends email, and formats reports; justify each boundary.
- Trace the files affected by a new business rule and identify unnecessary knowledge sharing.
- Compare a shared utility with small local duplication and explain the maintenance tradeoff.

## Readiness check

Explain which changes stay local and identify coupling that remains despite an interface.

## Related topics

[Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/) · [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/) · [Refactoring](/technical-foundations/software-construction-and-lld/refactoring/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
