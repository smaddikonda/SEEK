---
title: "GRASP principles"
description: "General Responsibility Assignment Software Patterns are heuristics for deciding which objects should own behavior and collaboration."
sidebar:
  order: 23
---

## What it is

General Responsibility Assignment Software Patterns are heuristics for deciding which objects should own behavior and collaboration.

## Why it matters

GRASP complements SOLID and GoF patterns by starting with responsibility assignment, not a predetermined class diagram.

## What to know

- [ ] Information Expert, Creator and Controller
- [ ] Low Coupling and High Cohesion
- [ ] Polymorphism
- [ ] Pure Fabrication and Indirection
- [ ] Protected Variations

**Example:** A Sale can calculate its total using line items (Information Expert); an application controller coordinates checkout; a persistence adapter is a Pure Fabrication protecting the domain.

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · University notes:** [GRASP — Responsibility Assignment Patterns — Interactive OOP](https://oop.depaul.app/topics/design-principles/grasp/) — Review all nine responsibility heuristics.
- **University notes:** [Larman: Chapter 13](https://csis.pace.edu/~marchese/CS616/Lec6/se_l6.htm) — Follow the responsibility assignment examples.
- **University notes:** [Rose-Hulman: GRASP examples](https://www.rose-hulman.edu/class/cs/csse574/lectures_574/CSSE574-s3-pt4-GRASP-Examples.pdf#page=2) — Apply GRASP to concrete design examples.
- **University notes:** [Virginia Tech: Detailed design — GRASP](https://courses.cs.vt.edu/cs3704/fall19/lecture_notes/SE10-DetailedDesign.pdf#page=11) — Compare detailed design and GRASP decisions.
- **University handout:** [Larman: GRASP overview](https://www.rose-hulman.edu/class/cs/csse374/Resources/larmanCovers.pdf#page=2) — Review the nine patterns as responsibility assignment heuristics.
- **Article / tutorial:** [Cosmic Python: Domain Modeling](https://www.cosmicpython.com/book/chapter_01_domain_model.html) — Build entities, value objects, and business behavior from a concrete allocation problem.
- **YouTube video:** [GRASP Principles Overview | Low-Level Design - Tabspace](https://www.youtube.com/watch?v=9Id3BHtmUR4) — Follow the explanation; try the practice exercise.
- **YouTube video:** [GRASP Principles and Law of Demeter Explained | Clean Code Principles | Design Principles | 9/10](https://www.youtube.com/watch?v=qQQTIYaQ6xw) — Follow the explanation; try the practice exercise.

## Practice

- Assign responsibilities for order creation and price calculation; discuss Creator and Information Expert.
- Move persistence out of the order and explain Pure Fabrication, Indirection and Protected Variations.
- Document a failure case and test it.

## Readiness check

Name the competing heuristics and justify the resulting allocation of responsibilities.

## Related topics

- [Domain modeling](/technical-foundations/software-construction-and-lld/domain-modeling/)
- [Domain modeling and responsibility assignment](/technical-foundations/object-oriented-design-and-design-patterns/domain-modeling-and-responsibility-assignment/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
