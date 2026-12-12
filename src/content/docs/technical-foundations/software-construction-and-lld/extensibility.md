---
title: "Extensibility"
description: "Concepts, resources, and practice for extensibility."
sidebar:
  order: 11
---

## Definition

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

- **Primary:** [Microsoft: Designing for Extensibility](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/designing-for-extensibility) — Balance extension mechanisms against their long-term cost. <a class="resource-details" href="/start-here/resource-catalog/#extensibility-ms" aria-label="Resource details for Microsoft: Designing for Extensibility">Resource details</a>

## Practice

- Add a second notification channel while preserving common workflow behavior.
- Compare a conditional with a plugin interface for only two stable cases.
- Specify how an invalid or failing extension is reported and tested.

## Readiness check

Name the changes the design supports and explain why the extension seam is worth maintaining.

## Related topics

[Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/) · [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/) · [Design patterns and their tradeoffs](/technical-foundations/software-construction-and-lld/design-patterns-and-their-tradeoffs/)

[Back to Software construction and low-level design](/technical-foundations/software-construction-and-lld/)

_Resources reviewed: December 12, 2026._
