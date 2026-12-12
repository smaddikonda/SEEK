---
title: "Virtual memory"
description: "A field guide to virtual memory."
sidebar:
  order: 3
---

## Definition

Virtual memory gives a process an address space whose addresses are translated to physical memory. This abstraction supports isolation and flexible placement of code and data. An address space can contain mappings for executable code, libraries, stacks, heap allocations, and files.

Paging divides memory into fixed-size units. Page tables describe mappings, and a translation lookaside buffer (TLB) caches recent translations. A page fault transfers control to the operating system to resolve an access; it does not necessarily mean a disk read or an application error.

Virtual address space, resident physical memory, and application heap usage measure different things. Reserving address space need not immediately consume the same amount of RAM. Memory pressure, locality, and limits can therefore produce behavior that a heap graph alone cannot explain.

## Why it matters

Interpreting memory metrics, allocation failures, and latency caused by paging.

## What to know

- [ ] Virtual versus physical addresses; isolation and permissions
- [ ] Pages, page tables, translation, and TLB behavior
- [ ] Demand paging; minor versus major faults; invalid accesses
- [ ] Anonymous and file-backed mappings; copy-on-write
- [ ] Resident memory versus virtual size; swapping and memory limits

## Depth and priority

**Depth:** Explain. **Priority:** Core for this track. **Prerequisites:** Processes and threads.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

Start with the shortest explanation that addresses your gap. The videos and readings offer complementary routes; advanced talks and full API references are optional after the introductory examples. Java, Node.js, Go, and Linux illustrate particular implementations.

- **Watch · YouTube:** [Computerphile: What’s Virtual Memory?](https://www.youtube.com/watch?v=5lFnKYCZT5o) — Build intuition for process address spaces and translation before reading page-table details.
- **Watch · YouTube:** [Computerphile: Memory Mapping](https://www.youtube.com/watch?v=di5WodGWTiY) — Follow multilevel page tables, sharing, TLBs, and page-size tradeoffs.
- **Read · book chapter:** [OSTEP: Translation Lookaside Buffers](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf) — Trace translation hits/misses and locality; focus on the worked array example.
- **Read · book chapter:** [OSTEP: Beyond Physical Memory — Mechanisms](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys.pdf) — Connect page faults, swap space, and the cost of bringing a page into memory.
- **Reference · Linux:** [Linux man-pages: mmap(2)](https://man7.org/linux/man-pages/man2/mmap.2.html) — Read anonymous versus file mappings and MAP_PRIVATE copy-on-write; leave the complete flag list as reference.
- **Read · diagnostic reference:** [Linux man-pages: proc_pid_status(5)](https://man7.org/linux/man-pages/man5/proc_pid_status.5.html) — Compare VmSize, VmRSS, and memory component fields; explain why virtual size is not resident memory.
- **Read · guide:** [Node.js: Understanding and Tuning Memory](https://nodejs.org/en/learn/diagnostics/memory/understanding-and-tuning-memory) — Compare heap usage with RSS and external allocations before changing memory flags.
- **Further reading:** [OSTEP: The Abstraction — Address Spaces](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf) — Virtual address spaces and isolation. <a class="resource-details" href="/start-here/resource-catalog/#address-spaces" aria-label="Resource details for OSTEP: The Abstraction — Address Spaces">Resource details</a>
- **Further reading:** [OSTEP: Paging — Introduction](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf) — Page tables and paging tradeoffs. <a class="resource-details" href="/start-here/resource-catalog/#paging" aria-label="Resource details for OSTEP: Paging — Introduction">Resource details</a>

## Practice

- On a local test process, compare reserved memory with resident memory before and after touching a large allocation. Explain why readings may differ across runtimes and operating systems.
- Compare heap usage, virtual size, and resident memory for a managed process and explain why they diverge.
- Investigate a page-fault increase without assuming every fault reads from disk; list evidence needed to distinguish causes.

## Readiness check

Explain how virtual size can grow without equal resident growth, why a page fault need not read disk, and why heap usage may understate total process memory.

## Related topics

[Stack and heap](/technical-foundations/cs-and-runtime-fundamentals/stack-and-heap/) · [CPU and memory bottlenecks](/technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks/) · [Garbage collection](/technical-foundations/cs-and-runtime-fundamentals/garbage-collection/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._

