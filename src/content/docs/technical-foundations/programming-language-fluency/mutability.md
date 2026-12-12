---
title: "Mutability"
description: "Concepts, resources, and practice for mutability."
sidebar:
  order: 4
---

## Definition

Mutability describes whether observable state can change after creation. An immutable binding, an immutable object, and a read-only view are different guarantees. A container may prevent replacement of entries while the objects inside remain mutable.

Mutation can be appropriate, but aliases make its effects harder to reason about. Immutability, defensive copying, and controlled update methods reduce that ambiguity with different performance and ownership costs. Use the language’s actual guarantees rather than treating keywords such as const or readonly as universal deep immutability.

## Why it matters

Controlling side effects and making ownership and shared-state behavior explicit.

## What to know

- [ ] Binding versus object immutability
- [ ] Shallow versus deep immutability
- [ ] Aliasing, defensive copies, and read-only views
- [ ] Persistent structures and copy costs
- [ ] Controlled mutation and observable side effects

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Values, objects, and references.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **University reading:** [MIT Software Construction: Mutability and Immutability](https://web.mit.edu/6.031/www/sp21/classes/08-immutability/) — Trace aliasing, mutation, and defensive-copy boundaries with snapshot diagrams.
- **Worked reference:** [MDN: const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const) — Separate immutable bindings from mutable referenced objects.
- **Worked reference:** [MDN: Object.freeze](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze) — Study shallow freezing, nested mutation, and the deep-freeze example.
- **Focused documentation:** [Python: copy — Shallow and Deep Copy Operations](https://docs.python.org/3/library/copy.html) — Use the examples to distinguish rebinding, shallow copying, and recursive copying.
- **Short tutorial:** [Java Tutorials: A Strategy for Defining Immutable Objects](https://docs.oracle.com/javase/tutorial/essential/concurrency/imstrat.html) — Study final fields, defensive copies, and constructor escape; older syntax, lasting principles.
- **YouTube video:** [Let’s Get Rusty: Understanding Ownership in Rust](https://www.youtube.com/watch?v=VFIOSWy93H0) — Watch scope and allocation, then references and borrowing; Rust syntax is introduced in the lesson.
- **Open book chapter:** [Rust Book: References and Borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html) — Borrowing, mutable aliases, and dangling references through executable examples.
- **YouTube tutorial:** [Coding with John: Java Strings Are Immutable](https://www.youtube.com/watch?v=Bj9Mx_Lx3q4) — Trace String reassignment versus object mutation and the consequences for shared references.
- **YouTube conference talk:** [Ned Batchelder: Facts and Myths about Python Names and Values](https://www.youtube.com/watch?v=_AEJHKGk9ns) — Use names-and-values diagrams to reason about assignment, mutation, and argument passing.

- **Reference:** [Rust Book: Variables and Mutability](https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html) — Compare immutable bindings with intentional mutation. <a class="resource-details" href="/start-here/resource-catalog/#mutability-rust" aria-label="Resource details for Rust Book: Variables and Mutability">Resource details</a>
- **Further reading:** [TypeScript Handbook: Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html) — Refresh object modeling without assuming runtime validation. <a class="resource-details" href="/start-here/resource-catalog/#ts-handbook" aria-label="Resource details for TypeScript Handbook: Object Types">Resource details</a>

## Practice

- Return a collection from an object, mutate it through the caller, then protect the intended invariant.
- Compare a read-only wrapper with a defensive copy when nested objects remain mutable.
- Refactor a shared configuration object into immutable snapshots and identify copying costs.

## Readiness check

Predict mutation through aliases and explain exactly what protection a type or API provides.

## Related topics

[Value and reference semantics](/technical-foundations/programming-language-fluency/value-and-reference-semantics/) · [Equality and hashing](/technical-foundations/programming-language-fluency/equality-and-hashing/) · [Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/)

[Back to Programming language fluency](/technical-foundations/programming-language-fluency/)

_Resources reviewed: December 12, 2026._

