---
title: "Flyweight"
description: "Share reusable intrinsic state among many logical objects while keeping per-instance extrinsic state outside the shared object."
sidebar:
  order: 34
---

## What it is

Share reusable intrinsic state among many logical objects while keeping per-instance extrinsic state outside the shared object.

## Why it matters

Thousands of map markers reuse icon metadata while retaining separate coordinates.

## What to know

- [ ] Intrinsic immutable state versus extrinsic state
- [ ] Flyweight factory and cache keys
- [ ] Memory measurement and lookup cost
- [ ] Retention and shared-state hazards

**Structure:** Registry → Shared Icon; Marker → Icon + coordinates

**Java sketch (partial):**

```java
record Icon(String assetId) {}
record Marker(int x, int y, Icon icon) {}
// An icon registry reuses the same Icon per assetId.
```

**Tradeoffs:** Reduces repeated allocation when many objects share state; lookup and cache retention add cost. Measure memory before adopting it.

## Depth and priority

**Depth:** Defend. **Priority:** Advanced. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Flyweight](https://refactoring.guru/design-patterns/flyweight) — Read the intent, structure and applicability.
- **Pattern catalog:** [Flyweight Design Pattern](https://sourcemaking.com/design_patterns/flyweight) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Flyweight in Java / Design Patterns](https://refactoring.guru/design-patterns/flyweight/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Flyweight Pattern in Java: Maximizing Memory Efficiency with Shared Object Instances | Java Design Patterns](https://java-design-patterns.com/patterns/flyweight/) — Inspect the example implementation and applicability.
- **Open book chapter:** [Game Programming Patterns: Flyweight](https://gameprogrammingpatterns.com/flyweight.html) — Examine intrinsic and extrinsic data and memory savings.
- **Worked guide:** [Flyweight Pattern in Java — Baeldung](https://www.baeldung.com/Java-flyweight) — Compare implementation choices.
- **YouTube video:** [The Flyweight Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=qscOsQV-K14) — Follow the problem and implementation walkthrough.
- **YouTube video:** [What is Flyweight design pattern? | Complete Tutorial with Java Examples](https://www.youtube.com/watch?v=w2JitxSYMhc) — Compare participants and tradeoffs.

## Practice

- Create 100,000 markers with shared icons; compare heap usage against separate objects.
- Ensure changes to a marker position do not mutate icon state; bound the icon cache.
- Compare retained memory with and without a bounded flyweight cache.

## Readiness check

Identify intrinsic versus extrinsic fields and justify sharing with a measurement.

## Related topics

- [Prototype](/technical-foundations/object-oriented-design-and-design-patterns/prototype/)
- [Object lifecycle, mutability and immutability](/technical-foundations/object-oriented-design-and-design-patterns/object-lifecycle-mutability-and-immutability/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
