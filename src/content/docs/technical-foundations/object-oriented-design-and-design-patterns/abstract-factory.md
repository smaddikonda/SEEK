---
title: "Abstract Factory"
description: "Create compatible families of related products through a factory interface, without exposing concrete implementations."
sidebar:
  order: 25
---

## What it is

Create compatible families of related products through a factory interface, without exposing concrete implementations.

## Why it matters

A cross-platform interface must build buttons and menus with matching themes rather than mixing incompatible widgets.

## What to know

- [ ] Product families versus product kinds
- [ ] Compatible products and factory contracts
- [ ] Concrete factory selection
- [ ] Adding families versus adding product kinds

**Structure:** Client → ThemeFactory → {Button, Menu}

**Java sketch (partial):**

```java
interface ThemeFactory {
  Button button();
  Menu menu();
}
class DarkTheme implements ThemeFactory {
  public Button button() { return new DarkButton(); }
  public Menu menu() { return new DarkMenu(); }
}
```

**Tradeoffs:** Adding families is straightforward; adding a new product kind changes every factory. If only one product varies, a factory method or supplier may suffice.

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Abstract Factory](https://refactoring.guru/design-patterns/abstract-factory) — Read the intent, structure and applicability.
- **Pattern catalog:** [Abstract Factory Design Pattern](https://sourcemaking.com/design_patterns/abstract_factory) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Abstract Factory in Java / Design Patterns](https://refactoring.guru/design-patterns/abstract-factory/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Abstract Factory Pattern in Java: Mastering Object Creation Elegantly | Java Design Patterns](https://java-design-patterns.com/patterns/abstract-factory/) — Inspect the example implementation and applicability.
- **Worked guide:** [Abstract Factory Design Pattern in Java: Tutorial — DigitalOcean](https://www.digitalocean.com/community/tutorials/abstract-factory-design-pattern-in-java) — Compare implementation choices.
- **Worked guide:** [Abstract Factory in Go / Design Patterns](https://refactoring.guru/design-patterns/abstract-factory/go/example) — Compare implementation choices.
- **YouTube video:** [The Abstract Factory Design Pattern In Java](https://www.youtube.com/watch?v=5HF6l7H80nM) — Follow the problem and implementation walkthrough.
- **YouTube video:** [Abstract Factory Design Pattern](https://www.youtube.com/watch?v=xbjAsdAK4xQ) — Compare participants and tradeoffs.

## Practice

- Build light and dark factories; test that each produces a consistent family.
- Add a third product kind and measure which interfaces and implementations change.
- Test that a family cannot accidentally combine incompatible widgets.

## Readiness check

Distinguish adding a family from adding a product type, and compare with Factory Method.

## Related topics

- [Factory Method](/technical-foundations/object-oriented-design-and-design-patterns/factory-method/)
- [Bridge](/technical-foundations/object-oriented-design-and-design-patterns/bridge/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
