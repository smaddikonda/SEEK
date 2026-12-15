---
title: "Design patterns and their tradeoffs"
description: "Recognizing useful structures while avoiding design by pattern count."
sidebar:
  order: 15
---

## What it is

A design pattern names a recurring arrangement of responsibilities used to solve a class of problems. Patterns provide vocabulary and starting points, not requirements to introduce extra classes.

Evaluate the problem, variation, dependencies, and failure behavior before choosing a pattern. Strategy, adapter, factory, observer, decorator, and command each solve different concerns. A direct function or simple conditional may be sufficient; the pattern earns its place when it makes the actual constraints clearer.

> **Study the underlying problem, not the class structure.** SEEK aims to teach engineers to recognize the underlying design problem rather than memorize a pattern's class structure. The original GoF patterns are useful vocabulary, not mandatory class diagrams. Modern language features can express the same intent more simply. See all 23 patterns and SOLID in the [dedicated track](/technical-foundations/object-oriented-design-and-design-patterns/).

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Open book chapter:** [Game Programming Patterns: State](https://gameprogrammingpatterns.com/state.html) — Replace fragile flag combinations with states, transitions, and explicit entry behavior.
- **Open book chapter:** [Game Programming Patterns: Observer](https://gameprogrammingpatterns.com/observer.html) — Study event subscribers, lifetime, synchronous notification, and hidden coupling.
- **Open book chapter:** [Game Programming Patterns: Component](https://gameprogrammingpatterns.com/component.html) — Compare composition with inheritance and examine coordination costs.
- **Open book chapter:** [Game Programming Patterns: Subclass Sandbox](https://gameprogrammingpatterns.com/subclass-sandbox.html) — Inspect the benefits and coupling costs of a deliberately limited inheritance interface.
- **Worked catalog entry:** [Refactoring: Replace Conditional with Polymorphism](https://refactoring.com/catalog/replaceConditionalWithPolymorphism.html) — Compare branching with behavior delegation; evaluate whether the extra types help.
- **Short original article:** [Martin Fowler: Yagni](https://martinfowler.com/bliki/Yagni.html) — Weigh speculative extensions against the carrying cost of unused flexibility.
- **YouTube conference talk:** [Mark Seemann: From Dependency Injection to Dependency Rejection](https://www.youtube.com/watch?v=cxs7oLGrxQ4) — Follow the reservation example and functional core; intermediate C#/F# examples.
- **YouTube conference talk:** [Sandi Metz: Nothing Is Something](https://www.youtube.com/watch?v=OMPfEXIlTVE) — Name hidden concepts and compare delegation, null objects, and inheritance; Ruby examples.

- **Reference:** [Game Programming Patterns: Command](https://gameprogrammingpatterns.com/command.html) — Study an operation represented as an object. <a class="resource-details" href="/start-here/resource-catalog/#patterns-command" aria-label="Resource details for Game Programming Patterns: Command">Resource details</a>

## Practice

- Represent an action as a command, then add undo with explicit limits.
- Adapt an external client behind a small interface without leaking its data types.
- Compare a strategy object with a function for a variable pricing rule and choose the simpler fit.

## Readiness check

Explain the concrete problem solved and the new costs introduced by the pattern.

## Related topics

- [Extensibility](/technical-foundations/software-construction-and-lld/extensibility/)
- [Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/)
- [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/)

- [Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
- [Design pattern selection and tradeoffs](/technical-foundations/object-oriented-design-and-design-patterns/design-pattern-selection-and-tradeoffs/)
- [Modern alternatives to GoF patterns](/technical-foundations/object-oriented-design-and-design-patterns/modern-alternatives-to-gof-patterns/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
