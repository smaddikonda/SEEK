---
title: "Composite"
description: "Represent recursive part-whole trees through a shared component contract, allowing leaves and groups to be treated uniformly for supported operations."
sidebar:
  order: 31
---

## What it is

Represent recursive part-whole trees through a shared component contract, allowing leaves and groups to be treated uniformly for supported operations.

## Why it matters

A file browser calculates directory size using the same operation on files and nested directories.

## What to know

- [ ] Recursive part-whole relationships
- [ ] Common component operation
- [ ] Leaf versus composite management API
- [ ] Tree invariants, cycles and ownership

**Structure:** Component ← Leaf, Composite → children: Component

**Java sketch (partial):**

```java
record FileNode(long size) implements Node {}
record Folder(List<Node> children) implements Node {
  public long size() {
    return children.stream().mapToLong(Node::size).sum();
  }
}
```

**Tradeoffs:** Simplifies tree traversal but not every operation makes sense for leaves. Prevent cycles and define ownership; avoid a forced universal interface.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Composite](https://refactoring.guru/design-patterns/composite) — Read the intent, structure and applicability.
- **Pattern catalog:** [Composite Design Pattern](https://sourcemaking.com/design_patterns/composite) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Composite in Java / Design Patterns](https://refactoring.guru/design-patterns/composite/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Composite Pattern in Java: Building Flexible Tree Structures | Java Design Patterns](https://java-design-patterns.com/patterns/composite/) — Inspect the example implementation and applicability.
- **Worked guide:** [Composite Design Pattern in Java - GeeksforGeeks](https://www.geeksforgeeks.org/java/composite-design-pattern-in-java/) — Compare implementation choices.
- **Worked guide:** [Composite Design Pattern in Java — DigitalOcean](https://www.digitalocean.com/community/tutorials/composite-design-pattern-in-java) — Compare implementation choices.
- **YouTube video:** [Composite Design Pattern](https://www.youtube.com/watch?v=2HUnoKyC9l0) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Composite Pattern Explained and Implemented in Java — Geekific](https://www.youtube.com/watch?v=oo9AsGqnisk) — Compare participants and tradeoffs.

## Practice

- Implement files and folders with recursive size and test empty/nested groups.
- Decide whether add-child belongs to Node or Folder; test cycle prevention.
- Prevent clients from mutating the child list behind the composite.

## Readiness check

Explain uniform operations, recursion, and how the API rejects invalid leaf operations.

## Related topics

- [Association, aggregation and composition](/technical-foundations/object-oriented-design-and-design-patterns/association-aggregation-and-composition/)
- [Visitor](/technical-foundations/object-oriented-design-and-design-patterns/visitor/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
