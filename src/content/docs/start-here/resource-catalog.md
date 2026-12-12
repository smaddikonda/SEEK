---
title: Resource catalog
description: Curated learning resources, with prerequisites and suggested reading scope.
sidebar:
  order: 3
---

Programming language fluency, Software construction and low-level design, Computer science and runtime fundamentals, Roles, scope, and preparation strategy, and Coding and problem solving have curated resources below. All listed resources are free to read online. PDF chapters are linked from the authors' [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) site. Suggested times are editorial estimates, excluding substantial exercises. Use the documentation matching your installed runtime when following commands.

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

<a id="staff-archetypes"></a>

## Staff archetypes — Staff Engineer (Will Larson)

[Open resource](https://staffeng.com/guides/staff-archetypes/)

| Field | Details |
|---|---|
| Type | Author guide, web |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Experience on a software team |
| Good for | Recognize the common shapes of Staff-level roles and which one a role describes. |
| Scope | One author’s model; company roles vary |
| Topics | [Senior versus Staff versus Principal](/start-here/roles-scope-and-strategy/senior-versus-staff-versus-principal/), [Generalist versus specialist roles](/start-here/roles-scope-and-strategy/generalist-versus-specialist-roles/), [Interpreting job descriptions](/start-here/roles-scope-and-strategy/interpreting-job-descriptions/) |
| Last reviewed | December 12, 2026 |

<a id="senior-engineer"></a>

## On Being A Senior Engineer (John Allspaw)

[Open resource](https://www.kitchensoap.com/2012/10/25/on-being-a-senior-engineer/)

| Field | Details |
|---|---|
| Type | Author essay, web |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Experience on a software team |
| Good for | Compare your habits with the traits of an engineer others rely on. |
| Scope | One author’s view of seniority |
| Topics | [Senior versus Staff versus Principal](/start-here/roles-scope-and-strategy/senior-versus-staff-versus-principal/), [Gap analysis](/start-here/roles-scope-and-strategy/gap-analysis/) |
| Last reviewed | December 12, 2026 |

<a id="levels-fyi"></a>

## Levels.fyi

[Open resource](https://www.levels.fyi/)

| Field | Details |
|---|---|
| Type | Compensation and level database |
| Cost | Free online |
| Suggested scope / length | 15–30 min browsing (editorial estimate) |
| Prerequisites | None |
| Good for | See how titles and levels line up across companies. |
| Scope | Crowdsourced data; verify against the role you are offered |
| Topics | [Company-specific leveling](/start-here/roles-scope-and-strategy/company-specific-leveling/) |
| Last reviewed | December 12, 2026 |

<a id="dropbox-framework"></a>

## Dropbox Engineering Career Framework

[Open resource](https://dropbox.github.io/dbx-career-framework/)

| Field | Details |
|---|---|
| Type | Public career ladder |
| Cost | Free online |
| Suggested scope / length | 30–45 min selected levels (editorial estimate) |
| Prerequisites | None |
| Good for | Read what one company expects at each level, from IC1 through IC7. |
| Scope | One company’s ladder; others differ |
| Topics | [Company-specific leveling](/start-here/roles-scope-and-strategy/company-specific-leveling/), [Interpreting job descriptions](/start-here/roles-scope-and-strategy/interpreting-job-descriptions/), [Baseline assessments](/start-here/roles-scope-and-strategy/baseline-assessments/) |
| Last reviewed | December 12, 2026 |

<a id="pendulum"></a>

## The Engineer/Manager Pendulum (Charity Majors)

[Open resource](https://charity.wtf/2017/05/11/the-engineer-manager-pendulum/)

| Field | Details |
|---|---|
| Type | Author essay, web |
| Cost | Free online |
| Suggested scope / length | 15–20 min (editorial estimate) |
| Prerequisites | Experience on a software team |
| Good for | Weigh moving between individual-contributor and management work. |
| Scope | One author’s perspective |
| Topics | [Technical versus management paths](/start-here/roles-scope-and-strategy/technical-versus-management-paths/) |
| Last reviewed | December 12, 2026 |

<a id="what-staff-do"></a>

## What do Staff engineers actually do? — Staff Engineer

[Open resource](https://staffeng.com/guides/what-do-staff-engineers-actually-do/)

| Field | Details |
|---|---|
| Type | Author guide, web |
| Cost | Free online |
| Suggested scope / length | 15–20 min (editorial estimate) |
| Prerequisites | Experience on a software team |
| Good for | See how Staff-level work differs from team-level work. |
| Scope | One author’s model; company roles vary |
| Topics | [Technical versus management paths](/start-here/roles-scope-and-strategy/technical-versus-management-paths/), [Team versus organization scope](/start-here/roles-scope-and-strategy/team-versus-organization-scope/) |
| Last reviewed | December 12, 2026 |

<a id="being-glue"></a>

## Being Glue (Tanya Reilly)

[Open resource](https://noidea.dog/glue)

| Field | Details |
|---|---|
| Type | Author essay, web |
| Cost | Free online |
| Suggested scope / length | 15–20 min (editorial estimate) |
| Prerequisites | Experience on a software team |
| Good for | Notice and plan for the cross-team work that keeps projects moving. |
| Scope | One author’s perspective |
| Topics | [Team versus organization scope](/start-here/roles-scope-and-strategy/team-versus-organization-scope/) |
| Last reviewed | December 12, 2026 |

<a id="product-minded"></a>

## The Product-Minded Software Engineer (The Pragmatic Engineer)

[Open resource](https://blog.pragmaticengineer.com/the-product-minded-engineer/)

| Field | Details |
|---|---|
| Type | Newsletter article, web |
| Cost | Free online |
| Suggested scope / length | 15–20 min (editorial estimate) |
| Prerequisites | Experience on a software team |
| Good for | See what breadth beyond implementation looks like in an engineer. |
| Scope | One author’s perspective |
| Topics | [Generalist versus specialist roles](/start-here/roles-scope-and-strategy/generalist-versus-specialist-roles/) |
| Last reviewed | December 12, 2026 |

<a id="google-hire"></a>

## Our hiring process — Google Careers

[Open resource](https://www.google.com/about/careers/applications/how-we-hire/)

| Field | Details |
|---|---|
| Type | Employer guide, web |
| Cost | Free online |
| Suggested scope / length | 15–20 min (editorial estimate) |
| Prerequisites | None |
| Good for | Read one large employer’s published hiring process and interview guidance. |
| Scope | Process details change; confirm with your recruiter |
| Topics | [Interview formats](/start-here/roles-scope-and-strategy/interview-formats/), [Explaining solutions](/technical-foundations/coding-and-problem-solving/explaining-solutions/), [Timed practice](/technical-foundations/coding-and-problem-solving/timed-practice/) |
| Last reviewed | December 12, 2026 |

<a id="meta-loop"></a>

## Preparing for Your Full Loop Interview at Meta — Meta Careers

[Open resource](https://www.metacareers.com/swe-prep-onsite/)

| Field | Details |
|---|---|
| Type | Employer guide, web |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | None |
| Good for | See how one company breaks a full interview loop into conversations. |
| Scope | Process details change; confirm with your recruiter |
| Topics | [Interview formats](/start-here/roles-scope-and-strategy/interview-formats/), [Preparation prioritization](/start-here/roles-scope-and-strategy/preparation-prioritization/), [Explaining solutions](/technical-foundations/coding-and-problem-solving/explaining-solutions/) |
| Last reviewed | December 12, 2026 |

<a id="competency-matrix"></a>

## Programmer Competency Matrix (Sijin Joseph)

[Open resource](https://sijinjoseph.com/programmer-competency-matrix/)

| Field | Details |
|---|---|
| Type | Self-assessment matrix, web |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Programming experience |
| Good for | Rate yourself on about 44 skills, from computer science and programming to security, operations, and experience. |
| Scope | Self-assessment aid, not a standard; the author updated it in 2026 |
| Topics | [Baseline assessments](/start-here/roles-scope-and-strategy/baseline-assessments/), [Preparation prioritization](/start-here/roles-scope-and-strategy/preparation-prioritization/), [Readiness criteria](/start-here/roles-scope-and-strategy/readiness-criteria/) |
| Last reviewed | December 12, 2026 |

<a id="brag-doc"></a>

## Get your work recognized: write a brag document (Julia Evans)

[Open resource](https://jvns.ca/blog/brag-documents/)

| Field | Details |
|---|---|
| Type | Author article, web |
| Cost | Free online |
| Suggested scope / length | 15–20 min (editorial estimate) |
| Prerequisites | None |
| Good for | Collect concrete evidence of your work for reviews, promotion, and interviews. |
| Scope | One author’s method |
| Topics | [Gap analysis](/start-here/roles-scope-and-strategy/gap-analysis/) |
| Last reviewed | December 12, 2026 |

<a id="spaced-repetition"></a>

## Spaced Repetition for Efficient Learning (Gwern Branwen)

[Open resource](https://gwern.net/spaced-repetition)

| Field | Details |
|---|---|
| Type | Long-form essay, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min selected sections (editorial estimate) |
| Prerequisites | None |
| Good for | Understand why spaced review retains more than cramming, and how to schedule it. |
| Scope | Long essay; read selected sections |
| Topics | [Study schedules](/start-here/roles-scope-and-strategy/study-schedules/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-analysis"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 1.4 Analysis of Algorithms

[Open resource](https://algs4.cs.princeton.edu/14analysis/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Basic programming and algebra |
| Good for | Learn to measure and describe growth rates. |
| Scope | Java-based examples; the concepts apply in any language |
| Topics | [Complexity analysis](/technical-foundations/coding-and-problem-solving/complexity-analysis/) |
| Last reviewed | December 12, 2026 |

<a id="big-o-cheatsheet"></a>

## Big-O Cheat Sheet

[Open resource](https://www.bigocheatsheet.com/)

| Field | Details |
|---|---|
| Type | Reference tables, web |
| Cost | Free online |
| Suggested scope / length | 10–15 min (editorial estimate) |
| Prerequisites | Basic complexity notation |
| Good for | Look up typical costs of common data structures and algorithms. |
| Scope | Reference, not a tutorial; verify against your language’s library |
| Topics | [Complexity analysis](/technical-foundations/coding-and-problem-solving/complexity-analysis/) |
| Last reviewed | December 12, 2026 |

<a id="loop-invariant"></a>

## Loop invariant — Wikipedia

[Open resource](https://en.wikipedia.org/wiki/Loop_invariant)

| Field | Details |
|---|---|
| Type | Encyclopedia article |
| Cost | Free online |
| Suggested scope / length | 15 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Review the definition of an invariant and a worked example. |
| Scope | Introductory; read the cited sources for depth |
| Topics | [Correctness and invariants](/technical-foundations/coding-and-problem-solving/correctness-and-invariants/) |
| Last reviewed | December 12, 2026 |

<a id="jeffe-intro"></a>

## Algorithms (Jeff Erickson) — Introduction

[Open resource](https://jeffe.cs.illinois.edu/teaching/algorithms/book/00-intro.pdf)

| Field | Details |
|---|---|
| Type | Textbook chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Basic programming and discrete math |
| Good for | See how algorithms are specified and argued correct. |
| Scope | Free book; chapters are linked from the book’s site |
| Topics | [Correctness and invariants](/technical-foundations/coding-and-problem-solving/correctness-and-invariants/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-model"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 1.1 Programming Model

[Open resource](https://algs4.cs.princeton.edu/11model/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Review arrays, strings, and loops in an algorithms context. |
| Scope | Java-based; the concepts apply in any language |
| Topics | [Arrays and strings](/technical-foundations/coding-and-problem-solving/arrays-and-strings/) |
| Last reviewed | December 12, 2026 |

<a id="neetcode-roadmap"></a>

## NeetCode roadmap

[Open resource](https://neetcode.io/roadmap)

| Field | Details |
|---|---|
| Type | Curated problem roadmap, web |
| Cost | Free online |
| Suggested scope / length | Varies by topic (editorial estimate) |
| Prerequisites | None |
| Good for | Follow a curated sequence of problems grouped by pattern. |
| Scope | A third-party roadmap; the roadmap itself is free to view |
| Topics | [Arrays and strings](/technical-foundations/coding-and-problem-solving/arrays-and-strings/), [Two pointers](/technical-foundations/coding-and-problem-solving/two-pointers/), [Sliding windows](/technical-foundations/coding-and-problem-solving/sliding-windows/), [Prefix sums](/technical-foundations/coding-and-problem-solving/prefix-sums/), [Intervals](/technical-foundations/coding-and-problem-solving/intervals/), [Monotonic structures](/technical-foundations/coding-and-problem-solving/monotonic-structures/), [Backtracking](/technical-foundations/coding-and-problem-solving/backtracking/), [Greedy algorithms](/technical-foundations/coding-and-problem-solving/greedy-algorithms/), [Timed practice](/technical-foundations/coding-and-problem-solving/timed-practice/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-hash"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 3.4 Hash Tables

[Open resource](https://algs4.cs.princeton.edu/34hash/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Arrays and linked lists |
| Good for | Study hashing, collision resolution, and resizing. |
| Scope | Java-based examples |
| Topics | [Hashing](/technical-foundations/coding-and-problem-solving/hashing/) |
| Last reviewed | December 12, 2026 |

<a id="mit-6006"></a>

## MIT 6.006 Introduction to Algorithms (Spring 2020)

[Open resource](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

| Field | Details |
|---|---|
| Type | University course, video and notes |
| Cost | Free online |
| Suggested scope / length | Select lectures, 45–60 min each (editorial estimate) |
| Prerequisites | Discrete math and programming |
| Good for | Watch lectures on a topic in a full algorithms course. |
| Scope | Course resource; choose lectures that match the topic |
| Topics | [Hashing](/technical-foundations/coding-and-problem-solving/hashing/), [Recursion](/technical-foundations/coding-and-problem-solving/recursion/) |
| Last reviewed | December 12, 2026 |

<a id="usaco-two-pointers"></a>

## USACO Guide — Two Pointers

[Open resource](https://usaco.guide/silver/two-pointers/)

| Field | Details |
|---|---|
| Type | Tutorial with problems, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min plus exercises (editorial estimate) |
| Prerequisites | Arrays and sorting |
| Good for | Study the technique with explanations and practice problems. |
| Scope | Written for competitive programming; examples in several languages |
| Topics | [Two pointers](/technical-foundations/coding-and-problem-solving/two-pointers/), [Sliding windows](/technical-foundations/coding-and-problem-solving/sliding-windows/) |
| Last reviewed | December 12, 2026 |

<a id="usaco-prefix-sums"></a>

## USACO Guide — Prefix Sums

[Open resource](https://usaco.guide/silver/prefix-sums/)

| Field | Details |
|---|---|
| Type | Tutorial with problems, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min plus exercises (editorial estimate) |
| Prerequisites | Arrays |
| Good for | Study one- and two-dimensional prefix sums with problems. |
| Scope | Written for competitive programming; examples in several languages |
| Topics | [Prefix sums](/technical-foundations/coding-and-problem-solving/prefix-sums/) |
| Last reviewed | December 12, 2026 |

<a id="jeffe-greedy"></a>

## Algorithms (Jeff Erickson) — Greedy Algorithms

[Open resource](https://jeffe.cs.illinois.edu/teaching/algorithms/book/04-greedy.pdf)

| Field | Details |
|---|---|
| Type | Textbook chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 60–90 min (editorial estimate) |
| Prerequisites | Recursion and sorting |
| Good for | Study greedy algorithms, scheduling, and proofs of correctness. |
| Scope | Free book; theoretical treatment with proofs |
| Topics | [Intervals](/technical-foundations/coding-and-problem-solving/intervals/), [Greedy algorithms](/technical-foundations/coding-and-problem-solving/greedy-algorithms/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-stacks"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 1.3 Bags, Queues, and Stacks

[Open resource](https://algs4.cs.princeton.edu/13stacks/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Arrays and references |
| Good for | Study stacks, queues, and linked lists, with implementations. |
| Scope | Java-based examples |
| Topics | [Linked lists](/technical-foundations/coding-and-problem-solving/linked-lists/), [Stacks and queues](/technical-foundations/coding-and-problem-solving/stacks-and-queues/) |
| Last reviewed | December 12, 2026 |

<a id="visualgo"></a>

## VisuAlgo

[Open resource](https://visualgo.net/en)

| Field | Details |
|---|---|
| Type | Interactive visualizations, web |
| Cost | Free online |
| Suggested scope / length | 15–30 min per topic (editorial estimate) |
| Prerequisites | None |
| Good for | Step through data structure and algorithm operations visually. |
| Scope | Visualization tool; pair it with a text |
| Topics | [Linked lists](/technical-foundations/coding-and-problem-solving/linked-lists/), [Trees and BSTs](/technical-foundations/coding-and-problem-solving/trees-and-bsts/), [Graphs](/technical-foundations/coding-and-problem-solving/graphs/) |
| Last reviewed | December 12, 2026 |

<a id="usfca-visualizations"></a>

## Data Structure Visualizations (David Galles, USFCA)

[Open resource](https://www.cs.usfca.edu/~galles/visualization/Algorithms.html)

| Field | Details |
|---|---|
| Type | Interactive visualizations, web |
| Cost | Free online |
| Suggested scope / length | 15–30 min per topic (editorial estimate) |
| Prerequisites | None |
| Good for | Watch operations on stacks, queues, tries, and trees animate step by step. |
| Scope | Visualization tool; pair it with a text |
| Topics | [Stacks and queues](/technical-foundations/coding-and-problem-solving/stacks-and-queues/), [Tries](/technical-foundations/coding-and-problem-solving/tries/) |
| Last reviewed | December 12, 2026 |

<a id="cp-min-stack-queue"></a>

## Minimum Stack / Minimum Queue — cp-algorithms

[Open resource](https://cp-algorithms.com/data_structures/stack_queue_modification.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | Stacks and queues |
| Good for | See how stacks and queues keep a running minimum, the idea behind monotonic structures. |
| Scope | Competitive-programming style; C++ examples |
| Topics | [Monotonic structures](/technical-foundations/coding-and-problem-solving/monotonic-structures/) |
| Last reviewed | December 12, 2026 |

<a id="cp-binary-search"></a>

## Binary Search — cp-algorithms

[Open resource](https://cp-algorithms.com/num_methods/binary_search.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min (editorial estimate) |
| Prerequisites | Arrays and sorting |
| Good for | Study binary search on arrays and on monotonic functions. |
| Scope | Competitive-programming style; C++ examples |
| Topics | [Binary search](/technical-foundations/coding-and-problem-solving/binary-search/) |
| Last reviewed | December 12, 2026 |

<a id="usaco-binary-search"></a>

## USACO Guide — Binary Search

[Open resource](https://usaco.guide/silver/binary-search/)

| Field | Details |
|---|---|
| Type | Tutorial with problems, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min plus exercises (editorial estimate) |
| Prerequisites | Arrays and sorting |
| Good for | Practice binary searching on the answer with worked examples. |
| Scope | Written for competitive programming; examples in several languages |
| Topics | [Binary search](/technical-foundations/coding-and-problem-solving/binary-search/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-mergesort"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 2.2 Mergesort

[Open resource](https://algs4.cs.princeton.edu/22mergesort/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Recursion and arrays |
| Good for | Study mergesort, its analysis, stability, and the sorting lower bound. |
| Scope | Java-based examples |
| Topics | [Sorting and selection](/technical-foundations/coding-and-problem-solving/sorting-and-selection/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-quicksort"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 2.3 Quicksort

[Open resource](https://algs4.cs.princeton.edu/23quicksort/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Recursion and arrays |
| Good for | Study quicksort, partitioning, and selection. |
| Scope | Java-based examples |
| Topics | [Sorting and selection](/technical-foundations/coding-and-problem-solving/sorting-and-selection/) |
| Last reviewed | December 12, 2026 |

<a id="usaco-sorting-custom"></a>

## USACO Guide — Custom Comparators and Coordinate Compression

[Open resource](https://usaco.guide/silver/sorting-custom/)

| Field | Details |
|---|---|
| Type | Tutorial with problems, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min plus exercises (editorial estimate) |
| Prerequisites | Basic sorting |
| Good for | Practice sorting with custom comparators. |
| Scope | Written for competitive programming; examples in several languages |
| Topics | [Sorting and selection](/technical-foundations/coding-and-problem-solving/sorting-and-selection/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-bst"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 3.2 Binary Search Trees

[Open resource](https://algs4.cs.princeton.edu/32bst/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Recursion and symbol tables |
| Good for | Study binary search trees, ordered operations, and deletion. |
| Scope | Java-based examples |
| Topics | [Trees and BSTs](/technical-foundations/coding-and-problem-solving/trees-and-bsts/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-balanced"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 3.3 Balanced Search Trees

[Open resource](https://algs4.cs.princeton.edu/33balanced/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Binary search trees |
| Good for | See how balanced trees keep operations logarithmic. |
| Scope | Java-based examples |
| Topics | [Trees and BSTs](/technical-foundations/coding-and-problem-solving/trees-and-bsts/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-pq"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 2.4 Priority Queues

[Open resource](https://algs4.cs.princeton.edu/24pq/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Arrays and binary trees |
| Good for | Study priority queues and binary heaps, including heap sort. |
| Scope | Java-based examples |
| Topics | [Heaps](/technical-foundations/coding-and-problem-solving/heaps/) |
| Last reviewed | December 12, 2026 |

<a id="python-heapq"></a>

## heapq — Heap queue algorithm (Python documentation)

[Open resource](https://docs.python.org/3/library/heapq.html)

| Field | Details |
|---|---|
| Type | Official documentation |
| Cost | Free online |
| Suggested scope / length | 15–20 min (editorial estimate) |
| Prerequisites | Basic Python |
| Good for | Check the heap API in Python, including the max-heap workaround. |
| Scope | Python-specific; use the version matching your runtime |
| Topics | [Heaps](/technical-foundations/coding-and-problem-solving/heaps/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-graph"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 4.1 Undirected Graphs

[Open resource](https://algs4.cs.princeton.edu/41graph/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 60–90 min (editorial estimate) |
| Prerequisites | Linked lists and recursion |
| Good for | Study undirected graphs, representations, and basic search. |
| Scope | Java-based examples |
| Topics | [Graphs](/technical-foundations/coding-and-problem-solving/graphs/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-digraph"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 4.2 Directed Graphs

[Open resource](https://algs4.cs.princeton.edu/42digraph/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 60–90 min (editorial estimate) |
| Prerequisites | Undirected graphs |
| Good for | Study directed graphs, reachability, DAGs, and topological order. |
| Scope | Java-based examples |
| Topics | [Graphs](/technical-foundations/coding-and-problem-solving/graphs/), [Topological sorting](/technical-foundations/coding-and-problem-solving/topological-sorting/) |
| Last reviewed | December 12, 2026 |

<a id="cp-bfs"></a>

## Breadth First Search — cp-algorithms

[Open resource](https://cp-algorithms.com/graph/breadth-first-search.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min (editorial estimate) |
| Prerequisites | Queues and graphs |
| Good for | Study BFS and its applications, including shortest paths. |
| Scope | Competitive-programming style; C++ examples |
| Topics | [BFS and DFS](/technical-foundations/coding-and-problem-solving/bfs-and-dfs/) |
| Last reviewed | December 12, 2026 |

<a id="cp-dfs"></a>

## Depth First Search — cp-algorithms

[Open resource](https://cp-algorithms.com/graph/depth-first-search.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min (editorial estimate) |
| Prerequisites | Recursion and graphs |
| Good for | Study DFS, traversal order, and its applications. |
| Scope | Competitive-programming style; C++ examples |
| Topics | [BFS and DFS](/technical-foundations/coding-and-problem-solving/bfs-and-dfs/) |
| Last reviewed | December 12, 2026 |

<a id="jeffe-graphs"></a>

## Algorithms (Jeff Erickson) — Basic Graph Algorithms

[Open resource](https://jeffe.cs.illinois.edu/teaching/algorithms/book/05-graphs.pdf)

| Field | Details |
|---|---|
| Type | Textbook chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 60–90 min (editorial estimate) |
| Prerequisites | Recursion |
| Good for | Read the textbook treatment of graph traversal and its analysis. |
| Scope | Free book; theoretical treatment with proofs |
| Topics | [BFS and DFS](/technical-foundations/coding-and-problem-solving/bfs-and-dfs/) |
| Last reviewed | December 12, 2026 |

<a id="cp-toposort"></a>

## Topological Sorting — cp-algorithms

[Open resource](https://cp-algorithms.com/graph/topological-sort.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 20–30 min (editorial estimate) |
| Prerequisites | DFS |
| Good for | Study the DFS-based algorithm and its correctness. |
| Scope | Competitive-programming style; C++ examples |
| Topics | [Topological sorting](/technical-foundations/coding-and-problem-solving/topological-sorting/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-uf"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 1.5 Case Study: Union-Find

[Open resource](https://algs4.cs.princeton.edu/15uf/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Arrays |
| Good for | Study the union-find problem, its implementations, and their analysis. |
| Scope | Java-based examples |
| Topics | [Union-find](/technical-foundations/coding-and-problem-solving/union-find/) |
| Last reviewed | December 12, 2026 |

<a id="cp-dsu"></a>

## Disjoint Set Union — cp-algorithms

[Open resource](https://cp-algorithms.com/data_structures/disjoint_set_union.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min (editorial estimate) |
| Prerequisites | Arrays and graphs |
| Good for | Study the optimizations and applications of disjoint set union. |
| Scope | Competitive-programming style; C++ examples |
| Topics | [Union-find](/technical-foundations/coding-and-problem-solving/union-find/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-sp"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 4.4 Shortest Paths

[Open resource](https://algs4.cs.princeton.edu/44sp/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 60–90 min (editorial estimate) |
| Prerequisites | Graphs and priority queues |
| Good for | Study edge-weighted digraphs, Dijkstra’s algorithm, and Bellman-Ford. |
| Scope | Java-based examples |
| Topics | [Shortest paths](/technical-foundations/coding-and-problem-solving/shortest-paths/) |
| Last reviewed | December 12, 2026 |

<a id="cp-dijkstra"></a>

## Dijkstra — cp-algorithms

[Open resource](https://cp-algorithms.com/graph/dijkstra.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min (editorial estimate) |
| Prerequisites | Graphs and heaps |
| Good for | Study Dijkstra’s algorithm and its implementations. |
| Scope | Competitive-programming style; C++ examples |
| Topics | [Shortest paths](/technical-foundations/coding-and-problem-solving/shortest-paths/) |
| Last reviewed | December 12, 2026 |

<a id="cp-bellman-ford"></a>

## Bellman-Ford — cp-algorithms

[Open resource](https://cp-algorithms.com/graph/bellman_ford.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min (editorial estimate) |
| Prerequisites | Graphs |
| Good for | Study shortest paths with negative weights. |
| Scope | Competitive-programming style; C++ examples |
| Topics | [Shortest paths](/technical-foundations/coding-and-problem-solving/shortest-paths/) |
| Last reviewed | December 12, 2026 |

<a id="jeffe-recursion"></a>

## Algorithms (Jeff Erickson) — Recursion

[Open resource](https://jeffe.cs.illinois.edu/teaching/algorithms/book/01-recursion.pdf)

| Field | Details |
|---|---|
| Type | Textbook chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 60–90 min (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | Study recursion and divide and conquer with worked examples. |
| Scope | Free book; theoretical treatment with proofs |
| Topics | [Recursion](/technical-foundations/coding-and-problem-solving/recursion/) |
| Last reviewed | December 12, 2026 |

<a id="jeffe-backtracking"></a>

## Algorithms (Jeff Erickson) — Backtracking

[Open resource](https://jeffe.cs.illinois.edu/teaching/algorithms/book/02-backtracking.pdf)

| Field | Details |
|---|---|
| Type | Textbook chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 60–90 min (editorial estimate) |
| Prerequisites | Recursion |
| Good for | Study backtracking, with worked examples and analysis. |
| Scope | Free book; theoretical treatment with proofs |
| Topics | [Backtracking](/technical-foundations/coding-and-problem-solving/backtracking/) |
| Last reviewed | December 12, 2026 |

<a id="jeffe-dp"></a>

## Algorithms (Jeff Erickson) — Dynamic Programming

[Open resource](https://jeffe.cs.illinois.edu/teaching/algorithms/book/03-dynprog.pdf)

| Field | Details |
|---|---|
| Type | Textbook chapter, PDF |
| Cost | Free online |
| Suggested scope / length | 90–120 min (editorial estimate) |
| Prerequisites | Recursion |
| Good for | Read the chapter on dynamic programming, with many worked recurrences. |
| Scope | Free book; theoretical treatment with proofs |
| Topics | [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/) |
| Last reviewed | December 12, 2026 |

<a id="cp-intro-dp"></a>

## Introduction to Dynamic Programming — cp-algorithms

[Open resource](https://cp-algorithms.com/dynamic_programming/intro-to-dp.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min (editorial estimate) |
| Prerequisites | Recursion |
| Good for | Study the method on introductory problems, with state and transition separated. |
| Scope | Competitive-programming style; C++ examples |
| Topics | [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/) |
| Last reviewed | December 12, 2026 |

<a id="cp-lis"></a>

## Longest increasing subsequence — cp-algorithms

[Open resource](https://cp-algorithms.com/dynamic_programming/longest_increasing_subsequence.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min (editorial estimate) |
| Prerequisites | Dynamic programming basics |
| Good for | See how a classic DP problem improves from quadratic to O(n log n). |
| Scope | Competitive-programming style; C++ examples |
| Topics | [Dynamic programming](/technical-foundations/coding-and-problem-solving/dynamic-programming/) |
| Last reviewed | December 12, 2026 |

<a id="algs4-tries"></a>

## Algorithms, 4th ed. (Sedgewick and Wayne) — 5.2 Tries

[Open resource](https://algs4.cs.princeton.edu/52trie/)

| Field | Details |
|---|---|
| Type | Textbook chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Symbol tables and strings |
| Good for | Study tries and string symbol tables, including prefix operations. |
| Scope | Java-based examples |
| Topics | [Tries](/technical-foundations/coding-and-problem-solving/tries/) |
| Last reviewed | December 12, 2026 |

<a id="cp-bit-manipulation"></a>

## Bit manipulation — cp-algorithms

[Open resource](https://cp-algorithms.com/algebra/bit-manipulation.html)

| Field | Details |
|---|---|
| Type | Tutorial, web |
| Cost | Free online |
| Suggested scope / length | 30–45 min (editorial estimate) |
| Prerequisites | Binary numbers |
| Good for | Study bit operations, common tricks, and their uses. |
| Scope | Competitive-programming style; C++ examples |
| Topics | [Bit manipulation](/technical-foundations/coding-and-problem-solving/bit-manipulation/) |
| Last reviewed | December 12, 2026 |

<a id="abseil-unit-testing"></a>

## Software Engineering at Google — Unit Testing (Chapter 12)

[Open resource](https://abseil.io/resources/swe-book/html/ch12.html)

| Field | Details |
|---|---|
| Type | Book chapter, web |
| Cost | Free online |
| Suggested scope / length | 45–60 min (editorial estimate) |
| Prerequisites | Experience writing tests |
| Good for | Study what makes a unit test clear, stable, and useful. |
| Scope | Written for large codebases; adapt the ideas to short solutions |
| Topics | [Testing](/technical-foundations/coding-and-problem-solving/testing/) |
| Last reviewed | December 12, 2026 |

<a id="leetcode-problems"></a>

## LeetCode problem set

[Open resource](https://leetcode.com/problemset/)

| Field | Details |
|---|---|
| Type | Practice platform, web |
| Cost | Free online |
| Suggested scope / length | Varies by problem |
| Prerequisites | Basic programming |
| Good for | Solve and submit practice problems, with discussion and editorial solutions on the site. |
| Scope | A free account is needed to submit; some problems and features require a paid subscription |
| Topics | [Coding and problem solving](/technical-foundations/coding-and-problem-solving/) (practice problems in every topic) |
| Last reviewed | December 12, 2026 |

<a id="net-dns-doc"></a>

## Cloudflare DNS documentation

[Open resource](https://developers.cloudflare.com/dns/)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | Basic client/server communication |
| Good for | DNS concepts and record management. |
| Scope | Vendor implementation examples; focus on records, resolution, and TTLs. |
| Topics | [DNS](/technical-foundations/networking-and-web-foundations/dns/) |
| Last reviewed | December 12, 2026 |

<a id="net-tcp-doc"></a>

## RFC 9293: Transmission Control Protocol

[Open resource](https://www.rfc-editor.org/rfc/rfc9293)

| Field | Details |
|---|---|
| Type | Standard |
| Cost | Free online |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | IP and transport basics |
| Good for | The TCP model, connection lifecycle, and reliability. |
| Scope | Read the introduction and functional specification selectively; protocol internals are optional. |
| Topics | [TCP and UDP](/technical-foundations/networking-and-web-foundations/tcp-and-udp/) |
| Last reviewed | December 12, 2026 |

<a id="net-udp-doc"></a>

## RFC 768: User Datagram Protocol

[Open resource](https://www.rfc-editor.org/rfc/rfc768)

| Field | Details |
|---|---|
| Type | Standard |
| Cost | Free online |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | IP and transport basics |
| Good for | UDP datagrams and the minimal transport contract. |
| Scope | Short original specification; does not describe QUIC or modern congestion-control guidance. |
| Topics | [TCP and UDP](/technical-foundations/networking-and-web-foundations/tcp-and-udp/) |
| Last reviewed | December 12, 2026 |

<a id="net-tls-doc"></a>

## RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3

[Open resource](https://www.rfc-editor.org/rfc/rfc8446)

| Field | Details |
|---|---|
| Type | Standard |
| Cost | Free online |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | TCP and basic public-key cryptography |
| Good for | TLS 1.3 handshake and security properties. |
| Scope | Read overview and handshake sections selectively; not a cryptographic implementation exercise. |
| Topics | [TLS](/technical-foundations/networking-and-web-foundations/tls/) |
| Last reviewed | December 12, 2026 |

<a id="net-http-doc"></a>

## MDN: Overview of HTTP

[Open resource](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | Client/server basics |
| Good for | Requests, responses, intermediaries, and HTTP properties. |
| Scope | Overview with links to methods, status codes, and headers; use version-specific material for transport details. |
| Topics | [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/) · [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/) |
| Last reviewed | December 12, 2026 |

<a id="net-connections-doc"></a>

## MDN: Connection management in HTTP/1.x

[Open resource](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | TCP and HTTP basics |
| Good for | Persistence, setup costs, and connection lifecycle. |
| Scope | HTTP/1.x focus; pair with HTTP/2 and HTTP/3 material before generalizing. |
| Topics | [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) · [Connection pooling](/technical-foundations/networking-and-web-foundations/connection-pooling/) |
| Last reviewed | December 12, 2026 |

<a id="net-proxy-doc"></a>

## MDN: Proxy servers and tunneling

[Open resource](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | HTTP and TLS |
| Good for | Proxy roles, forwarding metadata, and tunneling. |
| Scope | Conceptual overview; deployment settings depend on proxy software. |
| Topics | [Proxies](/technical-foundations/networking-and-web-foundations/proxies/) |
| Last reviewed | December 12, 2026 |

<a id="net-lb-doc"></a>

## NGINX: HTTP load balancing

[Open resource](https://nginx.org/en/docs/http/load_balancing.html)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | Reverse proxies and HTTP |
| Good for | Balancing methods, persistence, and backend behavior. |
| Scope | NGINX configuration examples for basic balancing methods, weights, persistence, and passive checks; distinguish product features from general concepts. |
| Topics | [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/) |
| Last reviewed | December 12, 2026 |

<a id="net-cdn-doc"></a>

## Cloudflare: What is a CDN?

[Open resource](https://www.cloudflare.com/learning/cdn/what-is-a-cdn/)

| Field | Details |
|---|---|
| Type | Article |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | DNS and HTTP |
| Good for | Edge delivery, caching benefits, and origin traffic. |
| Scope | Conceptual introduction from a CDN provider; product claims are not universal guarantees. |
| Topics | [CDNs](/technical-foundations/networking-and-web-foundations/cdns/) |
| Last reviewed | December 12, 2026 |

<a id="net-cache-doc"></a>

## MDN: HTTP caching

[Open resource](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | HTTP headers and status codes |
| Good for | Freshness, validation, cache controls, and shared caches. |
| Scope | Focus on response policies and cache keys; not an application-cache implementation guide. |
| Topics | [Caching semantics](/technical-foundations/networking-and-web-foundations/caching-semantics/) |
| Last reviewed | December 12, 2026 |

<a id="net-cookies-doc"></a>

## MDN: Using HTTP cookies

[Open resource](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | HTTP and TLS |
| Good for | Cookie lifecycle, scope, attributes, and browser behavior. |
| Scope | Browser rules evolve; test the browsers and deployment contexts you support. |
| Topics | [Cookies and sessions](/technical-foundations/networking-and-web-foundations/cookies-and-sessions/) |
| Last reviewed | December 12, 2026 |

<a id="net-session-doc"></a>

## OWASP: Session Management Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Security guide |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | Cookies and authentication basics |
| Good for | Session identifiers, rotation, expiration, and lifecycle security. |
| Scope | A security checklist; adapt controls to your application's session model. |
| Topics | [Cookies and sessions](/technical-foundations/networking-and-web-foundations/cookies-and-sessions/) |
| Last reviewed | December 12, 2026 |

<a id="net-ws-doc"></a>

## MDN: The WebSocket API

[Open resource](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | HTTP and asynchronous programming |
| Good for | Browser WebSocket behavior and implementation starting points. |
| Scope | Follow the client/server guides; the conventional browser WebSocket API has no automatic backpressure. |
| Topics | [WebSockets](/technical-foundations/networking-and-web-foundations/websockets/) |
| Last reviewed | December 12, 2026 |

<a id="net-sse-doc"></a>

## MDN: Using server-sent events

[Open resource](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | HTTP and asynchronous programming |
| Good for | EventSource, stream format, IDs, reconnection, and server output. |
| Scope | Examples are starting points; add retention, authorization, and intermediary configuration for production. |
| Topics | [Server-sent events](/technical-foundations/networking-and-web-foundations/server-sent-events/) |
| Last reviewed | December 12, 2026 |

<a id="net-rpc-doc"></a>

## gRPC: Core concepts, architecture and lifecycle

[Open resource](https://grpc.io/docs/what-is-grpc/core-concepts/)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | HTTP and serialization basics |
| Good for | Call patterns, metadata, deadlines, and RPC lifecycle. |
| Scope | Framework-specific behavior; distinguish gRPC from RPC as a general pattern. |
| Topics | [RPC](/technical-foundations/networking-and-web-foundations/rpc/) |
| Last reviewed | December 12, 2026 |

<a id="net-serialization-doc"></a>

## Protocol Buffers: Encoding

[Open resource](https://protobuf.dev/programming-guides/encoding/)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | Basic data types and binary representation |
| Good for | Wire types, field tags, and binary representation. |
| Scope | Protocol Buffers-specific; use it to reason about a concrete wire contract. |
| Topics | [Serialization](/technical-foundations/networking-and-web-foundations/serialization/) |
| Last reviewed | December 12, 2026 |

<a id="net-proto-evolution-doc"></a>

## Protocol Buffers: Proto3 language guide

[Open resource](https://protobuf.dev/programming-guides/proto3/)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | Schema and serialization basics |
| Good for | Field presence, reserved tags, and message evolution. |
| Scope | Focus on updating message types and compatibility; JSON mapping has distinct constraints. |
| Topics | [Serialization](/technical-foundations/networking-and-web-foundations/serialization/) |
| Last reviewed | December 12, 2026 |

<a id="net-timeouts-doc"></a>

## AWS Builders' Library: Timeouts, retries, and backoff with jitter

[Open resource](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)

| Field | Details |
|---|---|
| Type | Engineering article |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | Remote calls and latency distributions |
| Good for | Timeout selection, retry amplification, idempotency, and jitter. |
| Scope | Production reasoning with AWS examples; choose values from your own latency and failure evidence. |
| Topics | [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) · [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/) |
| Last reviewed | December 12, 2026 |

<a id="net-grpc-deadlines-doc"></a>

## gRPC: Deadlines

[Open resource](https://grpc.io/docs/guides/deadlines/)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | RPC lifecycle |
| Good for | Deadline setting, propagation, cancellation, and server responsibilities. |
| Scope | Language support and defaults differ; verify the client and server you use. |
| Topics | [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) |
| Last reviewed | December 12, 2026 |

<a id="net-pool-doc"></a>

## Node.js: HTTP Agent documentation

[Open resource](https://nodejs.org/api/http.html#class-httpagent)

| Field | Details |
|---|---|
| Type | API documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | HTTP and connection management |
| Good for | Connection reuse, socket limits, queueing, and resource cleanup. |
| Scope | Concrete HTTP/1.x client example; defaults are version-specific and do not describe every client's pool. |
| Topics | [Connection pooling](/technical-foundations/networking-and-web-foundations/connection-pooling/) |
| Last reviewed | December 12, 2026 |

<a id="net-failures-doc"></a>

## AWS Builders' Library: Challenges with distributed systems

[Open resource](https://aws.amazon.com/builders-library/challenges-with-distributed-systems/)

| Field | Details |
|---|---|
| Type | Engineering article |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | Remote calls and timeouts |
| Good for | Independent failures, uncertainty, and distributed debugging. |
| Scope | Conceptual production perspective; not a network-tool tutorial. |
| Topics | [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/) |
| Last reviewed | December 12, 2026 |

<a id="net-lifecycle-doc"></a>

## MDN: Navigation and resource timings

[Open resource](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Navigation_and_resource_timings)

| Field | Details |
|---|---|
| Type | Documentation |
| Cost | Free online |
| Suggested scope / length | 20–45 min for the suggested scope (editorial estimate) |
| Prerequisites | Browser requests and HTTP |
| Good for | Measuring browser request phases and interpreting timing data. |
| Scope | Not every phase is exposed for every request; account for reuse, caches, and cross-origin timing restrictions. |
| Topics | [Browser-to-backend request lifecycle](/technical-foundations/networking-and-web-foundations/browser-to-backend-request-lifecycle/) |
| Last reviewed | December 12, 2026 |

<a id="net-dns-video"></a>

## ByteByteGo: Everything You Need to Know About DNS

[Open resource](https://www.youtube.com/watch?v=27r4Bzuj5NQ)

| Field | Details |
|---|---|
| Type | YouTube video |
| Cost | Free online; may include ads or promotions |
| Suggested scope / length | 5–15 min including notes (editorial estimate) |
| Prerequisites | Client/server basics |
| Good for | A visual introduction to recursive resolution and DNS hierarchy. |
| Scope | Short overview from an established channel; use DNS documentation for operational details. |
| Topics | [DNS](/technical-foundations/networking-and-web-foundations/dns/) |
| Last reviewed | December 12, 2026 |

<a id="net-tcp-video"></a>

## PowerCert Animated Videos: TCP vs UDP Comparison

[Open resource](https://www.youtube.com/watch?v=uwoD5YsGACg)

| Field | Details |
|---|---|
| Type | YouTube video |
| Cost | Free online; may include ads or promotions |
| Suggested scope / length | 5–15 min including notes (editorial estimate) |
| Prerequisites | IP and ports |
| Good for | An animated comparison of TCP and UDP. |
| Scope | Introductory transport comparison; supplement with QUIC and modern protocol documentation. |
| Topics | [TCP and UDP](/technical-foundations/networking-and-web-foundations/tcp-and-udp/) |
| Last reviewed | December 12, 2026 |

<a id="net-tls-video"></a>

## ByteByteGo: SSL, TLS, HTTPS Explained

[Open resource](https://www.youtube.com/watch?v=j9QmMEWmcfo)

| Field | Details |
|---|---|
| Type | YouTube video |
| Cost | Free online; may include ads or promotions |
| Suggested scope / length | 5–15 min including notes (editorial estimate) |
| Prerequisites | TCP and public-key concepts |
| Good for | A visual introduction to HTTPS and TLS. |
| Scope | Use the TLS 1.3 standard for precise current protocol behavior; historical SSL is not a deployment recommendation. |
| Topics | [TLS](/technical-foundations/networking-and-web-foundations/tls/) |
| Last reviewed | December 12, 2026 |

<a id="net-http-video"></a>

## ByteByteGo: HTTP/1 to HTTP/2 to HTTP/3

[Open resource](https://www.youtube.com/watch?v=a-sBfyiXysI)

| Field | Details |
|---|---|
| Type | YouTube video |
| Cost | Free online; may include ads or promotions |
| Suggested scope / length | 5–15 min including notes (editorial estimate) |
| Prerequisites | TCP, UDP, and HTTP basics |
| Good for | A compact visual comparison of HTTP transports. |
| Scope | Overview of persistence, multiplexing, and QUIC; performance depends on workload and network conditions. |
| Topics | [HTTP semantics and versions](/technical-foundations/networking-and-web-foundations/http-semantics-and-versions/) · [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) |
| Last reviewed | December 12, 2026 |

<a id="net-lb-video"></a>

## PowerCert Animated Videos: Load Balancer Explained

[Open resource](https://www.youtube.com/watch?v=1fN2UDbtGDQ)

| Field | Details |
|---|---|
| Type | YouTube video |
| Cost | Free online; may include ads or promotions |
| Suggested scope / length | 5–15 min including notes (editorial estimate) |
| Prerequisites | Client/server and proxy basics |
| Good for | Animated load-balancing methods and use cases. |
| Scope | Introductory model; not every load balancer provides the same health or security capabilities. |
| Topics | [Load balancing](/technical-foundations/networking-and-web-foundations/load-balancing/) |
| Last reviewed | December 12, 2026 |

<a id="net-cdn-video"></a>

## ByteByteGo: What Is A CDN? How Does It Work?

[Open resource](https://www.youtube.com/watch?v=RI9np1LWzqw)

| Field | Details |
|---|---|
| Type | YouTube video |
| Cost | Free online; may include ads or promotions |
| Suggested scope / length | 5–15 min including notes (editorial estimate) |
| Prerequisites | DNS and HTTP |
| Good for | A visual explanation of edge delivery and origins. |
| Scope | Introductory CDN architecture; follow documentation for cache-key and privacy decisions. |
| Topics | [CDNs](/technical-foundations/networking-and-web-foundations/cdns/) |
| Last reviewed | December 12, 2026 |

<a id="net-rpc-video"></a>

## ByteByteGo: What is RPC? gRPC Introduction.

[Open resource](https://www.youtube.com/watch?v=gnchfOojMk4)

| Field | Details |
|---|---|
| Type | YouTube video |
| Cost | Free online; may include ads or promotions |
| Suggested scope / length | 5–15 min including notes (editorial estimate) |
| Prerequisites | HTTP and serialization basics |
| Good for | A visual introduction to remote calls and gRPC. |
| Scope | Introductory framework overview; performance claims need workload-specific measurement. |
| Topics | [RPC](/technical-foundations/networking-and-web-foundations/rpc/) |
| Last reviewed | December 12, 2026 |

<a id="db-relational"></a>

## PostgreSQL: Data Definition

[Open resource](https://www.postgresql.org/docs/current/ddl.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Basic data structures |
| Good for | Relational modeling. |
| Scope | Tables, keys, relationships, and integrity in a concrete SQL engine; complement with normalization material. |
| Topics | [Relational modeling](/technical-foundations/databases-and-storage/relational-modeling/) |
| Last reviewed | December 12, 2026 |

<a id="db-design-video"></a>

## freeCodeCamp.org: Relational Database Design — Full Course

[Open resource](https://www.youtube.com/watch?v=26ls5lNiijk)

| Field | Details |
|---|---|
| Type | YouTube course |
| Cost | Free to read; video may include ads or promotions |
| Suggested scope / length | 45–90 min for selected chapters; full course is longer (editorial estimate) |
| Prerequisites | Basic database vocabulary |
| Good for | Relational modeling. |
| Scope | Study entity relationships, functional dependencies, normalization, and design; select the relevant chapters rather than treating the full course as required. |
| Topics | [Relational modeling](/technical-foundations/databases-and-storage/relational-modeling/) |
| Last reviewed | December 12, 2026 |

<a id="db-sql-doc"></a>

## PostgreSQL: The SQL Language tutorial

[Open resource](https://www.postgresql.org/docs/current/tutorial-sql.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Relational modeling |
| Good for | SQL. |
| Scope | Work through querying and modifying tables; syntax and types are PostgreSQL-specific. |
| Topics | [SQL](/technical-foundations/databases-and-storage/sql/) |
| Last reviewed | December 12, 2026 |

<a id="db-sql-video"></a>

## freeCodeCamp.org: SQL Tutorial — Full Database Course for Beginners

[Open resource](https://www.youtube.com/watch?v=HXV3zeQKqGY)

| Field | Details |
|---|---|
| Type | YouTube course |
| Cost | Free to read; video may include ads or promotions |
| Suggested scope / length | 45–90 min for selected chapters; full course is longer (editorial estimate) |
| Prerequisites | Basic programming |
| Good for | SQL. |
| Scope | A structured SQL refresher; follow query and join chapters and account for dialect/version differences in an older course. |
| Topics | [SQL](/technical-foundations/databases-and-storage/sql/) |
| Last reviewed | December 12, 2026 |

<a id="db-joins-doc"></a>

## PostgreSQL: Table Expressions

[Open resource](https://www.postgresql.org/docs/current/queries-table-expressions.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | SQL SELECT and NULL |
| Good for | Joins and window functions. |
| Scope | Study joins, filtering, grouping, and derived tables; reason about cardinality and outer-join semantics. |
| Topics | [Joins and window functions](/technical-foundations/databases-and-storage/joins-and-window-functions/) |
| Last reviewed | December 12, 2026 |

<a id="db-windows-doc"></a>

## PostgreSQL: Window Functions tutorial

[Open resource](https://www.postgresql.org/docs/current/tutorial-window.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | SQL joins and aggregation |
| Good for | Joins and window functions. |
| Scope | Study partitioning, ordering, and frames; follow links to window-function syntax and functions. |
| Topics | [Joins and window functions](/technical-foundations/databases-and-storage/joins-and-window-functions/) |
| Last reviewed | December 12, 2026 |

<a id="db-indexes-doc"></a>

## PostgreSQL: Indexes

[Open resource](https://www.postgresql.org/docs/current/indexes.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | SQL and access patterns |
| Good for | Indexes. |
| Scope | Select index types, multicolumn, expression, partial, and index-only sections; do not assume all engines share the same physical layout. |
| Topics | [Indexes](/technical-foundations/databases-and-storage/indexes/) |
| Last reviewed | December 12, 2026 |

<a id="db-plans-doc"></a>

## PostgreSQL: Using EXPLAIN

[Open resource](https://www.postgresql.org/docs/current/using-explain.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | SQL and indexes |
| Good for | Query plans. |
| Scope | Interpret scans, joins, estimates, and actual execution; EXPLAIN ANALYZE executes the statement. |
| Topics | [Query plans](/technical-foundations/databases-and-storage/query-plans/) |
| Last reviewed | December 12, 2026 |

<a id="db-transactions-doc"></a>

## PostgreSQL: Transactions tutorial

[Open resource](https://www.postgresql.org/docs/current/tutorial-transactions.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | SQL modifications |
| Good for | Transactions. |
| Scope | Study commit, rollback, and savepoints; use concurrency chapters for isolation guarantees. |
| Topics | [Transactions](/technical-foundations/databases-and-storage/transactions/) |
| Last reviewed | December 12, 2026 |

<a id="db-wal-doc"></a>

## PostgreSQL: Write-Ahead Logging

[Open resource](https://www.postgresql.org/docs/current/wal.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Transactions and basic storage |
| Good for | Transactions. |
| Scope | Understand crash-recovery and durability principles; engine settings affect the guarantee. |
| Topics | [Transactions](/technical-foundations/databases-and-storage/transactions/) |
| Last reviewed | December 12, 2026 |

<a id="db-isolation-doc"></a>

## PostgreSQL: Transaction Isolation

[Open resource](https://www.postgresql.org/docs/current/transaction-iso.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Transactions and concurrency |
| Good for | Isolation. |
| Scope | Compare actual isolation guarantees and reproduce anomalies with two sessions; other databases can interpret level names differently. |
| Topics | [Isolation](/technical-foundations/databases-and-storage/isolation/) |
| Last reviewed | December 12, 2026 |

<a id="db-mvcc-doc"></a>

## PostgreSQL: Concurrency Control

[Open resource](https://www.postgresql.org/docs/current/mvcc.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Transactions and isolation |
| Good for | Locking and MVCC. |
| Scope | Read the multiversion introduction and visibility/concurrency model; follow vacuum documentation for version cleanup. |
| Topics | [Locking and MVCC](/technical-foundations/databases-and-storage/locking-and-mvcc/) |
| Last reviewed | December 12, 2026 |

<a id="db-locks-doc"></a>

## PostgreSQL: Explicit Locking

[Open resource](https://www.postgresql.org/docs/current/explicit-locking.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Transactions and isolation |
| Good for | Locking and MVCC. |
| Scope | Study lock modes, conflicts, deadlocks, and advisory locks using local experiments. |
| Topics | [Locking and MVCC](/technical-foundations/databases-and-storage/locking-and-mvcc/) |
| Last reviewed | December 12, 2026 |

<a id="db-constraints-doc"></a>

## PostgreSQL: Constraints

[Open resource](https://www.postgresql.org/docs/current/ddl-constraints.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Relational modeling and SQL |
| Good for | Constraints. |
| Scope | Study check, not-null, unique, primary-key, and foreign-key behavior, including NULL and referential actions. |
| Topics | [Constraints](/technical-foundations/databases-and-storage/constraints/) |
| Last reviewed | December 12, 2026 |

<a id="db-replication-doc"></a>

## PostgreSQL: High Availability, Load Balancing, and Replication

[Open resource](https://www.postgresql.org/docs/current/high-availability.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Transactions and network failures |
| Good for | Replication. |
| Scope | Compare synchronous/asynchronous models, standby behavior, and failover; deployment details are PostgreSQL-specific. |
| Topics | [Replication](/technical-foundations/databases-and-storage/replication/) |
| Last reviewed | December 12, 2026 |

<a id="db-partition-doc"></a>

## PostgreSQL: Table Partitioning

[Open resource](https://www.postgresql.org/docs/current/ddl-partitioning.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Indexes and data modeling |
| Good for | Partitioning. |
| Scope | Study declarative partitioning, pruning, maintenance, and limitations; distinguish table partitions from independently routed shards. |
| Topics | [Partitioning](/technical-foundations/databases-and-storage/partitioning/) |
| Last reviewed | December 12, 2026 |

<a id="db-sharding-doc"></a>

## MongoDB: Sharding

[Open resource](https://www.mongodb.com/docs/manual/sharding/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Partitioning and replication |
| Good for | Sharding. |
| Scope | A concrete example of shard keys, routing, distribution, and balancing; MongoDB details are not universal sharding guarantees. |
| Topics | [Sharding](/technical-foundations/databases-and-storage/sharding/) |
| Last reviewed | December 12, 2026 |

<a id="db-selection-doc"></a>

## AWS: Choosing an AWS database service

[Open resource](https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Data models and transaction requirements |
| Good for | SQL versus NoSQL. |
| Scope | Use workload and decision criteria; treat product recommendations as AWS-specific and validate service limits and costs separately. |
| Topics | [SQL versus NoSQL](/technical-foundations/databases-and-storage/sql-versus-nosql/) |
| Last reviewed | December 12, 2026 |

<a id="db-models-doc"></a>

## Microsoft: Understand data store models

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/data-guide/technology-choices/understand-data-store-models)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Basic data modeling |
| Good for | SQL versus NoSQL; Key-value, document, wide-column, and graph models. |
| Scope | Compare relational, key-value, document, wide-column, and graph models; conceptual criteria are broader than the Azure product examples. |
| Topics | [SQL versus NoSQL](/technical-foundations/databases-and-storage/sql-versus-nosql/) · [Key-value, document, wide-column, and graph models](/technical-foundations/databases-and-storage/database-models/) |
| Last reviewed | December 12, 2026 |

<a id="db-wide-column-doc"></a>

## Apache Cassandra: Data Modeling Introduction

[Open resource](https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Keys and access patterns |
| Good for | Key-value, document, wide-column, and graph models. |
| Scope | Study query-first modeling, denormalization, partitions, and clustering; wide-column is different from analytical columnar files. |
| Topics | [Key-value, document, wide-column, and graph models](/technical-foundations/databases-and-storage/database-models/) |
| Last reviewed | December 12, 2026 |

<a id="db-graph-doc"></a>

## Neo4j: Graph Database Concepts

[Open resource](https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Basic data modeling |
| Good for | Key-value, document, wide-column, and graph models. |
| Scope | Learn nodes, relationships, labels, and properties; product query and transaction details need separate verification. |
| Topics | [Key-value, document, wide-column, and graph models](/technical-foundations/databases-and-storage/database-models/) |
| Last reviewed | December 12, 2026 |

<a id="db-object-doc"></a>

## Amazon S3: Working with objects

[Open resource](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingObjects.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | HTTP and access control |
| Good for | Object storage. |
| Scope | Study keys, metadata, uploads, consistency, and object operations; S3 guarantees do not automatically apply to other object stores. |
| Topics | [Object storage](/technical-foundations/databases-and-storage/object-storage/) |
| Last reviewed | December 12, 2026 |

<a id="db-search-doc"></a>

## Elasticsearch: Mapping

[Open resource](https://www.elastic.co/docs/manage-data/data-store/mapping)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Indexes and document data |
| Good for | Search indexes. |
| Scope | Study field types, mappings, dynamic behavior, and their query implications; follow linked analysis and indexing guides. |
| Topics | [Search indexes](/technical-foundations/databases-and-storage/search-indexes/) |
| Last reviewed | December 12, 2026 |

<a id="db-timeseries-doc"></a>

## Timescale: Hypertables

[Open resource](https://docs.timescale.com/use-timescale/latest/hypertables/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | SQL and partitioning |
| Good for | Time-series storage. |
| Scope | A concrete example of time-based partitioning, ingestion, and series layout; verify edition and version before using features. |
| Topics | [Time-series storage](/technical-foundations/databases-and-storage/time-series-storage/) |
| Last reviewed | December 12, 2026 |

<a id="db-alter-doc"></a>

## PostgreSQL: ALTER TABLE

[Open resource](https://www.postgresql.org/docs/current/sql-altertable.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | DDL, transactions, and locking |
| Good for | Schema evolution. |
| Scope | Study lock levels, validation, rewrites, and compatible staged changes; rehearse the exact engine/version migration. |
| Topics | [Schema evolution](/technical-foundations/databases-and-storage/schema-evolution/) |
| Last reviewed | December 12, 2026 |

<a id="db-cdc-doc"></a>

## Debezium: PostgreSQL connector

[Open resource](https://debezium.io/documentation/reference/stable/connectors/postgresql.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Transactions, database logs, and replication |
| Good for | Change-data capture (CDC); CDC integration and incremental processing. |
| Scope | Study snapshots, replication slots, change events, offsets, schema behavior, and recovery limitations. |
| Topics | [Change-data capture (CDC)](/technical-foundations/databases-and-storage/cdc/) · [CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/) |
| Last reviewed | December 12, 2026 |

<a id="db-backups-doc"></a>

## PostgreSQL: Backup and Restore

[Open resource](https://www.postgresql.org/docs/current/backup.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Transactions, logs, and replication |
| Good for | Backups. |
| Scope | Compare logical dumps, filesystem backups, continuous archiving, and point-in-time recovery; test full restoration. |
| Topics | [Backups](/technical-foundations/databases-and-storage/backups/) |
| Last reviewed | December 12, 2026 |

<a id="db-lifecycle-doc"></a>

## Amazon S3: Managing your storage lifecycle

[Open resource](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Object storage and retention goals |
| Good for | Retention; Data lifecycle; Access control, privacy, retention, and deletion. |
| Scope | Study transition and expiration rules, object versions, and operational limitations; general retention also needs application and backup policies. |
| Topics | [Retention](/technical-foundations/databases-and-storage/retention/) · [Data lifecycle](/technical-foundations/databases-and-storage/data-lifecycle/) · [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/) |
| Last reviewed | December 12, 2026 |

<a id="db-governance-doc"></a>

## AWS Lake Formation: What is Lake Formation?

[Open resource](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Identity, access control, and data catalogs |
| Good for | Data lifecycle; Access control, privacy, retention, and deletion. |
| Scope | A concrete governance model for cataloged lake data; follow permission and access-control chapters and inspect direct-storage access paths. |
| Topics | [Data lifecycle](/technical-foundations/databases-and-storage/data-lifecycle/) · [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/) |
| Last reviewed | December 12, 2026 |

<a id="db-olap-doc"></a>

## Microsoft: OLAP in Azure

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/online-analytical-processing)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | SQL and transactions |
| Good for | OLTP versus OLAP workloads. |
| Scope | Compare analytical workload traits and architecture; service choices and product guidance are Azure-specific. |
| Topics | [OLTP versus OLAP workloads](/technical-foundations/databases-and-storage/oltp-versus-olap/) |
| Last reviewed | December 12, 2026 |

<a id="db-column-doc"></a>

## DuckDB: Storage Format

[Open resource](https://duckdb.org/docs/stable/internals/storage)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Basic database storage |
| Good for | Row-oriented versus columnar storage. |
| Scope | Study column-oriented storage, row groups, and compression as an implementation example; storage internals can change across versions. |
| Topics | [Row-oriented versus columnar storage](/technical-foundations/databases-and-storage/row-and-columnar-storage/) |
| Last reviewed | December 12, 2026 |

<a id="db-warehouse-doc"></a>

## Microsoft Fabric: What is Fabric Data Warehouse?

[Open resource](https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | SQL and analytical workloads |
| Good for | Data warehouses. |
| Scope | A concrete warehouse architecture with analytical SQL and shared storage; distinguish general warehouse concepts from Fabric-specific capabilities. |
| Topics | [Data warehouses](/technical-foundations/databases-and-storage/data-warehouses/) |
| Last reviewed | December 12, 2026 |

<a id="db-dimensional-doc"></a>

## Kimball Group: Dimensional Modeling Techniques

[Open resource](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Relational modeling and analytical queries |
| Good for | Data warehouses; Fact tables, dimensions, and slowly changing dimensions. |
| Scope | Select grain, fact-table types, dimensions, additive facts, and slowly changing dimension techniques; work through a single business process. |
| Topics | [Data warehouses](/technical-foundations/databases-and-storage/data-warehouses/) · [Fact tables, dimensions, and slowly changing dimensions](/technical-foundations/databases-and-storage/dimensional-modeling/) |
| Last reviewed | December 12, 2026 |

<a id="db-separation-doc"></a>

## Snowflake: Architecture

[Open resource](https://docs.snowflake.com/en/user-guide/intro-key-concepts)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Warehouses and shared storage |
| Good for | Separation of storage and compute. |
| Scope | Study independent storage, compute, and cloud services; caching and resource behavior are product-specific. |
| Topics | [Separation of storage and compute](/technical-foundations/databases-and-storage/storage-compute-separation/) |
| Last reviewed | December 12, 2026 |

<a id="db-lake-doc"></a>

## AWS: What is a data lake?

[Open resource](https://aws.amazon.com/what-is/data-lake/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Object storage and data processing |
| Good for | Data lakes. |
| Scope | A conceptual introduction to lakes, ingestion, analytics, and governance; vendor framing is not an implementation contract. |
| Topics | [Data lakes](/technical-foundations/databases-and-storage/data-lakes/) |
| Last reviewed | December 12, 2026 |

<a id="db-parquet-doc"></a>

## Apache Parquet: Overview

[Open resource](https://parquet.apache.org/docs/overview/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Serialization and columnar layouts |
| Good for | File formats: Parquet, ORC, and Avro; Partition pruning, file sizing, and compaction. |
| Scope | Study columnar representation, row groups, metadata, and encoding through linked format documentation. |
| Topics | [File formats: Parquet, ORC, and Avro](/technical-foundations/databases-and-storage/file-formats/) · [Partition pruning, file sizing, and compaction](/technical-foundations/databases-and-storage/file-layout-and-compaction/) |
| Last reviewed | December 12, 2026 |

<a id="db-orc-doc"></a>

## Apache ORC: Documentation

[Open resource](https://orc.apache.org/docs/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Serialization and columnar layouts |
| Good for | File formats: Parquet, ORC, and Avro. |
| Scope | Study stripes, indexes, types, and compression through the documentation sections; compare with your engine's supported features. |
| Topics | [File formats: Parquet, ORC, and Avro](/technical-foundations/databases-and-storage/file-formats/) |
| Last reviewed | December 12, 2026 |

<a id="db-avro-doc"></a>

## Apache Avro: Specification

[Open resource](https://avro.apache.org/docs/current/specification/)

| Field | Details |
|---|---|
| Type | Format specification |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Serialization and schema compatibility |
| Good for | File formats: Parquet, ORC, and Avro. |
| Scope | Read schemas, encoding, logical types, object container files, and schema resolution selectively; not a line-by-line implementation assignment. |
| Topics | [File formats: Parquet, ORC, and Avro](/technical-foundations/databases-and-storage/file-formats/) |
| Last reviewed | December 12, 2026 |

<a id="db-layout-doc"></a>

## Apache Iceberg: Performance

[Open resource](https://iceberg.apache.org/docs/latest/performance/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Partitioning and columnar files |
| Good for | Partition pruning, file sizing, and compaction. |
| Scope | Study pruning, metadata planning, and layout benefits; verify behavior in the query engine actually used. |
| Topics | [Partition pruning, file sizing, and compaction](/technical-foundations/databases-and-storage/file-layout-and-compaction/) |
| Last reviewed | December 12, 2026 |

<a id="db-catalog-doc"></a>

## Apache Iceberg: Configuration and catalogs

[Open resource](https://iceberg.apache.org/docs/latest/configuration/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Object storage and table metadata |
| Good for | Catalogs, schemas, and metadata management. |
| Scope | Understand catalog responsibilities and implementation options for locating and committing table metadata. |
| Topics | [Catalogs, schemas, and metadata management](/technical-foundations/databases-and-storage/data-catalogs/) |
| Last reviewed | December 12, 2026 |

<a id="db-openmetadata-doc"></a>

## OpenMetadata: Documentation

[Open resource](https://docs.open-metadata.org/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Dataset metadata and access control |
| Good for | Catalogs, schemas, and metadata management; Data lineage, provenance, and discoverability. |
| Scope | Select discovery, ownership, data contracts, and lineage guides; a discovery system is distinct from an engine's transactional table catalog. |
| Topics | [Catalogs, schemas, and metadata management](/technical-foundations/databases-and-storage/data-catalogs/) · [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/) |
| Last reviewed | December 12, 2026 |

<a id="db-iceberg-doc"></a>

## Apache Iceberg: Introduction

[Open resource](https://iceberg.apache.org/docs/latest/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Object storage, Parquet, and transactions |
| Good for | Lakehouses and transactional table formats. |
| Scope | Read reliability, schema/partition evolution, and engine integrations; check the exact engine and format compatibility. |
| Topics | [Lakehouses and transactional table formats](/technical-foundations/databases-and-storage/lakehouse-table-formats/) |
| Last reviewed | December 12, 2026 |

<a id="db-delta-doc"></a>

## Delta Lake: Introduction

[Open resource](https://docs.delta.io/latest/delta-intro.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Object storage, Parquet, and transactions |
| Good for | Lakehouses and transactional table formats. |
| Scope | Study transaction log, batch/streaming use, schema behavior, and table updates; verify protocol and reader/writer compatibility. |
| Topics | [Lakehouses and transactional table formats](/technical-foundations/databases-and-storage/lakehouse-table-formats/) |
| Last reviewed | December 12, 2026 |

<a id="db-hudi-doc"></a>

## Apache Hudi: Overview

[Open resource](https://hudi.apache.org/docs/overview/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Object storage and incremental processing |
| Good for | Lakehouses and transactional table formats. |
| Scope | Study timeline, table types, indexing, incremental queries, and table services; capabilities depend on engine and version. |
| Topics | [Lakehouses and transactional table formats](/technical-foundations/databases-and-storage/lakehouse-table-formats/) |
| Last reviewed | December 12, 2026 |

<a id="db-maintenance-doc"></a>

## Apache Iceberg: Maintenance

[Open resource](https://iceberg.apache.org/docs/latest/maintenance/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Iceberg snapshots and retention |
| Good for | Snapshots, schema evolution, and table maintenance. |
| Scope | Study snapshot expiry, orphan-file cleanup, and file/manifest rewrites with their safety assumptions. |
| Topics | [Snapshots, schema evolution, and table maintenance](/technical-foundations/databases-and-storage/table-maintenance/) |
| Last reviewed | December 12, 2026 |

<a id="db-evolution-doc"></a>

## Apache Iceberg: Evolution

[Open resource](https://iceberg.apache.org/docs/latest/evolution/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Schemas and Iceberg metadata |
| Good for | Snapshots, schema evolution, and table maintenance. |
| Scope | Study field identity, schema changes, and partition evolution; validate every reader's support. |
| Topics | [Snapshots, schema evolution, and table maintenance](/technical-foundations/databases-and-storage/table-maintenance/) |
| Last reviewed | December 12, 2026 |

<a id="db-etl-doc"></a>

## AWS: What is ETL?

[Open resource](https://aws.amazon.com/what-is/etl/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | SQL and ingestion basics |
| Good for | ETL versus ELT. |
| Scope | Compare extraction, transformation, loading, and ELT; adapt boundaries to privacy and replay requirements. |
| Topics | [ETL versus ELT](/technical-foundations/databases-and-storage/etl-versus-elt/) |
| Last reviewed | December 12, 2026 |

<a id="db-stream-doc"></a>

## Apache Flink: Timely Stream Processing

[Open resource](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Events, ordering, and processing basics |
| Good for | Batch versus streaming pipelines. |
| Scope | Study event/processing time and watermarks; follow state and fault-tolerance guides for checkpoint and sink guarantees. |
| Topics | [Batch versus streaming pipelines](/technical-foundations/databases-and-storage/batch-and-streaming-pipelines/) |
| Last reviewed | December 12, 2026 |

<a id="db-incremental-doc"></a>

## Apache Hudi: Query Types

[Open resource](https://hudi.apache.org/docs/sql_queries/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | CDC and incremental data processing |
| Good for | CDC integration and incremental processing. |
| Scope | Compare snapshot, incremental, and change-data-capture query semantics; distinguish latest changed records from complete change history. |
| Topics | [CDC integration and incremental processing](/technical-foundations/databases-and-storage/incremental-processing/) |
| Last reviewed | December 12, 2026 |

<a id="db-orchestration-doc"></a>

## Apache Airflow: Best Practices

[Open resource](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Data pipelines and basic scheduling |
| Good for | Pipeline orchestration, dependencies, and backfills. |
| Scope | Study repeatable tasks, partitioned inputs/outputs, dependencies, and execution boundaries; adapt examples to the installed version. |
| Topics | [Pipeline orchestration, dependencies, and backfills](/technical-foundations/databases-and-storage/pipeline-orchestration/) |
| Last reviewed | December 12, 2026 |

<a id="db-backfill-doc"></a>

## Apache Airflow: Backfill

[Open resource](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | DAGs and logical data intervals |
| Good for | Pipeline orchestration, dependencies, and backfills. |
| Scope | Study historical intervals, reprocessing behavior, concurrency, and dry-run support; commands differ across Airflow versions. |
| Topics | [Pipeline orchestration, dependencies, and backfills](/technical-foundations/databases-and-storage/pipeline-orchestration/) |
| Last reviewed | December 12, 2026 |

<a id="db-quality-doc"></a>

## Great Expectations: Documentation

[Open resource](https://docs.greatexpectations.io/docs/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | SQL and data contracts |
| Good for | Data quality, validation, and reconciliation. |
| Scope | Study expectations, validation, results, and actions; focus on quality rules before framework APIs. |
| Topics | [Data quality, validation, and reconciliation](/technical-foundations/databases-and-storage/data-quality/) |
| Last reviewed | December 12, 2026 |

<a id="db-lineage-doc"></a>

## OpenLineage: Object Model

[Open resource](https://openlineage.io/docs/spec/object-model/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Pipeline orchestration and dataset metadata |
| Good for | Data lineage, provenance, and discoverability. |
| Scope | Study job, run, dataset, and facet relationships; capture does not guarantee complete dependency discovery. |
| Topics | [Data lineage, provenance, and discoverability](/technical-foundations/databases-and-storage/data-lineage/) |
| Last reviewed | December 12, 2026 |

<a id="db-data-slo-doc"></a>

## Google SRE Workbook: Data Processing Pipelines

[Open resource](https://sre.google/workbook/data-processing/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Pipelines, monitoring, and service objectives |
| Good for | Freshness, completeness, and cost. |
| Scope | Study correctness, freshness, monitoring, and operational tradeoffs for data pipelines; adapt objectives to consumers. |
| Topics | [Freshness, completeness, and cost](/technical-foundations/databases-and-storage/data-platform-operations/) |
| Last reviewed | December 12, 2026 |

<a id="db-cost-doc"></a>

## BigQuery: Estimate and control query costs

[Open resource](https://cloud.google.com/bigquery/docs/best-practices-costs)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read; product usage, hosting, or optional platform features can have separate costs |
| Suggested scope / length | 25–60 min for the suggested sections and notes (editorial estimate) |
| Prerequisites | Analytical queries and scanned bytes |
| Good for | Freshness, completeness, and cost. |
| Scope | Concrete examples of scan estimates, query limits, and cost controls; pricing and billing modes are product-specific. |
| Topics | [Freshness, completeness, and cost](/technical-foundations/databases-and-storage/data-platform-operations/) |
| Last reviewed | December 12, 2026 |
