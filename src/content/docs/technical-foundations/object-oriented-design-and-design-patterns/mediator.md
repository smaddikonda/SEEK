---
title: "Mediator"
description: "Centralize collaboration rules among peers so they need not reference one another directly."
sidebar:
  order: 40
---

## What it is

Centralize collaboration rules among peers so they need not reference one another directly.

## Why it matters

A dialog must enable submit when fields are valid and reset other widgets on selection changes.

## What to know

- [ ] Peer references versus centralized collaboration
- [ ] Mediator coordination rules
- [ ] Callback lifecycles and cycles
- [ ] Mediator versus Observer and Facade

**Structure:** Colleague A → Mediator → Colleague B

**Java sketch (partial):**

```java
class DialogMediator {
  void changed(Field field) {
    submit.setEnabled(email.valid() && name.valid());
  }
} // Fields report changes to the mediator.
```

**Tradeoffs:** Reduces peer-to-peer dependency but can concentrate too much policy in one object. A simple event callback or state reducer may suffice.

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Mediator](https://refactoring.guru/design-patterns/mediator) — Read the intent, structure and applicability.
- **Pattern catalog:** [Mediator Design Pattern](https://sourcemaking.com/design_patterns/mediator) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Mediator in Java / Design Patterns](https://refactoring.guru/design-patterns/mediator/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Mediator Pattern in Java: Simplifying Object Communications in Complex Systems | Java Design Patterns](https://java-design-patterns.com/patterns/mediator/) — Inspect the example implementation and applicability.
- **Worked guide:** [Mediator Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/mediator-design-pattern-java) — Compare implementation choices.
- **Worked guide:** [Mediator Design Pattern in C++](https://sourcemaking.com/design_patterns/mediator/cpp/1) — Compare implementation choices.
- **YouTube video:** [Mediator Design Pattern in Java | Full Design Patterns Tutorial](https://www.youtube.com/watch?v=9Cm6pSZlZwc) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Mediator Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=35D5cBosD4c) — Compare participants and tradeoffs.

## Practice

- Model three dialog widgets through a mediator; test coordination without real UI controls.
- Add a validation rule and track which components change; identify excessive mediator responsibility.
- Test validation updates in two different field-change orders.

## Readiness check

Distinguish bidirectional coordination from a facade or one-to-many observer.

## Related topics

- [Facade](/technical-foundations/object-oriented-design-and-design-patterns/facade/)
- [Observer](/technical-foundations/object-oriented-design-and-design-patterns/observer/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
