---
title: "Law of Demeter"
description: "An object generally interacts with its immediate collaborators rather than reaching through chains of their internal relationships."
sidebar:
  order: 18
---

## What it is

An object generally interacts with its immediate collaborators rather than reaching through chains of their internal relationships.

## Why it matters

Deep navigation couples clients to representation and object structure. The guideline is not a ban on every chained call, especially fluent APIs or value transformations.

## What to know

- [ ] Immediate collaborators
- [ ] Hidden structural dependencies
- [ ] Train-wreck navigation
- [ ] Forwarding method tradeoffs
- [ ] Fluent interfaces and exceptions

**Example:** Instead of order.customer().address().postalCode(), ask a relevant domain object for shippingZone or pass a value specifically needed by shipping policy.

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Law of Demeter in Java — Baeldung](https://www.baeldung.com/java-demeter-law) — Read the explanation and relevant examples.
- **Focused guide:** [What Does It Mean to Program to Interfaces? — Baeldung](https://www.baeldung.com/cs/program-to-interface) — Read the explanation and relevant examples.
- **Focused guide:** [Essential Java Design Principles for Developers | Java Design Patterns](https://java-design-patterns.com/principles/) — Read the explanation and relevant examples.
- **Primary source:** [Law of Demeter: Principle of Least Knowledge](https://khoury.northeastern.edu/home/lieber/LoD.html) — Read the definitions and rationale for limiting object knowledge.
- **Primary source:** [Law of Demeter (General Formulation)](https://www2.ccs.neu.edu/research/demeter/demeter-method/LawOfDemeter/general-formulation.html) — Read the definitions and rationale for limiting object knowledge.
- **Article / tutorial:** [MIT Software Construction: Abstract Data Types](https://web.mit.edu/6.031/www/sp21/classes/10-abstract-data-types/) — Separate operations from representations and compare mutable and immutable types.
- **YouTube video:** [Object Calisthenics: LAW OF DEMETER - The Technique to Eliminate Hidden DEPENDENCIES in your Code!](https://www.youtube.com/watch?v=KXaPJhG9yCk) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Law of Demeter: The Design Principle Every Developer Ignores](https://www.youtube.com/watch?v=dFt_KVjmeqw) — Follow the explanation; try the practice exercise.

## Practice

- Find a deep mutable navigation chain and replace it with behavior or a narrower value.
- Compare with a fluent builder chain and explain why it need not violate the guideline.
- Document a failure case and test it.

## Readiness check

Identify the hidden dependency and evaluate whether forwarding improves the boundary.

## Related topics

- [Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/)
- [Tell, don't ask](/technical-foundations/object-oriented-design-and-design-patterns/tell-dont-ask/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
