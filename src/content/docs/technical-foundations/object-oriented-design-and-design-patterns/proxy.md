---
title: "Proxy"
description: "Stand in for a subject through its contract to control access, loading, or remote interaction."
sidebar:
  order: 35
---

## What it is

Stand in for a subject through its contract to control access, loading, or remote interaction.

## Why it matters

A report object is expensive to load, or access must be checked before the real service is called.

## What to know

- [ ] Proxy and subject contract
- [ ] Virtual, protection and remote proxy
- [ ] Delegation policy and transparent failures
- [ ] Proxy versus Decorator

**Structure:** Client → Subject ← Proxy → RealSubject

**Java sketch (partial):**

```java
record Authorized(Reports target, Policy policy)
    implements Reports {
  public Report load(Id id) {
    policy.check(id);
    return target.load(id);
  }
}
```

**Tradeoffs:** Centralizes access policy or laziness but may hide network latency, stale caches or exceptions. Authorization must be enforced at the actual trust boundary too.

## Depth and priority

**Depth:** Implement. **Priority:** Core. **Prerequisites:** Interfaces and composition.

## Learn

Start with the highlighted pick, then choose resources to close checklist gaps. You do not need to finish them all.

- **Start with this · Illustrated guide:** [Proxy](https://refactoring.guru/design-patterns/proxy) — Read the intent, structure and applicability.
- **Pattern catalog:** [Proxy Design Pattern](https://sourcemaking.com/design_patterns/proxy) — Compare intent, participants and rules of thumb.
- **Worked Java example:** [Proxy in Java / Design Patterns](https://refactoring.guru/design-patterns/proxy/java/example) — Trace the concrete Java collaborators and client calls.
- **Worked Java example:** [Proxy Pattern in Java: Enhancing Security and Control with Smart Proxies | Java Design Patterns](https://java-design-patterns.com/patterns/proxy/) — Inspect the example implementation and applicability.
- **Worked guide:** [Proxy Method Design Pattern in Java - GeeksforGeeks](https://www.geeksforgeeks.org/system-design/proxy-method-design-pattern-in-java/) — Compare implementation choices.
- **Worked guide:** [Proxy Design Pattern — DigitalOcean](https://www.digitalocean.com/community/tutorials/proxy-design-pattern) — Compare implementation choices.
- **YouTube video:** [Proxy Design Pattern in Java - Explained with UML, Real World Use Case & Code](https://www.youtube.com/watch?v=hAW-wQkRDjg) — Follow the problem and implementation walkthrough.
- **YouTube video:** [The Proxy Design Pattern in Java Tutorial Example](https://www.youtube.com/watch?v=U9_GwRLPuyk) — Compare participants and tradeoffs.

## Practice

- Write a lazy proxy and test first access, repeated access and loading failure.
- Compare an authorized proxy with a decorator that records timing; test denial before delegation.
- Mock the target and verify a denied request never reaches it.

## Readiness check

Explain how the stand-in preserves the subject contract, including failure semantics.

## Related topics

- [Decorator](/technical-foundations/object-oriented-design-and-design-patterns/decorator/)
- [Adapter](/technical-foundations/object-oriented-design-and-design-patterns/adapter/)

[Back to Object-oriented design and design patterns](/technical-foundations/object-oriented-design-and-design-patterns/)
