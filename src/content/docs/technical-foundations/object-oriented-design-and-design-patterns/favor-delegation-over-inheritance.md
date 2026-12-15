---
title: "Favor delegation over inheritance"
description: "Delegation routes an operation to a collaborator, often with the same or a narrower contract, rather than inheriting a method to reuse its implementation."
sidebar:
  order: 20
---

## What it is

Delegation routes an operation to a collaborator, often with the same or a narrower contract, rather than inheriting a method to reuse its implementation.

## Why it matters

It separates who owns the public contract from who implements the work, permitting runtime substitutions; forwarding can complicate identity or error behavior.

## What to know

- [ ] Delegation versus forwarding and inheritance
- [ ] Receiver and delegate responsibilities
- [ ] Runtime replacement
- [ ] Preserving behavioral contracts
- [ ] Wrapper cost and identity

**Example:** A Java CachingCatalog implements Catalog and delegates misses to a supplied Catalog. It can wrap different implementations without inheriting their internals.

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Inheritance and Composition (Is-a vs Has-a relationship) in Java — Baeldung](https://www.baeldung.com/java-inheritance-composition) — Read the explanation and relevant examples.
- **Focused guide:** [Reading 14: Inheritance & Composition](https://web.mit.edu/6.005/www/fa14/classes/14-inheritance/) — Read the explanation and relevant examples.
- **Article / tutorial:** [Game Programming Patterns: Component](https://gameprogrammingpatterns.com/component.html) — Compare composition with inheritance and examine coordination costs.
- **Article / tutorial:** [Dev.java: Inheritance](https://dev.java/learn/inheritance/) — Compare overriding, interface inheritance, and substitutability constraints.
- **Article / tutorial:** [TypeScript Handbook: Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) — Study inheritance, visibility, abstract classes, and structural compatibility.
- **Article / tutorial:** [Game Programming Patterns: Subclass Sandbox](https://gameprogrammingpatterns.com/subclass-sandbox.html) — Inspect the benefits and coupling costs of a deliberately limited inheritance interface.
- **YouTube video:** [Choose Delegation Over Inheritance, Really ?! By Venkat Subramaniam](https://www.youtube.com/watch?v=mxTd_XMSHZE) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Inheritance and Polymorphism (Java Tutorial)](https://www.youtube.com/watch?v=gc216ndOrb4) — Follow the explanation; try the practice exercise.

## Practice

- Turn an inherited logging override into a wrapper that delegates to a supplied service.
- Test that errors, return values and resource ownership still match the contract.
- Document a failure case and test it.

## Readiness check

Explain where control travels and how delegation differs from general object composition.

## Related topics

- [Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/)
- [Decorator](/technical-foundations/object-oriented-design-and-design-patterns/decorator/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
