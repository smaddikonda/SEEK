---
title: "Adapter"
description: "Translate an existing object's incompatible interface into the contract a client expects."
sidebar:
  order: 29
---

## What it is

Translate an existing object's incompatible interface into the contract a client expects.

## Why it matters

A legacy temperature API reports Fahrenheit while application logic consumes Celsius.

## What to know

- [ ] Client target contract and external adaptee
- [ ] Object adapter versus inheritance-based adapter
- [ ] Type, unit and error translation
- [ ] Contract preservation and conversion loss

**Structure:** Client → Target ← Adapter → Adaptee

**Java sketch (partial):**

```java
record SensorAdapter(LegacySensor sensor)
    implements CelsiusSensor {
  public double read() {
    return (sensor.fahrenheit() - 32) * 5 / 9;
  }
}
```

**Tradeoffs:** Isolates external contracts and conversion logic, but translation may lose semantics or hide errors. A small mapping function may be enough.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Adapter](https://refactoring.guru/design-patterns/adapter) — Read the intent, structure and applicability.
- **Pattern catalog:** [Adapter Design Pattern](https://sourcemaking.com/design_patterns/adapter) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Adapter in Java / Design Patterns](https://refactoring.guru/design-patterns/adapter/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Adapter Pattern in Java: Seamless Integration of Incompatible Systems | Java Design Patterns](https://java-design-patterns.com/patterns/adapter/) — Inspect the example implementation and applicability.
- **Worked guide:** [Adapter Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/adapter-design-pattern-java) — Compare implementation choices.
- **Worked guide:** [Adapter Design Pattern in Java - GeeksforGeeks](https://www.geeksforgeeks.org/system-design/adapter-design-pattern-in-java/) — Compare implementation choices.
- **YouTube video:** [Adapter Design Pattern in Java | Low Level Design Interview Questions](https://www.youtube.com/watch?v=VrUbpLgd2fY) — Follow the problem and implementation walkthrough.
- **YouTube video:** [Adapter Design Pattern in Java (Real World Example + Interview Tips) | UML + Code implementation](https://www.youtube.com/watch?v=e-YY1D0eoaA) — Compare participants and tradeoffs.

## Practice

- Adapt a legacy API with different units and error codes; test boundary values and failures.
- Replace the legacy API with a second vendor without changing client logic.
- Document how an unsupported external operation maps to the target contract.

## Readiness check

Explain why changing an interface differs from enhancing behavior through Decorator.

## Related topics

- [Facade](/technical-foundations/object-oriented-design-and-design-patterns/facade/)
- [Decorator](/technical-foundations/object-oriented-design-and-design-patterns/decorator/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
