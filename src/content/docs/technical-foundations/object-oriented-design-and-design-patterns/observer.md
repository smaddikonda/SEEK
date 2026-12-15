---
title: "Observer"
description: "Notify interested subscribers when a subject changes or emits an event, without requiring the subject to know each subscriber's concrete type."
sidebar:
  order: 42
---

## What it is

Notify interested subscribers when a subject changes or emits an event, without requiring the subject to know each subscriber's concrete type.

## Why it matters

Several views need updates when a document changes.

## What to know

- [ ] Publisher and subscription contract
- [ ] Subscribe and unsubscribe ownership
- [ ] Synchronous versus asynchronous notifications
- [ ] Reentrancy, failures and ordering

**Structure:** Subject → Listener interface ← Concrete subscribers

**Java sketch (partial):**

```java
interface Listener { void changed(Event event); }
class Subject {
  void publish(Event e) {
    for (Listener l : List.copyOf(listeners)) {
      l.changed(e);
    }
  }
} // Listener registration omitted.
```

**Tradeoffs:** Decouples publishers from subscribers but lifecycle, reentrancy, ordering and slow or failing listeners matter. In-process observation does not imply distributed delivery guarantees.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Observer](https://refactoring.guru/design-patterns/observer) — Read the intent, structure and applicability.
- **Pattern catalog:** [Observer Design Pattern](https://sourcemaking.com/design_patterns/observer) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Observer in Java / Design Patterns](https://refactoring.guru/design-patterns/observer/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Observer Pattern in Java: Mastering Reactive Interfaces in Java Applications | Java Design Patterns](https://java-design-patterns.com/patterns/observer/) — Inspect the example implementation and applicability.
- **Open book chapter:** [Game Programming Patterns: Observer](https://gameprogrammingpatterns.com/observer.html) — Examine notification order, lifetime and synchronous calls.
- **Worked guide:** [Observer Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/observer-design-pattern-in-java) — Compare implementation choices.
- **YouTube video:** [Observer Design Pattern in Java Explained | Complete Hands-On Implementation](https://www.youtube.com/watch?v=3ugiKXL-uIA) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Observer Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=-oLDJ2dbadA) — Compare participants and tradeoffs.

## Practice

- Implement subscription and removal; test a listener that unsubscribes during dispatch.
- Specify synchronous versus asynchronous delivery; test failure of one listener.
- Test multiple listeners and document whether failure stops delivery.

## Readiness check

Explain subscription ownership and compare observer with brokered pub/sub.

## Related topics

- [Mediator](/technical-foundations/object-oriented-design-and-design-patterns/mediator/)
- [State](/technical-foundations/object-oriented-design-and-design-patterns/state/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
