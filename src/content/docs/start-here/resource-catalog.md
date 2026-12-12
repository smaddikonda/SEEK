---
title: Resource catalog
description: Curated learning resources, with prerequisites and suggested reading scope.
sidebar:
  order: 3
---

Track 05 resources are curated below. Other tracks remain in progress. All listed resources are free to read online. PDF chapters are linked from the authors' [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) site. Suggested times are editorial estimates, excluding substantial exercises. Use the documentation matching your installed runtime when following commands.

Each entry records its source, format, scope, prerequisites, use, related topics, and review date. Prefer one primary resource per topic, with complementary resources where they add a distinct perspective.

<a id="processes"></a>

## OSTEP: The Abstraction — The Process

[Open resource](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf)

| Field | Details |
|---|---|
| Type | Book chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 13 pages |
| Prerequisites | Basic program execution |
| Good for | Process state and OS abstractions. |
| Scope | Conceptual |
| Topics | [Processes and threads](/technical-foundations/cs-and-runtime-fundamentals/processes-and-threads/) |
| Last reviewed | December 12, 2026 |

<a id="threads"></a>

## OSTEP: Concurrency — An Introduction

[Open resource](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf)

| Field | Details |
|---|---|
| Type | Book chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 16 pages |
| Prerequisites | Processes and basic code reading |
| Good for | Thread state, shared memory, and races. |
| Scope | Conceptual |
| Topics | [Processes and threads](/technical-foundations/cs-and-runtime-fundamentals/processes-and-threads/) |
| Last reviewed | December 12, 2026 |

<a id="scheduling"></a>

## OSTEP: Scheduling — Introduction

[Open resource](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf)

| Field | Details |
|---|---|
| Type | Book chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 13 pages |
| Prerequisites | Processes and threads |
| Good for | Comparing scheduling policies and metrics. |
| Scope | Conceptual |
| Topics | [Scheduling](/technical-foundations/cs-and-runtime-fundamentals/scheduling/) |
| Last reviewed | December 12, 2026 |

<a id="address-spaces"></a>

## OSTEP: The Abstraction — Address Spaces

[Open resource](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf)

| Field | Details |
|---|---|
| Type | Book chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 9 pages |
| Prerequisites | Processes |
| Good for | Virtual address spaces and isolation. |
| Scope | Conceptual |
| Topics | [Virtual memory](/technical-foundations/cs-and-runtime-fundamentals/virtual-memory/) |
| Last reviewed | December 12, 2026 |

<a id="paging"></a>

## OSTEP: Paging — Introduction

[Open resource](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)

| Field | Details |
|---|---|
| Type | Book chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 15 pages |
| Prerequisites | Address translation basics |
| Good for | Page tables and paging tradeoffs. |
| Scope | Conceptual |
| Topics | [Virtual memory](/technical-foundations/cs-and-runtime-fundamentals/virtual-memory/) |
| Last reviewed | December 12, 2026 |

<a id="memory-api"></a>

## OSTEP: Interlude — Memory API

[Open resource](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf)

| Field | Details |
|---|---|
| Type | Book chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 12 pages |
| Prerequisites | Basic C syntax; pointers helpful |
| Good for | Allocation lifetime and common memory errors. |
| Scope | Conceptual, illustrated in C |
| Topics | [Stack and heap](/technical-foundations/cs-and-runtime-fundamentals/stack-and-heap/) |
| Last reviewed | December 12, 2026 |

<a id="locks"></a>

## OSTEP: Locks

[Open resource](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)

| Field | Details |
|---|---|
| Type | Book chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 22 pages |
| Prerequisites | Threads and shared state |
| Good for | Mutual exclusion and lock implementation tradeoffs. |
| Scope | Conceptual |
| Topics | [Synchronization](/technical-foundations/cs-and-runtime-fundamentals/synchronization/) |
| Last reviewed | December 12, 2026 |

<a id="conditions"></a>

## OSTEP: Condition Variables

[Open resource](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf)

