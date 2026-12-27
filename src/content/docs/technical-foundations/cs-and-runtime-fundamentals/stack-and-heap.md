---
title: "Stack and heap"
description: "Reasoning about recursion, object lifetime, resource ownership, and memory failures."
sidebar:
  order: 4
---

## What it is

A call stack records active function invocations, including return information and storage associated with those calls. A heap is a region used for dynamically managed allocations whose lifetimes are not limited to a single call. The exact layout and allocation rules depend on the language and runtime.

A reference stored in a local variable does not imply that the referenced object lives on the stack. Optimizers can also eliminate allocations or change their placement while preserving observable behavior. Treat source-level lifetime and physical storage as related but distinct ideas.

Stack overflow, allocation failure, retained objects, and native-memory growth are different problems. Automatic heap reclamation does not remove the need to manage file handles, sockets, and other resources with explicit ownership and lifetimes.

## Why it matters

Reasoning about recursion, object lifetime, resource ownership, and memory failures.

## What to know

- [ ] Call frames, recursion depth, and per-thread stacks
- [ ] Allocation lifetime; references versus referenced objects
- [ ] Heap allocation and reclamation; fragmentation
- [ ] Escaping values and allocation optimization
- [ ] Stack overflow, heap exhaustion, and native allocations

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Virtual memory basics.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Read · illustrated book chapter:** [The Rust Book: What Is Ownership?](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) — Read the stack/heap diagrams and move examples; Rust ownership rules are one implementation, not a universal runtime law.
- **Watch · YouTube:** [Computerphile: What’s Virtual Memory?](https://www.youtube.com/watch?v=5lFnKYCZT5o) — Build intuition for process address spaces and translation before reading page-table details.
- **Watch · YouTube:** [Computerphile: Garbage Collection — Mark & Sweep](https://www.youtube.com/watch?v=c32zXYAK7CI) — Trace reachability and reclamation; distinguish unreachable objects from objects merely out of local scope.
- **Read · guide:** [Go FAQ: How do I know whether a variable is allocated on the heap or the stack?](https://go.dev/doc/faq#stack_or_heap) — Use escape analysis to challenge the idea that allocation location follows source syntax alone.
- **Read · book chapter:** [The Rust Book: References and Borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html) — Trace borrowed references and lifetimes as a contrast with GC-managed object lifetime.
- **Read · guide:** [Node.js: Understanding and Tuning Memory](https://nodejs.org/en/learn/diagnostics/memory/understanding-and-tuning-memory) — Compare heap usage with RSS and external allocations before changing memory flags.
- **Read · diagnostic reference:** [Linux man-pages: proc_pid_status(5)](https://man7.org/linux/man-pages/man5/proc_pid_status.5.html) — Compare VmSize, VmRSS, and memory component fields; explain why virtual size is not resident memory.
- **Further reading:** [OSTEP: Interlude — Memory API](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf) — Allocation lifetime and common memory errors. <a class="resource-details" href="/start-here/resource-catalog/#memory-api" aria-label="Resource details for OSTEP: Interlude — Memory API">Resource details</a>

## Practice

- Trace a recursive function that creates objects retained by a caller. Mark call lifetimes, reference locations, object lifetimes, and when each resource can be released.
- Create a recursive function with bounded inputs, then define a safe strategy when depth grows unexpectedly.
- Trace a returned object referenced by several callers and explain when its storage can be reclaimed.

## Readiness check

Explain why returning from a function may leave its objects alive, distinguish stack overflow from heap exhaustion, and identify who owns a non-memory resource.

## Related topics

- [Memory allocation, fragmentation, and object lifetime](/technical-foundations/cs-and-runtime-fundamentals/memory-allocation/)
- [Virtual memory](/technical-foundations/cs-and-runtime-fundamentals/virtual-memory/)
- [Garbage collection](/technical-foundations/cs-and-runtime-fundamentals/garbage-collection/)
- [Compilation and runtime behavior](/technical-foundations/cs-and-runtime-fundamentals/compilation-and-runtime-behavior/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)
