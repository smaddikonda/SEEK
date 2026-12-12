---
title: Resource catalog
description: Curated learning resources, with prerequisites and suggested reading scope.
sidebar:
  order: 3
---

Tracks 03, 04, and 05 have curated resources below. Other tracks remain in progress. All listed resources are free to read online. PDF chapters are linked from the authors' [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) site. Suggested times are editorial estimates, excluding substantial exercises. Use the documentation matching your installed runtime when following commands.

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

<a id="language-map"></a>

## Dev.java: General Tutorials

[Open resource](https://dev.java/learn/)

| Field | Details |
|---|---|
| Type | Official guide |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Find language and standard-library material by your actual gaps. |
| Scope | Java learning map; concepts transfer, syntax does not |
| Topics | [Choosing a language](/technical-foundations/programming-language-fluency/choosing-a-language/), [Optional language-specific refreshers](/technical-foundations/programming-language-fluency/optional-language-specific-refreshers/) |
| Last reviewed | December 12, 2026 |

<a id="collections-java"></a>

## Dev.java: Introducing the Collections Framework

[Open resource](https://dev.java/learn/api/collections-and-streams/collections-framework/intro/)

| Field | Details |
|---|---|
| Type | Official guide |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Choose collection interfaces and implementations by access pattern. |
| Scope | Java collections example |
| Topics | [Standard collections](/technical-foundations/programming-language-fluency/standard-collections/) |
| Last reviewed | December 12, 2026 |

<a id="object-contract"></a>

## Java Object API: equals and hashCode

[Open resource](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Object.html)

| Field | Details |
|---|---|
| Type | Official API specification |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Read the equality and hashing guarantees precisely. |
| Scope | Java SE 25 contracts |
| Topics | [Equality and hashing](/technical-foundations/programming-language-fluency/equality-and-hashing/) |
| Last reviewed | December 12, 2026 |

<a id="mutability-rust"></a>

## Rust Book: Variables and Mutability

[Open resource](https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html)

| Field | Details |
|---|---|
| Type | Official book chapter |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Compare immutable bindings with intentional mutation. |
| Scope | Rust-specific binding rules |
| Topics | [Mutability](/technical-foundations/programming-language-fluency/mutability/) |
| Last reviewed | December 12, 2026 |

<a id="python-aliasing"></a>

## Python Tutorial: Classes

[Open resource](https://docs.python.org/3/tutorial/classes.html)

| Field | Details |
|---|---|
| Type | Official tutorial |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Trace shared objects and method behavior. |
| Scope | Python; focus on objects, aliasing, and inheritance |
| Topics | [Value and reference semantics](/technical-foundations/programming-language-fluency/value-and-reference-semantics/), [Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/) |
| Last reviewed | December 12, 2026 |

<a id="generic-ts"></a>

## TypeScript Handbook: Generics

[Open resource](https://www.typescriptlang.org/docs/handbook/2/generics.html)

| Field | Details |
|---|---|
| Type | Official guide |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Express reusable relationships without discarding type information. |
| Scope | TypeScript examples; type parameters and constraints |
| Topics | [Generics and types](/technical-foundations/programming-language-fluency/generics-and-types/) |
| Last reviewed | December 12, 2026 |

<a id="errors-python"></a>

## Python Tutorial: Errors and Exceptions

[Open resource](https://docs.python.org/3/tutorial/errors.html)

| Field | Details |
|---|---|
| Type | Official tutorial |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Practice propagation, handling, and cleanup. |
| Scope | Python exception mechanisms |
| Topics | [Error handling](/technical-foundations/programming-language-fluency/error-handling/) |
| Last reviewed | December 12, 2026 |

<a id="numeric-java"></a>

## Java Math API

[Open resource](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Math.html)

| Field | Details |
|---|---|
| Type | Official API specification |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Explore checked integer operations and numerical edge cases. |
| Scope | Java SE 25; focus on exact arithmetic methods |
| Topics | [Numeric behavior and overflow](/technical-foundations/programming-language-fluency/numeric-behavior-and-overflow/) |
| Last reviewed | December 12, 2026 |

<a id="comparator-java"></a>

## Java Comparator API

[Open resource](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Comparator.html)

| Field | Details |
|---|---|
| Type | Official API specification |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Specify consistent ordering and tie-breakers. |
| Scope | Java SE 25 ordering contract |
| Topics | [Sorting and comparators](/technical-foundations/programming-language-fluency/sorting-and-comparators/) |
| Last reviewed | December 12, 2026 |

<a id="ownership-rust"></a>

## Rust Book: What Is Ownership?

[Open resource](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html)

| Field | Details |
|---|---|
| Type | Official book chapter |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Reason about allocation lifetime and ownership. |
| Scope | Rust-specific memory management; compare with your runtime |
| Topics | [Memory management](/technical-foundations/programming-language-fluency/memory-management/) |
| Last reviewed | December 12, 2026 |

<a id="concurrent-java"></a>

## Java concurrent package specification

[Open resource](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/concurrent/package-summary.html)

| Field | Details |
|---|---|
| Type | Official API specification |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Threads and synchronization |
| Good for | Understand task execution, coordination, and shutdown. |
| Scope | Java SE 25; select executor, queue, and memory-consistency sections |
| Topics | [Concurrency APIs](/technical-foundations/programming-language-fluency/concurrency-apis/), [Thread safety](/technical-foundations/software-construction-and-lld/thread-safety/) |
| Last reviewed | December 12, 2026 |

<a id="junit-params"></a>

## JUnit: Parameterized Tests

[Open resource](https://docs.junit.org/6.1.3/writing-tests/parameterized-classes-and-tests.html)

| Field | Details |
|---|---|
| Type | Official testing documentation |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Java basics |
| Good for | Write one behavioral test against multiple inputs. |
| Scope | JUnit 6.1.3; use test methods, not experimental parameterized classes |
| Topics | [Testing tools](/technical-foundations/programming-language-fluency/testing-tools/) |
| Last reviewed | December 12, 2026 |

<a id="interview-topics"></a>

## Amazon: Software Development Interview Topics

[Open resource](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics)

| Field | Details |
|---|---|
| Type | Official interview guidance |
| Cost | Free online |
| Suggested scope / length | 10–15 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Identify language and environment preparation questions. |
| Scope | Amazon-specific example; confirm your actual environment |
| Topics | [Choosing a language](/technical-foundations/programming-language-fluency/choosing-a-language/), [Interview-environment constraints](/technical-foundations/programming-language-fluency/interview-environment-constraints/) |
| Last reviewed | December 12, 2026 |

<a id="ts-handbook"></a>

## TypeScript Handbook: Object Types

[Open resource](https://www.typescriptlang.org/docs/handbook/2/objects.html)

| Field | Details |
|---|---|
| Type | Official guide |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Refresh object modeling without assuming runtime validation. |
| Scope | TypeScript; readonly and object-shape examples |
| Topics | [Mutability](/technical-foundations/programming-language-fluency/mutability/), [Optional language-specific refreshers](/technical-foundations/programming-language-fluency/optional-language-specific-refreshers/) |
| Last reviewed | December 12, 2026 |

<a id="req-bdd"></a>

## Cucumber: Behaviour-Driven Development

[Open resource](https://cucumber.io/docs/bdd/)

| Field | Details |
|---|---|
| Type | Official methodology guide |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Turn uncertainty into examples and acceptance criteria. |
| Scope | Discovery and example-based specification; tool adoption optional |
| Topics | [Requirements decomposition](/technical-foundations/software-construction-and-lld/requirements-decomposition/) |
| Last reviewed | December 12, 2026 |

<a id="domain-fowler"></a>

## Martin Fowler: Domain Model

[Open resource](https://martinfowler.com/eaaCatalog/domainModel.html)

| Field | Details |
|---|---|
| Type | Author’s pattern catalog |
| Cost | Free online |
| Suggested scope / length | 10–15 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Connect business behavior with domain concepts. |
| Scope | Object-oriented domain modeling; concise introduction |
| Topics | [Domain modeling](/technical-foundations/software-construction-and-lld/domain-modeling/) |
| Last reviewed | December 12, 2026 |

<a id="contracts-aip"></a>

## Google AIP-180: Backwards Compatibility

[Open resource](https://google.aip.dev/180)

| Field | Details |
|---|---|
| Type | Official API design guidance |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Examine behavioral as well as structural compatibility. |
| Scope | Google API policy; apply compatibility reasoning to your contracts |
| Topics | [Interfaces and contracts](/technical-foundations/software-construction-and-lld/interfaces-and-contracts/), [API design](/technical-foundations/software-construction-and-lld/api-design/) |
| Last reviewed | December 12, 2026 |

<a id="architecture-ms"></a>

## Microsoft: Architectural Principles

[Open resource](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles)

| Field | Details |
|---|---|
| Type | Official architecture guide |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Evaluate separation of concerns, encapsulation, and coupling. |
| Scope | Application design principles illustrated in .NET |
| Topics | [Encapsulation](/technical-foundations/software-construction-and-lld/encapsulation/), [Cohesion and coupling](/technical-foundations/software-construction-and-lld/cohesion-and-coupling/) |
| Last reviewed | December 12, 2026 |

<a id="oop-java"></a>

## Dev.java: Object Oriented Programming

[Open resource](https://dev.java/learn/language/oop/)

| Field | Details |
|---|---|
| Type | Official guide |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Compare class responsibilities, interfaces, and inheritance. |
| Scope | Java; follow class and interface lessons as needed |
| Topics | [Composition and inheritance](/technical-foundations/software-construction-and-lld/composition-and-inheritance/) |
| Last reviewed | December 12, 2026 |

<a id="injection-fowler"></a>

## Martin Fowler: Dependency Injection

[Open resource](https://martinfowler.com/articles/injection.html)

| Field | Details |
|---|---|
| Type | Author’s design article |
| Cost | Free online |
| Suggested scope / length | 30–45 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Separate dependency construction from use. |
| Scope | Older Java examples; design reasoning remains the focus |
| Topics | [Dependency management](/technical-foundations/software-construction-and-lld/dependency-management/) |
| Last reviewed | December 12, 2026 |

<a id="invariants-jml"></a>

## OpenJML Tutorial: Invariants

[Open resource](https://www.openjml.org/tutorial/Invariants)

| Field | Details |
|---|---|
| Type | Official tool tutorial |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | State object validity before and after operations. |
| Scope | Java formal specification example; tooling optional |
| Topics | [Invariants](/technical-foundations/software-construction-and-lld/invariants/) |
| Last reviewed | December 12, 2026 |

<a id="state-scxml"></a>

## W3C SCXML

[Open resource](https://www.w3.org/TR/scxml/)

| Field | Details |
|---|---|
| Type | W3C specification |
| Cost | Free online |
| Suggested scope / length | 30–45 min selected reading (editorial estimate) |
| Prerequisites | Basic control flow |
| Good for | Give lifecycle behavior explicit states and transitions. |
| Scope | Read introduction and state/transition concepts; full specification optional |
| Topics | [State machines](/technical-foundations/software-construction-and-lld/state-machines/) |
| Last reviewed | December 12, 2026 |

<a id="api-aip"></a>

## Google AIP-121: Resource-Oriented Design

[Open resource](https://google.aip.dev/121)

| Field | Details |
|---|---|
| Type | Official API design guidance |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Model resources and operations from a caller’s perspective. |
| Scope | Network API design example; not a universal mandate |
| Topics | [API design](/technical-foundations/software-construction-and-lld/api-design/) |
| Last reviewed | December 12, 2026 |

<a id="extensibility-ms"></a>

## Microsoft: Designing for Extensibility

[Open resource](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/designing-for-extensibility)

| Field | Details |
|---|---|
| Type | Official framework design guidance |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Balance extension mechanisms against their long-term cost. |
| Scope | Framework design; older .NET examples |
| Topics | [Extensibility](/technical-foundations/software-construction-and-lld/extensibility/) |
| Last reviewed | December 12, 2026 |

<a id="result-rust"></a>

## Rust Book: Recoverable Errors with Result

[Open resource](https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html)

| Field | Details |
|---|---|
| Type | Official book chapter |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Represent success and failure as explicit alternatives. |
| Scope | Rust Result example; compare with exception-based APIs |
| Topics | [Error models](/technical-foundations/software-construction-and-lld/error-models/) |
| Last reviewed | December 12, 2026 |

<a id="closeable-java"></a>

## Java AutoCloseable API

[Open resource](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/AutoCloseable.html)

| Field | Details |
|---|---|
| Type | Official API specification |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Define deterministic cleanup independently of garbage collection. |
| Scope | Java SE 25 resource-lifetime contract |
| Topics | [Resource ownership](/technical-foundations/software-construction-and-lld/resource-ownership/) |
| Last reviewed | December 12, 2026 |

<a id="patterns-command"></a>

## Game Programming Patterns: Command

[Open resource](https://gameprogrammingpatterns.com/command.html)

| Field | Details |
|---|---|
| Type | Author’s freely available book chapter |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Study an operation represented as an object. |
| Scope | C++ game example; general object design tradeoffs |
| Topics | [Design patterns and their tradeoffs](/technical-foundations/software-construction-and-lld/design-patterns-and-their-tradeoffs/) |
| Last reviewed | December 12, 2026 |

<a id="refactoring-catalog"></a>

## Martin Fowler: Catalog of Refactorings

[Open resource](https://refactoring.com/catalog/)

| Field | Details |
|---|---|
| Type | Author’s refactoring catalog |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Choose small behavior-preserving changes. |
| Scope | Selected transformations; book purchase not required for catalog |
| Topics | [Refactoring](/technical-foundations/software-construction-and-lld/refactoring/), [Practical implementation exercises](/technical-foundations/software-construction-and-lld/practical-implementation-exercises/) |
| Last reviewed | December 12, 2026 |

<a id="review-google"></a>

## Google Engineering Practices: Code Review

[Open resource](https://google.github.io/eng-practices/review/)

| Field | Details |
|---|---|
| Type | Official engineering practice guide |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Review design, functionality, complexity, tests, and clarity. |
| Scope | Google’s review process; adapt to team context |
| Topics | [Code review](/technical-foundations/software-construction-and-lld/code-review/), [Practical implementation exercises](/technical-foundations/software-construction-and-lld/practical-implementation-exercises/) |
| Last reviewed | December 12, 2026 |

<a id="test-pyramid"></a>

## The Practical Test Pyramid

[Open resource](https://martinfowler.com/articles/practical-test-pyramid.html)

| Field | Details |
|---|---|
| Type | Author’s testing article |
| Cost | Free online |
| Suggested scope / length | 45–60 min selected reading (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Choose testing boundaries and balance feedback with confidence. |
| Scope | Ham Vocke’s article; examples are illustrative |
| Topics | [Testing strategy](/technical-foundations/software-construction-and-lld/testing-strategy/) |
| Last reviewed | December 12, 2026 |
