---
title: "Command"
description: "Represent a request as a value or object, separating invocation from execution and its receiver."
sidebar:
  order: 37
---

## What it is

Represent a request as a value or object, separating invocation from execution and its receiver.

## Why it matters

A toolbar action must be invoked later, logged or placed in an undo history.

## What to know

- [ ] Command, receiver and invoker responsibilities
- [ ] Capturing arguments and deferred execution
- [ ] Undo, idempotency and serialization limits
- [ ] Runnable or function alternative

**Structure:** Invoker → Command → Receiver

**Java sketch (partial):**

```java
interface Command { void execute(); }
record Rename(Document doc, String name)
    implements Command {
  public void execute() { doc.rename(name); }
}
```

**Tradeoffs:** Allows queuing and undo metadata, but commands are not inherently idempotent, serializable or reversible. Use a Runnable when only deferred execution is needed.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Command](https://refactoring.guru/design-patterns/command) — Read the intent, structure and applicability.
- **Pattern catalog:** [Command Design Pattern](https://sourcemaking.com/design_patterns/command) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Command in Java / Design Patterns](https://refactoring.guru/design-patterns/command/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Command Pattern in Java: Empowering Flexible Command Execution | Java Design Patterns](https://java-design-patterns.com/patterns/command/) — Inspect the example implementation and applicability.
- **Open book chapter:** [Game Programming Patterns: Command](https://gameprogrammingpatterns.com/command.html) — Follow input commands and undo.
- **Worked guide:** [Command Design Pattern — DigitalOcean](https://www.digitalocean.com/community/tutorials/command-design-pattern) — Compare implementation choices.
- **YouTube video:** [Command Design Pattern Tutorial with Java Code Example for Beginners](https://www.youtube.com/watch?v=RsvTL3KkKgE) — Follow the problem and implementation walkthrough.
- **YouTube video:** [Command Design Pattern](https://www.youtube.com/watch?v=7Pj5kAhVBlg) — Compare participants and tradeoffs.

## Practice

- Implement rename and undo, preserving the old name and defining invalid undo behavior.
- Queue a command and decide whether it captures current state or a stable identifier.
- Decide what should happen if execution is attempted twice.

## Readiness check

Explain receiver, invoker and command; state which operations cannot be undone.

## Related topics

- [Memento](/technical-foundations/object-oriented-design-and-design-patterns/memento/)
- [Strategy](/technical-foundations/object-oriented-design-and-design-patterns/strategy/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
