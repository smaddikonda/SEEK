---
title: "Stack and heap"
description: "A field guide to stack and heap."
sidebar:
  order: 4
---

## Definition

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

- **Primary:** [OSTEP: Interlude — Memory API](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf) — Allocation lifetime and common memory errors. <a class="resource-details" href="/start-here/resource-catalog/#memory-api" aria-label="Resource details for OSTEP: Interlude — Memory API">Resource details</a>

## Practice

- Trace a recursive function that creates objects retained by a caller. Mark call lifetimes, reference locations, object lifetimes, and when each resource can be released.
- Create a recursive function with bounded inputs, then define a safe strategy when depth grows unexpectedly.
- Trace a returned object referenced by several callers and explain when its storage can be reclaimed.

## Readiness check

Explain why returning from a function may leave its objects alive, distinguish stack overflow from heap exhaustion, and identify who owns a non-memory resource.

## Related topics

[Virtual memory](/technical-foundations/cs-and-runtime-fundamentals/virtual-memory/) · [Garbage collection](/technical-foundations/cs-and-runtime-fundamentals/garbage-collection/) · [Compilation and runtime behavior](/technical-foundations/cs-and-runtime-fundamentals/compilation-and-runtime-behavior/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._
