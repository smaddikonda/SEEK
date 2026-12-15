---
title: "UML class and sequence diagrams"
description: "Class diagrams describe static types and relationships; sequence diagrams illustrate messages between participants over a particular interaction."
sidebar:
  order: 47
---

## What it is

Class diagrams describe static types and relationships; sequence diagrams illustrate messages between participants over a particular interaction.

## Why it matters

A minimal consistent diagram makes ownership, responsibilities, and runtime collaboration reviewable. UML is a communication tool, not an implementation plan.

## What to know

- [ ] Class and interface notation
- [ ] Generalization, realization and association
- [ ] Multiplicity and composition
- [ ] Lifelines, messages and activation
- [ ] Alternative and loop fragments

**Example:** Sketch Checkout connected to PaymentPort and Order; then trace a checkout call, payment authorization and failure branch as a sequence.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Worked diagram guide:** [Class Diagram syntax and features](https://plantuml.com/class-diagram) — Draw classes, relations and multiplicities.
- **Worked diagram guide:** [Sequence Diagram syntax and features](https://plantuml.com/sequence-diagram) — Draw lifelines, messages and branches.
- **Focused guide:** [Generating Diagrams From Java Code — Baeldung](https://www.baeldung.com/java-generate-diagrams-uml) — Read the explanation and relevant examples.
- **Focused guide:** [Sequence Diagrams](https://sourcemaking.com/uml/modeling-business-systems/external-view/sequence-diagrams) — Read the explanation and relevant examples.
- **Focused guide:** [Uml As Sketch](https://www.martinfowler.com/bliki/UmlAsSketch.html) — Read the explanation and relevant examples.
- **Focused guide:** [Constructing Class Diagrams](https://sourcemaking.com/uml/modeling-it-systems/structural-view/constructing-class-diagrams) — Read the explanation and relevant examples.
- **YouTube video:** [UML Class Diagram Tutorial](https://www.youtube.com/watch?v=UI6lqHOVHic) — Follow the explanation; try the practice exercise.
- **YouTube video:** [How to Make a UML Sequence Diagram](https://www.youtube.com/watch?v=pCK6prSq8aw) — Follow the explanation; try the practice exercise.

## Practice

- Draw a class diagram with cardinalities and interface realization for a reservation system.
- Draw success and failure sequence paths; reconcile every message with the class contracts.
- Document a failure case and test it.

## Readiness check

Read both diagrams and identify static relationships versus runtime events.

## Related topics

- [Domain modeling](/technical-foundations/software-construction-and-lld/domain-modeling/)
- [Association, aggregation and composition](/technical-foundations/object-oriented-design-and-design-patterns/association-aggregation-and-composition/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