| Field | Details |
|---|---|
| Type | Book chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 19 pages |
| Prerequisites | Locks; basic C syntax |
| Good for | Waiting predicates and producer–consumer coordination. |
| Scope | Conceptual |
| Topics | [Synchronization](/technical-foundations/cs-and-runtime-fundamentals/synchronization/) |
| Last reviewed | December 12, 2026 |

<a id="concurrency-bugs"></a>

## OSTEP: Common Concurrency Problems

[Open resource](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf)

| Field | Details |
|---|---|
| Type | Book chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 16 pages |
| Prerequisites | Locks and concurrent execution |
| Good for | Deadlock conditions and concurrency failure patterns. |
| Scope | Conceptual |
| Topics | [Deadlocks](/technical-foundations/cs-and-runtime-fundamentals/deadlocks/) |
| Last reviewed | December 12, 2026 |

<a id="atomics"></a>

## Java atomic package specification

[Open resource](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/concurrent/atomic/package-summary.html)

| Field | Details |
|---|---|
| Type | Official API documentation |
| Cost | Free online |
| Suggested scope / length | About 20–30 min |
| Prerequisites | Java syntax and concurrency basics |
| Good for | Atomic update APIs and their guarantees. |
| Scope | Java SE 25 example |
| Topics | [Atomics](/technical-foundations/cs-and-runtime-fundamentals/atomics/) |
| Last reviewed | December 12, 2026 |

<a id="memory-model"></a>

## Java Language Specification: Threads and Locks

