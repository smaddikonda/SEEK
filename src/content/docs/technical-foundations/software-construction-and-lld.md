---
title: "Software construction and low-level design"
description: "Turning requirements into clean, testable, extensible code."
sidebar:
  order: 0
---

Turning requirements into clean, testable, extensible code.

## How to use this track

Use the topic pages to identify gaps, follow the external resources, and practice applying the concepts. Every topic includes three practice scenarios and a readiness check.

Core means foundational to this track, not expertise in every language or framework. Select a language for hands-on work and distinguish conceptual understanding, practical ability, and actual experience.

For deeper study of object responsibilities, the five SOLID principles and each of the 23 GoF patterns, use [Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/). The topics here cover broader construction concerns and remain useful introductions.

## Topics

| Topic | Focus | Depth / priority |
|---|---|---|
| [Requirements decomposition](/technical-foundations/software-construction-and-lld/requirements-decomposition/) | Choosing the right problem and making progress reviewable before implementation expands. | Apply / Core |
| [Assumption testing and hypothesis-driven development](/technical-foundations/software-construction-and-lld/hypothesis-driven-development/) | Turn uncertain product and technical beliefs into decisions informed by evidence. | Apply / Role-dependent |
| [Minimum viable products and rapid prototyping](/technical-foundations/software-construction-and-lld/mvp-and-rapid-prototyping/) | Choose the smallest safe end-to-end solution that enables learning. | Apply / Role-dependent |
| [Domain modeling](/technical-foundations/software-construction-and-lld/domain-modeling/) | Keeping business rules coherent and making discussions with domain experts more precise. | Apply / Core |
| [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/) | Making collaboration across modules predictable and supporting safe implementation changes. | Defend / Core |
| [Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/) | Protecting valid state and limiting the spread of implementation knowledge. | Implement / Core |
| [Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/) | Avoiding brittle hierarchies and making behavior changes easier to reason about. | Apply / Core |
| [Cohesion and coupling](/technical-foundations/software-construction-and-lld/cohesion-and-coupling/) | Choosing module boundaries that match reasons to change and remain understandable. | Apply / Core |
| [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/) | Keeping policy independent of infrastructure and making test seams explicit. | Implement / Core |
| [Invariants](/technical-foundations/software-construction-and-lld/invariants/) | Turning correctness into explicit properties that implementations can preserve. | Implement / Core |
| [State machines](/technical-foundations/software-construction-and-lld/state-machines/) | Making workflow behavior and failure recovery reviewable before branching logic spreads. | Implement / Core |
| [API design](/technical-foundations/software-construction-and-lld/api-design/) | Providing understandable operations that callers can use correctly and evolve safely. | Defend / Core |
| [Extensibility](/technical-foundations/software-construction-and-lld/extensibility/) | Supporting expected changes without turning a small design into a framework. | Defend / Core |
| [Error models](/technical-foundations/software-construction-and-lld/error-models/) | Giving callers actionable failure behavior and preventing unsafe recovery attempts. | Defend / Core |
| [Resource ownership](/technical-foundations/software-construction-and-lld/resource-ownership/) | Preventing resource leaks, premature closure, and ambiguous cleanup responsibilities. | Implement / Core |
| [Thread safety](/technical-foundations/software-construction-and-lld/thread-safety/) | Protecting compound behavior while keeping concurrent use understandable. | Implement / Core |
| [Design patterns and their tradeoffs](/technical-foundations/software-construction-and-lld/design-patterns-and-their-tradeoffs/) | Recognizing useful structures while avoiding design by pattern count. | Apply / Core |
| [Refactoring](/technical-foundations/software-construction-and-lld/refactoring/) | Improving maintainability while controlling regression risk in existing systems. | Implement / Core |
| [Code review](/technical-foundations/software-construction-and-lld/code-review/) | Improving decisions and sharing ownership through concrete, actionable feedback. | Apply / Core |
| [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/) | Investing testing effort where it provides meaningful confidence about behavior. | Defend / Core |
| [Practical implementation exercises](/technical-foundations/software-construction-and-lld/practical-implementation-exercises/) | Checking whether design concepts survive implementation and realistic requirement changes. | Implement / Core |

