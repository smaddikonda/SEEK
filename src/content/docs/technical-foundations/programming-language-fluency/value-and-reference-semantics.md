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

- **Primary:** [Python Tutorial: Classes](https://docs.python.org/3/tutorial/classes.html) — Trace shared objects and method behavior. <a class="resource-details" href="/start-here/resource-catalog/#python-aliasing" aria-label="Resource details for Python Tutorial: Classes">Resource details</a>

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
