---
title: "Memento"
description: "Capture enough of an object's internal state to restore it later without exposing mutable internals to the caretaker."
sidebar:
  order: 41
---

## What it is

Capture enough of an object's internal state to restore it later without exposing mutable internals to the caretaker.

## Why it matters

An editor needs bounded undo snapshots for text content.

## What to know

- [ ] Originator, memento and caretaker
- [ ] Immutable snapshot, restoration and encapsulation
- [ ] Bounded history and external effects
- [ ] Memento versus inverse command

**Structure:** Originator → Snapshot; Caretaker stores Snapshot

**Java sketch (partial):**

```java
record Snapshot(String text) {}
class Editor {
  private String text;
  Snapshot save() { return new Snapshot(text); }
  void restore(Snapshot s) { text = s.text(); }
}
```

**Tradeoffs:** Provides restoration without coupling history to implementation; full snapshots consume memory and may not reverse external effects. Consider diffs or command histories.

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Memento](https://refactoring.guru/design-patterns/memento) — Read the intent, structure and applicability.
- **Pattern catalog:** [Memento Design Pattern](https://sourcemaking.com/design_patterns/memento) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Memento in Java / Design Patterns](https://refactoring.guru/design-patterns/memento/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Memento Pattern in Java: Preserving Object State for Undo Operations | Java Design Patterns](https://java-design-patterns.com/patterns/memento/) — Inspect the example implementation and applicability.
- **Worked guide:** [Memento Design Pattern in Java — Baeldung](https://www.baeldung.com/java-memento-design-pattern) — Compare implementation choices.
- **Worked guide:** [Memento Design Pattern in C++](https://sourcemaking.com/design_patterns/memento/cpp/1) — Compare implementation choices.
- **YouTube video:** [Memento Design Pattern in Java | Full Design Patterns Tutorial](https://www.youtube.com/watch?v=t7gl1Hktwdc) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Memento Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=_Q5rXfGuyLQ) — Compare participants and tradeoffs.

## Practice

- Support two undo steps; test snapshot independence and history bounds.
- Decide what happens to file or network effects when local state is restored.
- Test that restoring an older snapshot leaves later snapshots unchanged.

## Readiness check

Explain originator, memento and caretaker; compare snapshots with inverse commands.

## Related topics

- [Command](/technical-foundations/object-oriented-design-and-design-patterns/command/)
- [Object lifecycle, mutability and immutability](/technical-foundations/object-oriented-design-and-design-patterns/object-lifecycle-mutability-and-immutability/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
