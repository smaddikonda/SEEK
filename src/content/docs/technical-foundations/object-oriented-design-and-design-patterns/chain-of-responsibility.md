---
title: "Chain of Responsibility"
description: "Pass a request along an ordered set of handlers so each can handle, reject, or forward it according to a defined protocol."
sidebar:
  order: 36
---

## What it is

Pass a request along an ordered set of handlers so each can handle, reject, or forward it according to a defined protocol.

## Why it matters

An approval request escalates from a team lead to a director when a limit is exceeded.

## What to know

- [ ] Handler chain, ordering and terminal case
- [ ] First match versus run-all forwarding
- [ ] Handling rejection or failure
- [ ] Explicit loop versus linked handlers

**Structure:** Request → Handler A → Handler B → terminal handler

**Java sketch (partial):**

```java
record LimitHandler(int limit, Handler next)
    implements Handler {
  public boolean approve(int amount) {
    return amount <= limit || next.approve(amount);
  }
}
// Use a final handler that returns false.
```

**Tradeoffs:** Separates decisions and ordering, but unhandled requests, loops and implicit order are risks. A simple loop over handlers may be clearer than linked objects.

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Chain of Responsibility](https://refactoring.guru/design-patterns/chain-of-responsibility) — Read the intent, structure and applicability.
- **Pattern catalog:** [Chain of Responsibility](https://sourcemaking.com/design_patterns/chain_of_responsibility) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Chain of Responsibility in Java / Design Patterns](https://refactoring.guru/design-patterns/chain-of-responsibility/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Chain of Responsibility Pattern in Java: Building Robust Request Handling Mechanisms | Java Design Patterns](https://java-design-patterns.com/patterns/chain-of-responsibility/) — Inspect the example implementation and applicability.
- **Worked guide:** [Chain of Responsibility Design Pattern in Java — Baeldung](https://www.baeldung.com/CHAIN-OF-RESPONSIBILITY-PATTERN) — Compare implementation choices.
- **Worked guide:** [Chain of Responsibility Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/chain-of-responsibility-design-pattern-in-java) — Compare implementation choices.
- **YouTube video:** [Chain of Responsibility Design Pattern Tutorial with Java Code Example for Beginners](https://www.youtube.com/watch?v=MdFuKYgUlzI) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Chain of Responsibility Pattern Explained & Implemented — Geekific](https://www.youtube.com/watch?v=FafNcoBvVQo) — Compare participants and tradeoffs.

## Practice

- Implement approval limits with an explicit final rejection handler; test exact limits.
- Reorder handlers and compare results; distinguish stop-at-first from run-all middleware.
- Test an unhandled request with no valid approval level.

## Readiness check

Explain the propagation policy and how unhandled requests terminate.

## Related topics

- [Command](/technical-foundations/object-oriented-design-and-design-patterns/command/)
- [Decorator](/technical-foundations/object-oriented-design-and-design-patterns/decorator/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
