---
title: "Decorator"
description: "Wrap a component with another component implementing the same interface to add responsibilities by composition."
sidebar:
  order: 32
---

## What it is

Wrap a component with another component implementing the same interface to add responsibilities by composition.

## Why it matters

A notifier should support logging and retry independently without creating subclasses for each combination.

## What to know

- [ ] Component contract shared by wrappers
- [ ] Delegation and runtime layering
- [ ] Nesting order and resource ownership
- [ ] Decorator versus Proxy and Adapter

**Structure:** Client → Component ← Decorator → Component

**Java sketch (partial):**

```java
record Logged(Notifier inner) implements Notifier {
  public void send(String msg) {
    log(msg);
    inner.send(msg);
  }
}
```

**Tradeoffs:** Combines behavior at runtime; wrapper order, identity, failures and ownership may be subtle. Use a direct operation or middleware function when it is clearer.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Decorator](https://refactoring.guru/design-patterns/decorator) — Read the intent, structure and applicability.
- **Pattern catalog:** [Decorator Design Pattern](https://sourcemaking.com/design_patterns/decorator) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Decorator in Java / Design Patterns](https://refactoring.guru/design-patterns/decorator/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Decorator Pattern in Java: Extending Classes Dynamically | Java Design Patterns](https://java-design-patterns.com/patterns/decorator/) — Inspect the example implementation and applicability.
- **Worked guide:** [Decorator Design Pattern in Java Example — DigitalOcean](https://www.digitalocean.com/community/tutorials/decorator-design-pattern-in-java-example) — Compare implementation choices.
- **Worked guide:** [Decorator Design Pattern - GeeksforGeeks](https://www.geeksforgeeks.org/system-design/decorator-pattern/) — Compare implementation choices.
- **YouTube video:** [Decorator Design Pattern in Java | Real World Examples + Interview Questions](https://www.youtube.com/watch?v=YQmKVWZlpCc) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Decorator Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=v6tpISNjHf8) — Compare participants and tradeoffs.

## Practice

- Build logging and retry wrappers; test both nesting orders and a thrown exception.
- Compare an inheritance hierarchy with composable wrappers, including duplicate side effects.
- Test which wrapper sees a failed delivery and whether retry repeats logging.

## Readiness check

Explain how the behavior changes while the contract remains stable; contrast with Proxy.

## Related topics

- [Proxy](/technical-foundations/object-oriented-design-and-design-patterns/proxy/)
- [Adapter](/technical-foundations/object-oriented-design-and-design-patterns/adapter/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
