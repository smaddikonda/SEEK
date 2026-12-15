---
title: "Template Method"
description: "Define a fixed algorithm skeleton in a base class while allowing subclasses to implement selected steps."
sidebar:
  order: 45
---

## What it is

Define a fixed algorithm skeleton in a base class while allowing subclasses to implement selected steps.

## Why it matters

Import jobs share validate, transform and save stages but parse different input formats.

## What to know

- [ ] Fixed algorithm skeleton and variable hooks
- [ ] Override direction and base-class invariants
- [ ] Fragile inheritance and testability
- [ ] Template Method versus composed Strategy

**Structure:** Base.template() → overrideable hooks

**Java sketch (partial):**

```java
abstract class Importer {
  final void run() {
    validate();
    parse();
    save();
  }
  abstract void parse();
  // Shared validate() and save() omitted.
}
```

**Tradeoffs:** Enforces shared ordering but creates a fragile inheritance dependency. A composed pipeline of functions may offer more flexible variation.

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Template Method](https://refactoring.guru/design-patterns/template-method) — Read the intent, structure and applicability.
- **Pattern catalog:** [Template Method Design Pattern](https://sourcemaking.com/design_patterns/template_method) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Template Method in Java / Design Patterns](https://refactoring.guru/design-patterns/template-method/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Template Method Pattern in Java: Streamlining Complex Algorithms with Predefined Scaffolds | Java Design Patterns](https://java-design-patterns.com/patterns/template-method/) — Inspect the example implementation and applicability.
- **Worked guide:** [Template Method Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/template-method-design-pattern-in-java) — Compare implementation choices.
- **Worked guide:** [Template Method Design Pattern in Java - GeeksforGeeks](https://www.geeksforgeeks.org/system-design/template-method-design-pattern-in-java/) — Compare implementation choices.
- **YouTube video:** [Template Method Design Pattern](https://www.youtube.com/watch?v=aR1B8MlwbRI) — Follow the problem and implementation walkthrough.
- **YouTube video:** [Template Method Design Pattern Tutorial with Java Coding Example | Template Method Pattern Explained](https://www.youtube.com/watch?v=7kQ2-7qy5hY) — Compare participants and tradeoffs.

## Practice

- Implement CSV and JSON importers; test that validation precedes saving and errors stop the flow.
- Replace subclass hooks with injected functions; compare extension and testing costs.
- Verify a parse failure prevents saving in every subclass.

## Readiness check

Explain which steps must be fixed and who controls the algorithm; compare Strategy.

## Related topics

- [Strategy](/technical-foundations/object-oriented-design-and-design-patterns/strategy/)
- [Inheritance and subtyping](/technical-foundations/object-oriented-design-and-design-patterns/inheritance-and-subtyping/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
