---
title: "Dependency injection and inversion of control"
description: "Inversion of control moves control of assembly or execution away from a component; dependency injection supplies its collaborators from outside."
sidebar:
  order: 21
---

## What it is

Inversion of control moves control of assembly or execution away from a component; dependency injection supplies its collaborators from outside.

## Why it matters

Explicit dependencies improve reuse and test seams. Containers are optional and can hide lifecycle or wiring errors if overused.

## What to know

- [ ] Constructor, setter and method injection
- [ ] Composition root
- [ ] Lifecycle and scopes
- [ ] IoC beyond dependency injection
- [ ] Service locator tradeoffs

**Example:** A Java Checkout(PaymentPort payments) receives its dependency from main or a framework. It need not fetch a global service or instantiate a vendor client.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Object-oriented fundamentals and relevant low-level design concepts.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Focused guide:** [Inversion of Control Containers and the Dependency Injection pattern](https://www.martinfowler.com/articles/injection.html) — Read the explanation and relevant examples.
- **Focused guide:** [Inversion of Control and Dependency Injection with Spring — Baeldung](https://www.baeldung.com/inversion-control-and-dependency-injection-in-spring-) — Read the explanation and relevant examples.
- **Focused guide:** [Inversion Of Control](https://martinfowler.com/bliki/InversionOfControl.html) — Read the explanation and relevant examples.
- **Focused guide:** [Dependency Injection vs. Service Locator — Baeldung](https://www.baeldung.com/cs/dependency-injection-vs-service-locator) — Read the explanation and relevant examples.
- **Focused guide:** [Inversion of Control — Baeldung](https://www.baeldung.com/cs/ioc) — Read the explanation and relevant examples.
- **Article / tutorial:** [Mark Seemann: Composition Root](https://blog.ploeh.dk/2011/07/28/CompositionRoot/) — Put construction at the entry point and reason about dependency ownership.
- **YouTube video:** [What is Dependency Injection?](https://www.youtube.com/watch?v=gD3TWLkHw4w) — Follow the explanation; try the practice exercise.
- **YouTube video:** [Dependency Injection Finally Explained Properly!](https://www.youtube.com/watch?v=HcjrVakEFJM) — Follow the explanation; try the practice exercise.

## Practice

- Wire an object graph manually, then replace one dependency with a fake.
- Compare constructor injection with a service locator; test missing or invalid dependencies.
- Document a failure case and test it.

## Readiness check

Explain who creates objects, who owns their lifetime, and where dependencies are visible.

## Related topics

- [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/)
- [Dependency Inversion Principle (DIP)](/technical-foundations/object-oriented-design-and-design-patterns/dependency-inversion-principle/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
