---
title: "Dependency management"
description: "Concepts, resources, and practice for dependency management."
sidebar:
  order: 7
---

## Definition

Dependency management in software design concerns how collaborators are obtained, what abstractions they depend on, and where construction occurs. It is distinct from package-version management, though both affect maintainability.

Separating creation from use can make variation and testing simpler. Dependency injection is one technique; it does not require a container. Hidden service lookup, global state, and excessive abstractions can obscure the dependency graph rather than improve it.

## Why it matters

Keeping policy independent of infrastructure and making test seams explicit.

## What to know

- [ ] Construction versus use; composition roots
- [ ] Constructor injection and explicit dependencies
- [ ] Dependency inversion and interface ownership
- [ ] Service locator and global-state tradeoffs
- [ ] Cycles, lifecycle, and configuration validation

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Interfaces and modules.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

- **Primary:** [Martin Fowler: Dependency Injection](https://martinfowler.com/articles/injection.html) — Separate dependency construction from use. <a class="resource-details" href="/start-here/resource-catalog/#injection-fowler" aria-label="Resource details for Martin Fowler: Dependency Injection">Resource details</a>

## Practice

- Inject a clock and notification sender into a workflow and test it without real time or networking.
- Draw the dependency graph and eliminate one cycle or hidden lookup.
- Compare direct construction with injection for a stable value object and a replaceable external client.

## Readiness check

Explain who constructs, owns, and releases collaborators without introducing interfaces that add no value.

## Related topics

[Resource ownership](/technical-foundations/software-construction-and-lld/resource-ownership/) · [Cohesion and coupling](/technical-foundations/software-construction-and-lld/cohesion-and-coupling/) · [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
