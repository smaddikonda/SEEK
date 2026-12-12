---
title: "04. Software construction and low-level design"
description: "Turning requirements into clean, testable, extensible code."
sidebar:
  order: 0
---

Turning requirements into clean, testable, extensible code.

## How to use this track

Use the topic pages to identify gaps, follow the external resources, and practice applying the concepts. Each definition stays below 500 words; checklists, learning links, and exercises sit outside that limit. Every topic includes three practice scenarios and a readiness check.

Core means foundational to this track, not expertise in every language or framework. Select a language for hands-on work and distinguish conceptual understanding, practical ability, and actual experience.

## Topics

| Topic | Focus | Depth / priority |
|---|---|---|
| [Requirements decomposition](/technical-foundations/software-construction-and-lld/requirements-decomposition/) | Choosing the right problem and making progress reviewable before implementation expands. | Apply / Core |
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

## Suggested route

Begin with requirements and domain concepts. Define contracts and invariants, then choose boundaries and coordination. Implement a small example, test failures, review it, and use a changed requirement to evaluate extensibility.

## Track self-assessment

- **Conceptual understanding:** Explain the model, its limits, and the assumptions in your chosen language or design.
- **Hands-on ability:** Implement and test a small solution, including boundary and failure cases, then adapt it to a changed requirement.
- **Experience evidence:** Discuss a real decision with alternatives, outcomes, and limitations. Label practice projects separately from production experience.
