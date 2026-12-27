---
title: "Memory allocation, fragmentation, and object lifetime"
description: "Connect allocation patterns, ownership, allocator overhead, and process memory metrics."
sidebar:
  order: 20
---

## What it is

Allocation reserves memory for data with a particular lifetime. A user-space allocator typically manages reusable memory regions and obtains additional virtual memory from the OS when needed. Managed runtimes layer object allocation and reclamation on top of such mechanisms; the exact behavior varies by runtime.

Free capacity can be fragmented, and memory returned to an allocator may not immediately return to the OS. Distinguish live objects, reserved memory, resident pages, and memory mapped for other purposes before diagnosing a leak.

## Why it matters

Connect allocation patterns, ownership, allocator overhead, and process memory metrics.

## What to know

- [ ] Stack allocation, heap allocation and object lifetime
- [ ] Virtual allocation, committed/resident memory, and allocator reuse
- [ ] Internal and external fragmentation; alignment, pooling and locality
- [ ] Leaks, use-after-free, double free and language-level ownership
- [ ] Allocation rates, garbage collection, RSS and allocator statistics

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Virtual memory; stack and heap.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · book chapter:** [OSTEP: Interlude: Memory API](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf) — Read allocation, free, and common error patterns.
- **Watch · YouTube:** [Allocating and freeing dynamic memory in C](https://www.youtube.com/watch?v=dNwXcyLfHkI) — Follow the lifetime of allocated memory and cleanup.
- **Watch · YouTube:** [Dynamic Memory Allocation in C — malloc, free, and buffer overflows](https://www.youtube.com/watch?v=wadj1UH2gVQ) — Focus on allocation, ownership, and invalid access, not language-specific syntax.
- **Read · book chapter:** [OSTEP: Free-Space Management](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-freespace.pdf) — Compare fragmentation, splitting, coalescing, and allocation strategies.
- **Read · book chapter:** [OSTEP: Address Spaces](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf) — Distinguish virtual addresses, process isolation, and physical memory.
- **Read · focused reference:** [Linux manual: mmap(2)](https://man7.org/linux/man-pages/man2/mmap.2.html) — Read mappings, protection, and anonymous versus file-backed memory.
- **Read · focused reference:** [Linux manual: free(3)](https://man7.org/linux/man-pages/man3/free.3.html) — Read allocation API behavior and valid release conditions.
- **Read · focused reference:** [Linux manual: malloc_stats(3)](https://man7.org/linux/man-pages/man3/malloc_stats.3.html) — Inspect allocator statistics as one Linux-specific diagnostic.
- **Read · guide:** [Node.js: Understanding and Tuning Memory](https://nodejs.org/en/learn/diagnostics/memory/understanding-and-tuning-memory) — Compare managed heap and process memory to allocator behavior.
- **Read · guide:** [The Rust Book: What is ownership?](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html) — Contrast language-level lifetime guarantees with explicit allocator operations.

## Practice

- Draw an allocator with mixed-size allocations and frees; identify internal and external fragmentation.
- Measure process memory before and after allocating and releasing objects in a familiar runtime; compare live heap with RSS.

## Readiness check

Explain why releasing an object may not immediately reduce RSS and choose evidence to distinguish a leak from allocator retention.

## Related topics

- [Stack and heap](/technical-foundations/cs-and-runtime-fundamentals/stack-and-heap/)
- [Virtual memory](/technical-foundations/cs-and-runtime-fundamentals/virtual-memory/)
- [Garbage collection](/technical-foundations/cs-and-runtime-fundamentals/garbage-collection/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)