[Open resource](https://docs.oracle.com/javase/specs/jls/se25/html/jls-17.html)

| Field | Details |
|---|---|
| Type | Language specification |
| Cost | Free online |
| Suggested scope / length | About 30–45 min for §17.4–17.5 overview |
| Prerequisites | Java concurrency; formal portions optional |
| Good for | Happens-before, visibility, and safe publication. |
| Scope | Java SE 25 semantics |
| Topics | [Memory visibility](/technical-foundations/cs-and-runtime-fundamentals/memory-visibility/) |
| Last reviewed | December 12, 2026 |

<a id="blocking-io"></a>

## Node.js: Overview of Blocking vs Non-Blocking

[Open resource](https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking)

| Field | Details |
|---|---|
| Type | Official guide |
| Cost | Free online |
| Suggested scope / length | About 10–15 min |
| Prerequisites | JavaScript callbacks |
| Good for | Relating asynchronous APIs to runtime execution. |
| Scope | Node.js example |
| Topics | [Synchronous and asynchronous I/O](/technical-foundations/cs-and-runtime-fundamentals/synchronous-and-asynchronous-io/) |
| Last reviewed | December 12, 2026 |

<a id="event-loop"></a>

## Node.js: The Node.js Event Loop

[Open resource](https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick)

| Field | Details |
|---|---|
| Type | Official guide |
| Cost | Free online |
| Suggested scope / length | About 20–30 min |
| Prerequisites | Callbacks, promises, and I/O |
| Good for | Event-loop phases, timers, and callback scheduling. |
| Scope | Node.js; check version-specific notes |
| Topics | [Event loops](/technical-foundations/cs-and-runtime-fundamentals/event-loops/) |
| Last reviewed | December 12, 2026 |

<a id="gc"></a>

## HotSpot Garbage Collection Tuning Guide

[Open resource](https://docs.oracle.com/en/java/javase/25/gctuning/index.html)

| Field | Details |
|---|---|
| Type | Official guide |
| Cost | Free online |
| Suggested scope / length | About 30–45 min for introductory sections |
| Prerequisites | Heap allocation and reachability |
| Good for | Collector goals and the evidence needed before tuning. |
| Scope | HotSpot JDK 25 example |
| Topics | [Garbage collection](/technical-foundations/cs-and-runtime-fundamentals/garbage-collection/) |
| Last reviewed | December 12, 2026 |

<a id="jdk-tools"></a>

## Dev.java: The Core JDK Tools

[Open resource](https://dev.java/learn/jvm/core-tools/)

| Field | Details |
|---|---|
| Type | Official learning guide |
| Cost | Free online |
| Suggested scope / length | About 20–30 min for overview |
| Prerequisites | Java basics |
| Good for | Compilation and execution tools, including javac and javap. |
| Scope | JVM example |
| Topics | [Compilation and runtime behavior](/technical-foundations/cs-and-runtime-fundamentals/compilation-and-runtime-behavior/) |
| Last reviewed | December 12, 2026 |

<a id="turbofan"></a>

## V8: TurboFan

[Open resource](https://v8.dev/docs/turbofan)

| Field | Details |
|---|---|
| Type | Official technical resource hub |
| Cost | Free online |
| Suggested scope / length | About 30–45 min for linked overview; internals optional |
| Prerequisites | Compiler and runtime basics |
| Good for | A concrete optimizing compiler and further design material. |
| Scope | V8-specific; not a complete current pipeline description |
| Topics | [Compilation and runtime behavior](/technical-foundations/cs-and-runtime-fundamentals/compilation-and-runtime-behavior/) |
| Last reviewed | December 12, 2026 |

<a id="pressure"></a>

## Linux: Pressure Stall Information

[Open resource](https://www.kernel.org/doc/html/latest/accounting/psi.html)

| Field | Details |
|---|---|
| Type | Official kernel documentation |
| Cost | Free online |
| Suggested scope / length | About 15–20 min |
| Prerequisites | Linux processes and resource metrics |
| Good for | Distinguishing CPU, memory, and I/O resource stalls. |
| Scope | Linux-specific; availability depends on environment |
| Topics | [CPU and memory bottlenecks](/technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks/) |
| Last reviewed | December 12, 2026 |

<a id="node-profile"></a>

## Node.js: Profiling Applications

[Open resource](https://nodejs.org/learn/getting-started/profiling)

| Field | Details |
|---|---|
| Type | Official hands-on guide |
| Cost | Free online |
| Suggested scope / length | About 30–45 min with exercise |
| Prerequisites | A runnable Node.js application |
| Good for | Collecting and interpreting a CPU profile. |
| Scope | Node.js example |
| Topics | [Profiling](/technical-foundations/cs-and-runtime-fundamentals/profiling/) |
| Last reviewed | December 12, 2026 |

<a id="jvm-monitoring"></a>

## Dev.java: JFR, Monitoring and Troubleshooting

[Open resource](https://dev.java/learn/jvm/monitoring-troubleshooting/)

| Field | Details |
|---|---|
| Type | Official learning guide |
| Cost | Free online |
| Suggested scope / length | About 20–30 min for overview; linked tutorials vary |
| Prerequisites | A runnable Java application |
| Good for | Finding JVM monitoring and recording tools. |
| Scope | JVM example |
| Topics | [Profiling](/technical-foundations/cs-and-runtime-fundamentals/profiling/) |
| Last reviewed | December 12, 2026 |

<a id="node-debug"></a>

## Node.js: Debugging

[Open resource](https://nodejs.org/learn/getting-started/debugging)

| Field | Details |
|---|---|
| Type | Official guide |
| Cost | Free online |
| Suggested scope / length | About 20–30 min with a local example |
| Prerequisites | JavaScript and a runnable Node.js program |
| Good for | Inspector-based debugging and access considerations. |
| Scope | Node.js example |
| Topics | [Debugging](/technical-foundations/cs-and-runtime-fundamentals/debugging/) |
| Last reviewed | December 12, 2026 |

<a id="gdb-session"></a>

## GDB: A Sample Session

[Open resource](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Sample-Session.html)

| Field | Details |
|---|---|
| Type | Official debugger tutorial |
| Cost | Free online |
| Suggested scope / length | About 20–30 min |
| Prerequisites | C basics; local GDB for hands-on work |
| Good for | Following a failure using breakpoints and inspection. |
| Scope | Native-code example |
| Topics | [Debugging](/technical-foundations/cs-and-runtime-fundamentals/debugging/) |
| Last reviewed | December 12, 2026 |
