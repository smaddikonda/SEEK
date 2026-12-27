---
title: "Computer science and runtime fundamentals"
description: "What happens beneath frameworks and cloud services."
sidebar:
  order: 0
---

Understand how programs execute, share resources, use memory, and fail. This track is a map for learning and self-assessment, with short definitions and external resources rather than full tutorials.

## How to use this track

Start with execution and memory, then coordination and I/O, then runtime behavior and diagnosis. Follow prerequisites when a concept is unfamiliar. All 20 topics have definitions, checklists, depth and priority guidance, learning links, practice prompts, and readiness checks.

**Core** means foundational to this track, not mastery of every operating system or language implementation.

## Topics

| Topic | What to focus on | Depth |
|---|---|---|
| [CPU architecture and instruction execution](/technical-foundations/cs-and-runtime-fundamentals/cpu-architecture/) | Connect machine instructions, registers, cores, and hardware execution to software behavior. | Explain |
| [Processes and threads](/technical-foundations/cs-and-runtime-fundamentals/processes-and-threads/) | Choosing worker models, containing failures, and understanding why shared state needs coordination. | Apply |
| [Kernel, user space, and system calls](/technical-foundations/cs-and-runtime-fundamentals/kernel-and-system-calls/) | Understand privileged OS services and the boundary crossed when applications request them. | Apply |
| [Scheduling](/technical-foundations/cs-and-runtime-fundamentals/scheduling/) | Explaining queueing latency, choosing pool sizes, and diagnosing CPU contention. | Apply |
| [Virtual memory](/technical-foundations/cs-and-runtime-fundamentals/virtual-memory/) | Interpreting memory metrics, allocation failures, and latency caused by paging. | Explain |
| [Stack and heap](/technical-foundations/cs-and-runtime-fundamentals/stack-and-heap/) | Reasoning about recursion, object lifetime, resource ownership, and memory failures. | Apply |
| [Memory allocation, fragmentation, and object lifetime](/technical-foundations/cs-and-runtime-fundamentals/memory-allocation/) | Connect allocation patterns, ownership, allocator overhead, and process memory metrics. | Apply |
| [Synchronization](/technical-foundations/cs-and-runtime-fundamentals/synchronization/) | Preventing data races and preserving multi-step invariants without unnecessary contention. | Implement |
| [Deadlocks](/technical-foundations/cs-and-runtime-fundamentals/deadlocks/) | Diagnosing hangs and preventing circular dependencies in concurrent code. | Apply |
| [Atomics](/technical-foundations/cs-and-runtime-fundamentals/atomics/) | Choosing simple thread-safe updates without mistaking them for complete synchronization. | Implement |
| [Memory visibility](/technical-foundations/cs-and-runtime-fundamentals/memory-visibility/) | Publishing initialized state safely and explaining concurrency bugs that ordinary tests may miss. | Apply |
| [File descriptors, filesystems, and durable I/O](/technical-foundations/cs-and-runtime-fundamentals/file-descriptors-and-filesystems/) | Reason about open handles, filesystem metadata, and when writes become durable. | Apply |
| [Synchronous and asynchronous I/O](/technical-foundations/cs-and-runtime-fundamentals/synchronous-and-asynchronous-io/) | Choosing an I/O model and preventing unbounded concurrency from exhausting resources. | Apply |
| [Event loops](/technical-foundations/cs-and-runtime-fundamentals/event-loops/) | Understanding responsiveness, callback ordering, and latency in event-driven services and interfaces. | Apply |
| [Garbage collection](/technical-foundations/cs-and-runtime-fundamentals/garbage-collection/) | Explaining pause-related latency, retained-memory growth, and runtime capacity. | Apply |
| [Compilation and runtime behavior](/technical-foundations/cs-and-runtime-fundamentals/compilation-and-runtime-behavior/) | Interpreting cold starts, warm-up, benchmark results, and runtime-dependent performance. | Explain |
| [CPU caches, memory hierarchy, and locality](/technical-foundations/cs-and-runtime-fundamentals/cpu-caches-and-locality/) | Explain latency differences caused by access patterns and cache-line behavior. | Apply |
| [CPU and memory bottlenecks](/technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks/) | Choosing optimizations and capacity changes based on evidence rather than utilization alone. | Apply |
| [Profiling](/technical-foundations/cs-and-runtime-fundamentals/profiling/) | Locating expensive behavior and validating whether an optimization improves the workload. | Implement |
| [Debugging](/technical-foundations/cs-and-runtime-fundamentals/debugging/) | Resolving unfamiliar failures systematically and communicating the limits of a diagnosis. | Implement |

