---
title: "Singleton"
description: "Restrict an instance to one within a defined runtime scope and provide a way to access it."
sidebar:
  order: 28
---

## What it is

Restrict an instance to one within a defined runtime scope and provide a way to access it.

## Why it matters

A process-local registry needs one coordinator, but its state must not become an implicit dependency.

## What to know

- [ ] Process/class-loader scope
- [ ] Controlled and thread-safe initialization
- [ ] Mutable state synchronization and lifecycle
- [ ] Hidden dependency versus explicit injection

**Structure:** Client → instance provider → Single instance

**Java sketch (partial):**

```java
enum Registry {
  INSTANCE;
} // One enum constant per defining class loader.
```

**Tradeoffs:** Global access hides dependencies and complicates testing and lifecycle. A DI-managed application-scoped instance with explicit injection is often preferable. Neither is a distributed singleton or automatically thread-safe in its methods.

## Depth and priority

**Depth:** Apply. **Priority:** Role-dependent. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Singleton](https://refactoring.guru/design-patterns/singleton) — Read the intent, structure and applicability.
- **Pattern catalog:** [Singleton Design Pattern](https://sourcemaking.com/design_patterns/singleton) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Singleton in Java / Design Patterns](https://refactoring.guru/design-patterns/singleton/java/example) — Trace the concrete Java collaborators and client calls.
- **Article:** [Martin Fowler: Dependency Injection](https://martinfowler.com/articles/injection.html) — Compare injected instances and container-managed lifetimes.
- **Original article:** [Oracle: When is a Singleton not a Singleton?](https://www.oracle.com/technical-resources/articles/java/singleton.html) — Read about class-loader scope and identity.
- **Worked guide:** [Drawbacks of the Singleton Design Pattern — Baeldung](https://www.baeldung.com/JAVA-PATTERNS-SINGLETON-CONS) — Compare implementation choices.
- **YouTube video:** [Singleton Design Pattern in Java | Lazy Initialization, Synchronization & Double-Checked Locking](https://www.youtube.com/watch?v=XJDg-seVkXc) — Follow the problem and implementation walkthrough.
- **YouTube video:** [Singleton Design Pattern | Implementation with details & code ✌🏻](https://www.youtube.com/watch?v=oeQWxhlnCHM) — Compare participants and tradeoffs.

## Practice

- Compare an enum singleton with constructor injection of one registry; isolate tests.
- Run concurrent updates to mutable registry state and identify needed synchronization.
- Compare the lifetime of an injected per-request and application-scoped instance.

## Readiness check

Explain scope, safe initialization, mutable state and why one object is not one across processes.

## Related topics

- [Dependency injection and inversion of control](/technical-foundations/object-oriented-design-and-design-patterns/dependency-injection-and-inversion-of-control/)
- [Dependency Inversion Principle (DIP)](/technical-foundations/object-oriented-design-and-design-patterns/dependency-inversion-principle/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
