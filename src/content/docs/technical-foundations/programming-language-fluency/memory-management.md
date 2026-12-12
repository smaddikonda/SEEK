---
title: "Memory management"
description: "Concepts, resources, and practice for memory management."
sidebar:
  order: 10
---

## Definition

Memory management governs allocation, ownership, lifetime, and reclamation. Languages may use garbage collection, reference counting, explicit deallocation, ownership rules, or a combination. References that outlive their intended use can create retention even without manual memory errors.

Language fluency requires knowing which operations allocate or copy and which references keep data alive. Memory reclamation is distinct from closing sockets or releasing locks. Understand the model of your runtime before applying advice from another ecosystem.

## Why it matters

Reasoning about allocation cost, retained data, and safe lifetime boundaries.

## What to know

- [ ] Allocation and lifetime in the selected runtime
- [ ] Garbage collection, reference counting, ownership, and manual release
- [ ] Aliasing, copying, retention, and cycles
- [ ] Use-after-free or dangling-reference risks where applicable
- [ ] Memory lifetime versus external-resource lifetime

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** References and basic runtime concepts.

Apply the concept in a language you use. Language-specific references illustrate a model; verify the guarantees of your actual runtime and version.

## Learn

Choose a starting explanation, then use the other formats to fill specific gaps in **What to know**. These are alternatives and targeted follow-ups, not a required reading list. Language-specific examples illustrate the concept; use APIs matching your runtime.

- **Open book chapter:** [Rust Book: References and Borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html) — Borrowing, mutable aliases, and dangling references through executable examples.
- **Open book chapter:** [Rust Book: Drop](https://doc.rust-lang.org/book/ch15-03-drop.html) — Observe deterministic destruction and explicit early release.
- **Open book chapter:** [Rust Book: Reference Cycles Can Leak Memory](https://doc.rust-lang.org/book/ch15-06-reference-cycles.html) — Build a reference cycle and replace ownership with weak references.
- **Guide:** [MDN: Memory Management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management) — Trace allocation, reachability, garbage collection, weak references, and retained data.
- **Focused documentation:** [Python: copy — Shallow and Deep Copy Operations](https://docs.python.org/3/library/copy.html) — Use the examples to distinguish rebinding, shallow copying, and recursive copying.
- **YouTube video:** [Let’s Get Rusty: Understanding Ownership in Rust](https://www.youtube.com/watch?v=VFIOSWy93H0) — Watch scope and allocation, then references and borrowing; Rust syntax is introduced in the lesson.
- **Worked documentation:** [Python: contextlib](https://docs.python.org/3/library/contextlib.html) — Study contextmanager and ExitStack for deterministic cleanup and partial acquisition.
- **YouTube conference talk:** [Ned Batchelder: Facts and Myths about Python Names and Values](https://www.youtube.com/watch?v=_AEJHKGk9ns) — Use names-and-values diagrams to reason about assignment, mutation, and argument passing.

- **Reference:** [Rust Book: What Is Ownership?](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) — Reason about allocation lifetime and ownership. <a class="resource-details" href="/start-here/resource-catalog/#ownership-rust" aria-label="Resource details for Rust Book: What Is Ownership?">Resource details</a>

## Practice

- Trace the lifetime of objects retained by a cache after a request ends.
- Compare a copy-heavy and a shared-reference implementation; measure rather than assume the tradeoff.
- Describe who releases a buffer or native allocation when an operation fails midway.

## Readiness check

Explain the runtime’s reclamation rules and distinguish a retained object from an unclosed resource.

## Related topics

[Stack and heap](/technical-foundations/cs-and-runtime-fundamentals/stack-and-heap/) · [Garbage collection](/technical-foundations/cs-and-runtime-fundamentals/garbage-collection/) · [Resource ownership](/technical-foundations/software-construction-and-lld/resource-ownership/)

[Back to Programming language fluency](/technical-foundations/programming-language-fluency/)

_Resources reviewed: December 12, 2026._

