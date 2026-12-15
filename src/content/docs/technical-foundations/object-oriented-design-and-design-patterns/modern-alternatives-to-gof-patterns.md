---
title: "Modern alternatives to GoF patterns"
description: "Many GoF patterns encode recurring design needs with 1990s language features. Newer languages offer functions, iterators, sealed types and other ways to express the same intent."
sidebar:
  order: 55
---

## What it is

Many GoF patterns encode recurring design needs with 1990s language features. Newer languages offer functions, iterators, sealed types and other ways to express the same intent.

## Why it matters

A modern implementation may need fewer classes while retaining the same design problem and tradeoffs. Language features do not automatically solve ownership, lifecycle or concurrency.

> **Study the problem, not the diagram.** Learn the GoF patterns as design vocabulary, not implementation recipes. Consider the language features and constraints.

## What to know

- [ ] Functions for Strategy and Command
- [ ] Built-in iterables for Iterator
- [ ] Sealed types and pattern matching for Visitor
- [ ] DI-managed lifetime for Singleton
- [ ] Data types and reducers for State

**Example:** A Java Function<Cart, Long> models pricing behavior without a named concrete class; a sealed expression hierarchy with a pattern switch may replace a visitor if operation growth is modest.

## Depth and priority

**Depth:** Defend. **Priority:** Role-dependent. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Talk slides:** [Design Patterns in Dynamic Languages](https://www.norvig.com/design-patterns/index.htm) — Study how language features simplify classic pattern implementations.
- **Worked guide:** [Dev.java: Refactoring to functional style](https://dev.java/learn/language/fp/refactoring-to-functional-style/) — Compare object-heavy and functional implementations.
- **Worked guide:** [Dev.java: Pattern matching](https://dev.java/learn/language/fp/pattern-matching/) — Inspect exhaustive pattern matching over types.
- **Focused guide:** [What's a design pattern?](https://refactoring.guru/design-patterns/what-is-pattern) — Read the explanation and relevant examples.
- **Focused guide:** [Dev.java: Lambdas](https://dev.java/learn/language/fp/lambdas/) — Read functional interfaces and capturing values.
- **Focused guide:** [Game Programming Patterns: State](https://gameprogrammingpatterns.com/state.html) — Compare state machines and state objects.
- **YouTube video:** [Functional alternatives to every GoF pattern](https://www.youtube.com/watch?v=qYEmJ8MYrs4) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Java: Records and pattern matching](https://www.youtube.com/watch?v=qZcUVaZtSjM) — Select data modeling and pattern-based branching.

## Practice

- Implement a strategy with a lambda and compare it to a class holding state.
- Use a sealed tree with a pattern switch; add an element type and evaluate exhaustiveness.
- Document a failure case and test it.

## Readiness check

Identify the original intent and explain what the language feature removes and what tradeoffs remain.

## Related topics

- [Design patterns and their tradeoffs](/technical-foundations/software-construction-and-lld/design-patterns-and-their-tradeoffs/)
- [Strategy](/technical-foundations/object-oriented-design-and-design-patterns/strategy/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
