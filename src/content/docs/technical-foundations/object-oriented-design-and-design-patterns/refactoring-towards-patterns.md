---
title: "Refactoring towards patterns"
description: "Incrementally revise existing design while preserving externally observable behavior, introducing a pattern only when it addresses demonstrated friction."
sidebar:
  order: 51
---

## What it is

Incrementally revise existing design while preserving externally observable behavior, introducing a pattern only when it addresses demonstrated friction.

## Why it matters

A safe transformation exposes a variation point after tests characterize behavior rather than rewriting a system to fit a pattern.

## What to know

- [ ] Characterization tests
- [ ] Small behavior-preserving transformations
- [ ] Extract interface or function
- [ ] Replace conditional with polymorphism
- [ ] Remove unnecessary abstractions

**Example:** A price switch copied across checkout flows may justify extracting a pricing operation and then Strategy. If one switch is coherent and stable, keep it.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Refactoring — Baeldung](https://www.baeldung.com/cs/refactoring) — Read the explanation and relevant examples.
- **Focused guide:** [Code samples for the opening chapter of Refactoring](https://martinfowler.com/articles/2024-refactoring-code-samples.html) — Read the explanation and relevant examples.
- **Focused guide:** [Why should I learn patterns?](https://refactoring.guru/design-patterns/why-learn-patterns) — Read the explanation and relevant examples.
- **Focused guide:** [How to refactor](https://refactoring.guru/refactoring/how-to) — Read the explanation and relevant examples.
- **Article / tutorial:** [Martin Fowler: Workflows of Refactoring](https://martinfowler.com/articles/workflowsOfRefactoring/) — Read preparatory and comprehension refactoring; connect structural work to the next change.
- **Article / tutorial:** [Refactoring: Extract Function](https://refactoring.com/catalog/extractFunction.html) — Practice a small named transformation and its reverse.
- **YouTube video:** [Refactoring to Patterns with ReSharper by Zoran Horvat](https://www.youtube.com/watch?v=_n3u5SjC7t4) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Refactoring Legacy Code: STEP BY STEP (Part 1)](https://www.youtube.com/watch?v=p-oWHEfXEVs) — Follow the explanation; try the practice exercise.

## Practice

- Characterize a repeated pricing conditional with tests; extract one variation point.
- Add a new policy after the refactor; measure touched code and test scope.
- Document a failure case and test it.

## Readiness check

Describe safe steps, the reason to introduce a pattern and a simpler alternative.

## Related topics

- [Refactoring](/technical-foundations/software-construction-and-lld/refactoring/)
- [Design pattern selection and tradeoffs](/technical-foundations/object-oriented-design-and-design-patterns/design-pattern-selection-and-tradeoffs/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
