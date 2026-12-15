---
title: "Dependency management"
description: "Keeping policy independent of infrastructure and making test seams explicit."
sidebar:
  order: 7
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Original blog post:** [Mark Seemann: Composition Root](https://blog.ploeh.dk/2011/07/28/CompositionRoot/) — Put construction at the entry point and reason about dependency ownership.
- **Original blog post:** [Mark Seemann: Service Locator Is an Anti-Pattern](https://blog.ploeh.dk/2010/02/03/ServiceLocatorisanAnti-Pattern/) — Trace hidden dependencies and delayed runtime failure in a concrete example.
- **Original blog post:** [Mark Seemann: DI-Friendly Framework](https://blog.ploeh.dk/2014/05/19/di-friendly-framework/) — Compare constructor constraints with composable dependency creation and extension contracts.
- **Open book chapter:** [Cosmic Python: Dependency Injection](https://www.cosmicpython.com/book/chapter_13_dependency_injection.html) — Wire dependencies explicitly in a bootstrap function; Python examples.
- **Open book chapter:** [Game Programming Patterns: Service Locator](https://gameprogrammingpatterns.com/service-locator.html) — Read the tradeoffs and compare with explicit injection; this is an alternative viewpoint.
- **Open book chapter:** [Cosmic Python: Coupling and Abstractions](https://www.cosmicpython.com/book/chapter_03_abstractions.html) — Choose abstraction boundaries by the behavior you want to test.
- **YouTube conference talk:** [Mark Seemann: From Dependency Injection to Dependency Rejection](https://www.youtube.com/watch?v=cxs7oLGrxQ4) — Follow the reservation example and functional core; intermediate C#/F# examples.
- **YouTube conference talk:** [Sandi Metz: Nothing Is Something](https://www.youtube.com/watch?v=OMPfEXIlTVE) — Name hidden concepts and compare delegation, null objects, and inheritance; Ruby examples.

- **Reference:** [Martin Fowler: Dependency Injection](https://martinfowler.com/articles/injection.html) — Separate dependency construction from use. <a class="resource-details" href="/start-here/resource-catalog/#injection-fowler" aria-label="Resource details for Martin Fowler: Dependency Injection">Resource details</a>

## Practice

- Inject a clock and notification sender into a workflow and test it without real time or networking.
- Draw the dependency graph and eliminate one cycle or hidden lookup.
- Compare direct construction with injection for a stable value object and a replaceable external client.

## Readiness check

Explain who constructs, owns, and releases collaborators without introducing interfaces that add no value.

## Related topics

- [Resource ownership](/technical-foundations/software-construction-and-lld/resource-ownership/)
- [Cohesion and coupling](/technical-foundations/software-construction-and-lld/cohesion-and-coupling/)
- [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/)

- [Dependency Inversion Principle (DIP)](/technical-foundations/object-oriented-design-and-design-patterns/dependency-inversion-principle/)
- [Dependency injection and inversion of control](/technical-foundations/object-oriented-design-and-design-patterns/dependency-injection-and-inversion-of-control/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
