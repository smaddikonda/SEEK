---
title: "Factory Method"
description: "Let a creator's subclasses decide which product to instantiate while the creator retains its workflow."
sidebar:
  order: 24
---

## What it is

Let a creator's subclasses decide which product to instantiate while the creator retains its workflow.

## Why it matters

A report exporter needs the same export lifecycle for PDF and CSV without constructing either formatter inside the lifecycle.

## What to know

- [ ] Factory Method versus a static or simple factory
- [ ] Product contract and creator workflow
- [ ] Overridable creation hook
- [ ] Subclass coupling and injected supplier alternative

**Structure:** Creator → Product; ConcreteCreator overrides creation

**Java sketch (partial):**

```java
interface Formatter { void write(); }
abstract class Exporter {
  abstract Formatter formatter();
  final void export() { formatter().write(); }
}
class PdfExporter extends Exporter {
  Formatter formatter() { return new PdfFormatter(); }
}
```

**Tradeoffs:** One extension point isolates product creation; subclasses introduce coupling to the creator hierarchy. A constructor-injected factory function is often simpler. Do not confuse this with a static factory method or a switch-based simple factory.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Factory Method](https://refactoring.guru/design-patterns/factory-method) — Read the intent, structure and applicability.
- **Pattern catalog:** [Factory Method Design Pattern](https://sourcemaking.com/design_patterns/factory_method) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Factory Method in Java / Design Patterns](https://refactoring.guru/design-patterns/factory-method/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Factory Method Pattern in Java: Enhancing Flexibility with Polymorphic Manufacturing | Java Design Patterns](https://java-design-patterns.com/patterns/factory-method/) — Inspect the example implementation and applicability.
- **Worked guide:** [Factory Method Design Pattern in Java - GeeksforGeeks](https://www.geeksforgeeks.org/java/factory-method-design-pattern-in-java/) — Compare implementation choices.
- **Illustrated guide:** [Abstract Factory](https://refactoring.guru/design-patterns/abstract-factory) — Compare the problem addressed by this neighboring pattern.
- **YouTube video:** [Factory Method in Java | Why Your Code Needs This Pattern](https://www.youtube.com/watch?v=DGILYRo6vW4) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Factory Method Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=EdFq_JIThqM) — Compare participants and tradeoffs.

## Practice

- Build PDF and CSV creators; add JSON without altering the export workflow.
- Compare a supplier-based factory to subclassing; test lifecycle and construction failures.
- Test that both concrete creators follow the same export workflow.

## Readiness check

Explain who chooses the product and why the creator's workflow need not know its concrete type.

## Related topics

- [Abstract Factory](/technical-foundations/object-oriented-design-and-design-patterns/abstract-factory/)
- [Builder](/technical-foundations/object-oriented-design-and-design-patterns/builder/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