## Product Engineer focus

Use these topics with the [Product Engineer roadmap](/start-here/tracks/#product-engineer) to connect engineering decisions to customer outcomes.

- [Assumption testing and hypothesis-driven development](/technical-foundations/software-construction-and-lld/hypothesis-driven-development/)
- [Minimum viable products and rapid prototyping](/technical-foundations/software-construction-and-lld/mvp-and-rapid-prototyping/)

## Suggested route

Begin with requirements and domain concepts. Define contracts and invariants, then choose boundaries and coordination. Implement a small example, test failures, review it, and use a changed requirement to evaluate extensibility.

## Track self-assessment

- **Conceptual understanding:** Explain the model, its limits, and the assumptions in your chosen language or design.
- **Hands-on ability:** Implement and test a small solution, including boundary and failure cases, then adapt it to a changed requirement.
- **Experience evidence:** Discuss a real decision with alternatives, outcomes, and limitations. Label practice projects separately from production experience.


## Books for deeper study

Choose a book to accompany an implementation project. The books below span modeling, code design, and testing; they are not prerequisites for every topic.

| Book | Why read it / suggested scope | Access |
|---|---|---|
| [Refactoring, 2nd edition — Martin Fowler](https://martinfowler.com/books/refactoring.html) | Start with the opening worked example, then choose transformations needed by your project. JavaScript examples illustrate language-independent changes. | Paid book; catalog free online |
| [Architecture Patterns with Python — Harry Percival and Bob Gregory](https://www.cosmicpython.com/book/preface.html) | Follow the allocation example through domain models, repositories, aggregates, testing, and dependency injection. Python knowledge helps. | Free online; print available |
| [Game Programming Patterns — Robert Nystrom](https://gameprogrammingpatterns.com/) | Read Command, State, Observer, and Component for concrete designs and explicit tradeoffs. C++ examples; concepts extend beyond games. | Free online; print available |
| [A Philosophy of Software Design — John Ousterhout](https://web.stanford.edu/~ouster/cgi-bin/book.php) | Read about complexity, module depth, information hiding, and interfaces; apply the ideas while reviewing a small design. | Paid book; author material online |
| [Domain-Driven Design Distilled — Vaughn Vernon](https://www.informit.com/store/domain-driven-design-distilled-9780134434421) | A concise bridge from shared language and bounded contexts to entities, value objects, and aggregates. | Paid book |
| [Dependency Injection Principles, Practices, and Patterns — Steven van Deursen and Mark Seemann](https://www.manning.com/books/dependency-injection-principles-practices-patterns) | Constructor injection, composition roots, lifecycle, and design pitfalls; uses C# examples. | Paid book; publisher samples available |

## Overarching resources

- [MIT Software Construction](https://web.mit.edu/6.031/www/sp21/) — Free university readings and exercises covering specifications, abstract data types, invariants, testing, and thread safety.
- [Google Engineering Practices](https://google.github.io/eng-practices/) — Free practical guides for authors and reviewers; apply them to each increment of a project.
- [Martin Fowler's refactoring catalog](https://refactoring.com/catalog/) — Free transformation summaries; pick a specific change instead of reading the catalog linearly.
- [Cosmic Python project repository](https://github.com/cosmicpython/code) — Free runnable companion project with chapter branches; compare each design increment with its tests.
- [Google API Improvement Proposals](https://google.aip.dev/) — Free focused API design guides. Start with resource-oriented design, compatibility, pagination, and errors; this is reference material rather than a beginner course.

Use the topic Learn sections for focused introductions; return to these longer paths when you want a coherent project or deeper treatment.
