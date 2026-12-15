---
title: "Extensibility"
description: "Supporting expected changes without turning a small design into a framework."
sidebar:
  order: 11
---

## What it is

Extensibility is the ability to accommodate selected changes through deliberate variation points. It is useful when those changes are plausible and the extension contract remains understandable.

Every extension mechanism adds obligations: compatibility, validation, lifecycle, documentation, and testing. Avoid abstracting every possible future. Prefer demonstrated variation or a concrete requirement, and compare the mechanism’s cost with the cost of a later refactor.

## Why it matters

Supporting expected changes without turning a small design into a framework.

## What to know

- [ ] Expected variation and stable orchestration
- [ ] Interfaces, callbacks, composition, and plugins
- [ ] Compatibility and extension contracts
- [ ] Lifecycle, validation, and failure isolation
- [ ] Premature generalization and abstraction cost

## Depth and priority

**Depth:** Defend. **Priority:** Core for this track. **Prerequisites:** Interfaces and composition.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Short original article:** [Martin Fowler: Yagni](https://martinfowler.com/bliki/Yagni.html) — Weigh speculative extensions against the carrying cost of unused flexibility.
- **Open book chapter:** [Game Programming Patterns: Component](https://gameprogrammingpatterns.com/component.html) — Compare composition with inheritance and examine coordination costs.
- **Open book chapter:** [Game Programming Patterns: Command](https://gameprogrammingpatterns.com/command.html) — Represent operations as values; compare callbacks, undo, and queueing.
- **Open book chapter:** [Game Programming Patterns: Observer](https://gameprogrammingpatterns.com/observer.html) — Study event subscribers, lifetime, synchronous notification, and hidden coupling.
- **Open book chapter:** [Game Programming Patterns: Subclass Sandbox](https://gameprogrammingpatterns.com/subclass-sandbox.html) — Inspect the benefits and coupling costs of a deliberately limited inheritance interface.
- **Focused design guide:** [Google AIP-180: Backwards Compatibility](https://google.aip.dev/180) — Compare structural and semantic compatibility for public contracts.
- **YouTube conference talk:** [Mark Seemann: From Dependency Injection to Dependency Rejection](https://www.youtube.com/watch?v=cxs7oLGrxQ4) — Follow the reservation example and functional core; intermediate C#/F# examples.
- **YouTube conference talk:** [Sandi Metz: All the Little Things](https://www.youtube.com/watch?v=8bZh5LMaSmE) — Follow the Gilded Rose refactoring and examine the cost of conditional logic and speculative abstraction.

- **Reference:** [Microsoft: Designing for Extensibility](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/designing-for-extensibility) — Balance extension mechanisms against their long-term cost. <a class="resource-details" href="/start-here/resource-catalog/#extensibility-ms" aria-label="Resource details for Microsoft: Designing for Extensibility">Resource details</a>

## Practice

- Add a second notification channel while preserving common workflow behavior.
- Compare a conditional with a plugin interface for only two stable cases.
- Specify how an invalid or failing extension is reported and tested.

## Readiness check

Name the changes the design supports and explain why the extension seam is worth maintaining.

## Related topics

- [Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/)
- [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/)
- [Design patterns and their tradeoffs](/technical-foundations/software-construction-and-lld/design-patterns-and-their-tradeoffs/)

- [Open-Closed Principle (OCP)](/technical-foundations/object-oriented-design-and-design-patterns/open-closed-principle/)
- [DRY, KISS and YAGNI](/technical-foundations/object-oriented-design-and-design-patterns/dry-kiss-and-yagni/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)
