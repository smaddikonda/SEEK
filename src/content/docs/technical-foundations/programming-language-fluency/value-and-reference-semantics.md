---
title: "Value and reference semantics"
description: "Concepts, resources, and practice for value and reference semantics."
sidebar:
  order: 5
---

## Definition

Value and reference semantics describe how assignment, parameter passing, copying, and mutation affect program state. Two names may refer to the same mutable object, or may hold independent values, depending on the language and operation.

Distinguish changing an object from rebinding a local name. A reference can itself be passed by value; that does not copy the referenced object. Shallow copies preserve references to nested data. Understanding these distinctions prevents accidental mutation and misleading explanations of API behavior.

## Why it matters

Predicting data flow across function calls and choosing safe copy boundaries.

## What to know

- [ ] Identity, aliasing, assignment, and rebinding
- [ ] Argument-passing rules in your language
- [ ] Shallow copy versus deep copy
- [ ] Value objects and shared nested references
- [ ] Ownership and lifetime implications

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Objects and functions.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **University reading:** [MIT Software Construction: Mutability and Immutability](https://web.mit.edu/6.031/www/sp21/classes/08-immutability/) — Trace aliasing, mutation, and defensive-copy boundaries with snapshot diagrams.
- **Focused documentation:** [Python: copy — Shallow and Deep Copy Operations](https://docs.python.org/3/library/copy.html) — Use the examples to distinguish rebinding, shallow copying, and recursive copying.
- **Worked reference:** [MDN: structuredClone](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone) — Clone nested graphs and compare independent copies with transferred ownership.
- **Open book chapter:** [Rust Book: References and Borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html) — Borrowing, mutable aliases, and dangling references through executable examples.
- **Short original article:** [Martin Fowler: Value Object](https://martinfowler.com/bliki/ValueObject.html) — Connect value equality, identity, and immutability in domain objects.
- **YouTube video:** [Let’s Get Rusty: Understanding Ownership in Rust](https://www.youtube.com/watch?v=VFIOSWy93H0) — Watch scope and allocation, then references and borrowing; Rust syntax is introduced in the lesson.
- **Guide:** [MDN: Equality Comparisons and Sameness](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness) — Compare strict equality, Object.is, SameValueZero, and collection behavior.
- **YouTube conference talk:** [Ned Batchelder: Facts and Myths about Python Names and Values](https://www.youtube.com/watch?v=_AEJHKGk9ns) — Use names-and-values diagrams to reason about assignment, mutation, and argument passing.

- **Reference:** [Python Tutorial: Classes](https://docs.python.org/3/tutorial/classes.html) — Trace shared objects and method behavior. <a class="resource-details" href="/start-here/resource-catalog/#python-aliasing" aria-label="Resource details for Python Tutorial: Classes">Resource details</a>

## Practice

- Pass a mutable list into a function; compare changing an element with rebinding the parameter.
- Copy an object containing a nested collection and predict which later changes affect both copies.
- Document whether an API borrows, copies, or retains its input and test that promise.

## Readiness check

Trace state changes through calls and diagrams without equating reference sharing with pass-by-reference.

## Related topics

[Mutability](/technical-foundations/programming-language-fluency/mutability/) · [Memory management](/technical-foundations/programming-language-fluency/memory-management/) · [Resource ownership](/technical-foundations/software-construction-and-lld/resource-ownership/)

[Back to Programming language fluency](/technical-foundations/programming-language-fluency/)

_Resources reviewed: December 12, 2026._

