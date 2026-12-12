---
title: "05. Computer science and runtime fundamentals"
description: "What happens beneath frameworks and cloud services."
sidebar:
  order: 0
---

Understand how programs execute, share resources, use memory, and fail. This track is a map for learning and self-assessment, with short definitions and external resources rather than full tutorials.

## How to use this track

Start with execution and memory, then coordination and I/O, then runtime behavior and diagnosis. Follow prerequisites when a concept is unfamiliar. All 15 topics have definitions, checklists, depth and priority guidance, learning links, practice prompts, and readiness checks.

Definitions are capped at 500 words. Checklists and practical guidance sit outside that limit. **Core** means foundational to this track, not mastery of every operating system or language implementation.

## Topics

| Topic | What to focus on | Depth |
|---|---|---|
| [Processes and threads](/technical-foundations/cs-and-runtime-fundamentals/processes-and-threads/) | Choosing worker models, containing failures, and understanding why shared state needs coordination. | Apply |
| [Scheduling](/technical-foundations/cs-and-runtime-fundamentals/scheduling/) | Explaining queueing latency, choosing pool sizes, and diagnosing CPU contention. | Apply |
| [Virtual memory](/technical-foundations/cs-and-runtime-fundamentals/virtual-memory/) | Interpreting memory metrics, allocation failures, and latency caused by paging. | Explain |
| [Stack and heap](/technical-foundations/cs-and-runtime-fundamentals/stack-and-heap/) | Reasoning about recursion, object lifetime, resource ownership, and memory failures. | Apply |
| [Synchronization](/technical-foundations/cs-and-runtime-fundamentals/synchronization/) | Preventing data races and preserving multi-step invariants without unnecessary contention. | Implement |
| [Deadlocks](/technical-foundations/cs-and-runtime-fundamentals/deadlocks/) | Diagnosing hangs and preventing circular dependencies in concurrent code. | Apply |
| [Atomics](/technical-foundations/cs-and-runtime-fundamentals/atomics/) | Choosing simple thread-safe updates without mistaking them for complete synchronization. | Implement |
| [Memory visibility](/technical-foundations/cs-and-runtime-fundamentals/memory-visibility/) | Publishing initialized state safely and explaining concurrency bugs that ordinary tests may miss. | Apply |
| [Synchronous and asynchronous I/O](/technical-foundations/cs-and-runtime-fundamentals/synchronous-and-asynchronous-io/) | Choosing an I/O model and preventing unbounded concurrency from exhausting resources. | Apply |
| [Event loops](/technical-foundations/cs-and-runtime-fundamentals/event-loops/) | Understanding responsiveness, callback ordering, and latency in event-driven services and interfaces. | Apply |
| [Garbage collection](/technical-foundations/cs-and-runtime-fundamentals/garbage-collection/) | Explaining pause-related latency, retained-memory growth, and runtime capacity. | Apply |
| [Compilation and runtime behavior](/technical-foundations/cs-and-runtime-fundamentals/compilation-and-runtime-behavior/) | Interpreting cold starts, warm-up, benchmark results, and runtime-dependent performance. | Explain |
| [CPU and memory bottlenecks](/technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks/) | Choosing optimizations and capacity changes based on evidence rather than utilization alone. | Apply |
| [Profiling](/technical-foundations/cs-and-runtime-fundamentals/profiling/) | Locating expensive behavior and validating whether an optimization improves the workload. | Implement |
| [Debugging](/technical-foundations/cs-and-runtime-fundamentals/debugging/) | Resolving unfamiliar failures systematically and communicating the limits of a diagnosis. | Implement |

## Suggested routes

- **Execution and memory:** Processes and threads → Scheduling → Virtual memory → Stack and heap.
- **Coordination:** Synchronization → Deadlocks → Memory visibility → Atomics.
- **I/O and responsiveness:** Synchronous and asynchronous I/O → Event loops.
- **Runtime and diagnosis:** Compilation and runtime behavior → Garbage collection → CPU and memory bottlenecks → Profiling → Debugging.

Java, Node.js, Linux, and C resources illustrate specific implementations. Pick a runtime you use for exercises; its behavior is not automatically universal. Resource format, cost, prerequisites, and suggested reading time are recorded in the [catalog](/start-here/resource-catalog/).

## Track self-assessment

- **Conceptual understanding:** Explain a request's journey through execution, scheduling, memory, and I/O. Distinguish atomicity, visibility, and progress.
- **Hands-on ability:** Reproduce a concurrency bug locally, inspect execution or memory evidence, and validate a fix or optimization under a controlled workload.
- **Experience evidence:** Describe an actual diagnosis or runtime decision, including alternatives, measurements, outcome, and limits. Label practice work honestly when production experience is missing.

For senior engineers, aim to apply these foundations independently. Broader technical ownership adds the ability to guide investigations and defend resource and runtime decisions across systems; terminology alone does not establish that scope.