## Suggested routes

- **Execution and memory:** CPU architecture → Processes and threads → Kernel, user space, and system calls → Scheduling → Virtual memory → Stack and heap → Memory allocation.
- **Hardware and storage behavior:** CPU caches, memory hierarchy, and locality → File descriptors, filesystems, and durable I/O.
- **Coordination:** Synchronization → Deadlocks → Memory visibility → Atomics.
- **I/O and responsiveness:** Synchronous and asynchronous I/O → Event loops.
- **Runtime and diagnosis:** Compilation and runtime behavior → Garbage collection → CPU and memory bottlenecks → Profiling → Debugging.

Java, Node.js, Linux, and C resources illustrate specific implementations. Pick a runtime you use for exercises; its behavior is not automatically universal. Resource format, cost, prerequisites, and suggested reading time are recorded in the [catalog](/start-here/resource-catalog/).

## Track self-assessment

- **Conceptual understanding:** Explain a request's journey through execution, scheduling, memory, and I/O. Distinguish atomicity, visibility, and progress.
- **Hands-on ability:** Reproduce a concurrency bug locally, inspect execution or memory evidence, and validate a fix or optimization under a controlled workload.
- **Experience evidence:** Describe an actual diagnosis or runtime decision, including alternatives, measurements, outcome, and limits. Label practice work honestly when production experience is missing.

For senior engineers, aim to apply these foundations independently. Broader technical ownership adds the ability to guide investigations and defend resource and runtime decisions across systems; terminology alone does not establish that scope.

## Books for deeper study

Choose an operating-systems foundation first, then a runtime or diagnosis book that matches your work. Read selected chapters; no single language or implementation represents all runtimes.

| Book | Best use | Access |
|---|---|---|
| [Operating Systems: Three Easy Pieces — Remzi and Andrea Arpaci-Dusseau](https://pages.cs.wisc.edu/~remzi/OSTEP/) | The main foundation for processes, scheduling, virtual memory, concurrency, and I/O. Pair short chapters with their simulators and exercises. | Free author-provided chapters; print edition is paid. |
| [Computer Systems: A Programmer’s Perspective — Bryant and O’Hallaron](https://csapp.cs.cmu.edu/) | Connect machine code, memory hierarchy, linking, exceptional control flow, and concurrency to application behavior. | Paid book; companion labs and materials are free. |
| [Java Concurrency in Practice — Goetz and colleagues](https://jcip.net/) | Shared-state safety, publication, task execution, cancellation, and liveness. Core reasoning remains useful; check current Java documentation for newer APIs. | Paid book; author companion resources are free. |
| [Systems Performance — Brendan Gregg](https://www.brendangregg.com/systems-performance-2nd-edition-book.html) | Learn an evidence-based approach to CPU, memory, scheduling, I/O, and performance-tool output; use as the track’s diagnosis companion. | Paid book; extensive author tutorials are free. |
| [The Garbage Collection Handbook — Jones, Hosking, and Moss](https://gchandbook.org/) | Optional advanced depth on tracing, generational collectors, compaction, and concurrent reclamation after the introductory GC topic. | Paid book; companion material is free. |

## Overarching courses and practical resources

- [MIT 6.S081: Operating System Engineering](https://pdos.csail.mit.edu/6.S081/2021/) — Free lectures, xv6 text, and labs. Start with processes, page tables, locking, and scheduling; the full lab sequence assumes C and systems tooling.
- [OSTEP homework and projects](https://pages.cs.wisc.edu/~remzi/OSTEP/) — Use the author-linked simulators to test scheduling and memory predictions before attempting a full kernel project.
- [MIT Missing Semester](https://missing.csail.mit.edu/2020/) — Free practical tooling course; the debugging/profiling lecture is the most direct complement to this track.
- [Brendan Gregg: Linux Performance](https://www.brendangregg.com/linuxperf.html) — A free toolbox and methodology map; begin with the USE method and one workload rather than reading every tool reference.
- [Dev.java: JVM tools](https://dev.java/learn/jvm/) — Free runtime-specific guides for inspection, monitoring, troubleshooting, and JDK tools.
- [Node.js: Understanding and Tuning Memory](https://nodejs.org/en/learn/diagnostics/memory/understanding-and-tuning-memory) — Free practical memory-diagnosis guide; pair it with the topic-level CPU profiling and debugger resources for a second runtime perspective.

