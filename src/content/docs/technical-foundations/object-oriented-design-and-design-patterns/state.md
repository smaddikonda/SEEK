---
title: "State"
description: "Delegate behavior to an object representing current state, making state-dependent behavior and transitions explicit."
sidebar:
  order: 43
---

## What it is

Delegate behavior to an object representing current state, making state-dependent behavior and transitions explicit.

## Why it matters

An order accepts cancellation before shipment but rejects it after shipping.

## What to know

- [ ] Current state and transition ownership
- [ ] State-specific behavior and valid transitions
- [ ] State objects versus explicit transition table
- [ ] State versus Strategy

**Structure:** Context → State ← Concrete states

**Java sketch (partial):**

```java
interface OrderState {
  void cancel(Order order);
}
class Pending implements OrderState {
  public void cancel(Order o) {
    o.transitionTo(new Cancelled());
  }
}
```

**Tradeoffs:** Removes scattered branching but distributes transitions among classes. A transition table or enum switch can be clearer for small finite state machines.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [State](https://refactoring.guru/design-patterns/state) — Read the intent, structure and applicability.
- **Pattern catalog:** [State Design Pattern](https://sourcemaking.com/design_patterns/state) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [State in Java / Design Patterns](https://refactoring.guru/design-patterns/state/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [State Pattern in Java: Enhancing Behavior Dynamics with State Encapsulation | Java Design Patterns](https://java-design-patterns.com/patterns/state/) — Inspect the example implementation and applicability.
- **Open book chapter:** [Game Programming Patterns: State](https://gameprogrammingpatterns.com/state.html) — Compare state machines with state objects and entry actions.
- **Worked guide:** [State Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/state-design-pattern-java) — Compare implementation choices.
- **YouTube video:** [State Design Pattern Tutorial with Java Code Example for Beginners](https://www.youtube.com/watch?v=MAhsPU0bbhc) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The State Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=abX4xzaAsoc) — Compare participants and tradeoffs.

## Practice

- Implement pending, shipped and cancelled states with tests for legal and illegal transitions.
- Compare a table-driven machine with state objects for adding a return workflow.
- Test that a terminal state rejects subsequent invalid transitions.

## Readiness check

Explain state ownership and transition policy; distinguish state from caller-selected Strategy.

## Related topics

- [Strategy](/technical-foundations/object-oriented-design-and-design-patterns/strategy/)
- [Object lifecycle, mutability and immutability](/technical-foundations/object-oriented-design-and-design-patterns/object-lifecycle-mutability-and-immutability/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
