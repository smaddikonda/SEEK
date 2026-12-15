---
title: "Design pattern selection and tradeoffs"
description: "Choose a design pattern by identifying the recurring problem, forces and expected changes, then comparing the pattern with simpler alternatives."
sidebar:
  order: 54
---

## What it is

Choose a design pattern by identifying the recurring problem, forces and expected changes, then comparing the pattern with simpler alternatives.

## Why it matters

Pattern vocabulary helps communicate intent, but counting patterns or reproducing a diagram can produce needless complexity.

> **Study the problem, not the diagram.** SEEK aims to teach engineers to recognize the underlying design problem rather than memorize a pattern’s class structure. GoF patterns are historically grounded design vocabulary, not a mandatory implementation recipe. Language features and constraints can change the best solution.

## What to know

- [ ] Problem and forces before structure
- [ ] Variation axis and expected change
- [ ] Creational, structural and behavioral intent
- [ ] Look-alike patterns by purpose
- [ ] Costs of indirection and lifecycle

**Example:** Adapter and Decorator can both wrap an object; their intents differ: translate an incompatible contract versus add behavior under the same contract.

## Depth and priority

**Depth:** Apply. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [What's a design pattern?](https://refactoring.guru/design-patterns/what-is-pattern) — Read the explanation and relevant examples.
- **Focused guide:** [Design Patterns Cheat Sheet - Selecting the Appropriate Design Pattern - GeeksforGeeks](https://www.geeksforgeeks.org/system-design/design-patterns-cheat-sheet-when-to-use-which-design-pattern/) — Read the explanation and relevant examples.
- **Focused guide:** [Writing Software Patterns](https://www.martinfowler.com/articles/writingPatterns.html) — Read the explanation and relevant examples.
- **Focused guide:** [Why should I learn patterns?](https://refactoring.guru/design-patterns/why-learn-patterns) — Read the explanation and relevant examples.
- **Article / tutorial:** [Game Programming Patterns: State](https://gameprogrammingpatterns.com/state.html) — Replace fragile flag combinations with states, transitions, and explicit entry behavior.
- **Article / tutorial:** [Game Programming Patterns: Observer](https://gameprogrammingpatterns.com/observer.html) — Study event subscribers, lifetime, synchronous notification, and hidden coupling.
- **YouTube video:** [Ask THIS Before Choosing a Design Pattern](https://www.youtube.com/watch?v=BsJapNnLqnk) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Design trade-offs at the code level w/Tomasz Lelek](https://www.youtube.com/watch?v=1ZvKsQqcz1Q) — Follow the explanation; try the practice exercise.

## Practice

- Pick a design for notifications with two providers and optional logging; explain why each abstraction exists.
- Compare a direct switch, a function and a strategy class after adding requirements.
- Document a failure case and test it.

## Readiness check

Describe the problem, alternatives and added costs without relying on a pattern name.

## Related topics

- [Design patterns and their tradeoffs](/technical-foundations/software-construction-and-lld/design-patterns-and-their-tradeoffs/)
- [Modern alternatives to GoF patterns](/technical-foundations/object-oriented-design-and-design-patterns/modern-alternatives-to-gof-patterns/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
