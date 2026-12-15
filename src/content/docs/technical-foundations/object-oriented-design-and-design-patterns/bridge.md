---
title: "Bridge"
description: "Split two independently varying dimensions into collaborating abstractions instead of multiplying subclasses."
sidebar:
  order: 30
---

## What it is

Split two independently varying dimensions into collaborating abstractions instead of multiplying subclasses.

## Why it matters

Alert types and delivery channels vary independently; avoid EmailCriticalAlert, SmsCriticalAlert and every combination.

## What to know

- [ ] Two orthogonal dimensions of variation
- [ ] Abstraction and implementor contracts
- [ ] Subclass multiplication versus composition
- [ ] Bridge versus Adapter and Strategy

**Structure:** Alert abstraction → Channel implementor

**Java sketch (partial):**

```java
abstract class Alert {
  final Channel channel;
  Alert(Channel channel) { this.channel = channel; }
  abstract void send(String message);
}
// UrgentAlert and ScheduledAlert can use any Channel.
```

**Tradeoffs:** Avoids a Cartesian product of subclasses; adds indirection and two contracts. If only one axis varies, a single strategy or direct delegation may suffice.

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Bridge](https://refactoring.guru/design-patterns/bridge) — Read the intent, structure and applicability.
- **Pattern catalog:** [Bridge Design Pattern](https://sourcemaking.com/design_patterns/bridge) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Bridge in Java / Design Patterns](https://refactoring.guru/design-patterns/bridge/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Bridge Pattern in Java: Decouple Abstraction from Implementation | Java Design Patterns](https://java-design-patterns.com/patterns/bridge/) — Inspect the example implementation and applicability.
- **Worked guide:** [Bridge Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/bridge-design-pattern-java) — Compare implementation choices.
- **Worked guide:** [Bridge Design Pattern - GeeksforGeeks](https://www.geeksforgeeks.org/system-design/bridge-design-pattern/) — Compare implementation choices.
- **YouTube video:** [Bridge Design Pattern](https://www.youtube.com/watch?v=9jIgSsIfh_8) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Bridge Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=88kAIisOiYs) — Compare participants and tradeoffs.

## Practice

- Implement urgent and scheduled alerts with email and SMS channels; add a third channel.
- Compare subclass count and coupling before and after extracting the independent implementation axis.
- Add a new alert type without adding a corresponding channel subclass.

## Readiness check

Identify both variation dimensions and distinguish intentional separation from adapting a legacy API.

## Related topics

- [Adapter](/technical-foundations/object-oriented-design-and-design-patterns/adapter/)
- [Strategy](/technical-foundations/object-oriented-design-and-design-patterns/strategy/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
