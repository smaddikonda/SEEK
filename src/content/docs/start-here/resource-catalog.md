---
title: Resource catalog
description: Curated learning resources, with prerequisites and suggested reading scope.
sidebar:
  order: 3
---

Programming language fluency, Software construction and low-level design, Computer science and runtime fundamentals, Roles, scope, and preparation strategy, and Coding and problem solving have curated resources below. All listed resources are free to read online. PDF chapters are linked from the authors' [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) site. Suggested times are editorial estimates, excluding substantial exercises. Use the documentation matching your installed runtime when following commands.

Each entry records its source, format, scope, prerequisites, use, related topics, and review date. Topic Learn sections offer at least eight focused resources, including videos, articles, tutorials, selected documentation, and book chapters. Start with the accessible introduction, then choose resources that address your checklist gaps; completing every link is optional. Older catalogued entries retain their Resource details badges. Newly curated resources describe their format and suggested scope directly on the topic page; the catalog is not an exhaustive index of those additions. Track overviews hold books and broader courses, with paid books labelled separately from free online material.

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

[Open resource](https://amazon.jobs/content/en-gb/how-we-hire/interview-prep/software-development-topics)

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
| Topics | [Connection management](/technical-foundations/networking-and-web-foundations/connection-management/) · [Connection pooling](/technical-foundations/networking-and-web-foundations/connection-pooling/) · [Connection pools](/designing-and-operating-systems/performance-and-efficiency/connection-pools/) |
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
| Topics | [Timeouts](/technical-foundations/networking-and-web-foundations/timeouts/) · [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/) · [Partial failure](/technical-foundations/distributed-systems/partial-failure/) · [Retry policies](/designing-and-operating-systems/reliability-and-operations/retry-policies/) · [Traffic splitting, routing, retries, and timeouts](/designing-and-operating-systems/delivery-testing-and-platform/traffic-policies/) |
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
| Topics | [Connection pooling](/technical-foundations/networking-and-web-foundations/connection-pooling/) · [Connection pools](/designing-and-operating-systems/performance-and-efficiency/connection-pools/) |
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
| Topics | [Network failures](/technical-foundations/networking-and-web-foundations/network-failures/) · [Partial failure](/technical-foundations/distributed-systems/partial-failure/) |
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
| Topics | [SQL versus NoSQL](/technical-foundations/databases-and-storage/sql-versus-nosql/) · [Data models](/designing-and-operating-systems/high-level-system-design/data-models/) |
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
| Topics | [Backups](/technical-foundations/databases-and-storage/backups/) · [Restore testing](/designing-and-operating-systems/reliability-and-operations/restore-testing/) |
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
| Topics | [Retention](/technical-foundations/databases-and-storage/retention/) · [Data lifecycle](/technical-foundations/databases-and-storage/data-lifecycle/) · [Access control, privacy, retention, and deletion](/technical-foundations/databases-and-storage/data-governance/) · [Storage efficiency](/designing-and-operating-systems/performance-and-efficiency/storage-efficiency/) · [Retention and deletion](/designing-and-operating-systems/security-privacy-and-trust/retention-and-deletion/) |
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
| Topics | [File formats: Parquet, ORC, and Avro](/technical-foundations/databases-and-storage/file-formats/) · [Partition pruning, file sizing, and compaction](/technical-foundations/databases-and-storage/file-layout-and-compaction/) · [Storage efficiency](/designing-and-operating-systems/performance-and-efficiency/storage-efficiency/) |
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
| Topics | [Partition pruning, file sizing, and compaction](/technical-foundations/databases-and-storage/file-layout-and-compaction/) · [Storage efficiency](/designing-and-operating-systems/performance-and-efficiency/storage-efficiency/) |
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
| Topics | [Batch versus streaming pipelines](/technical-foundations/databases-and-storage/batch-and-streaming-pipelines/) · [Stream processing](/technical-foundations/distributed-systems/stream-processing/) · [Event time, windows, watermarks, and late data](/technical-foundations/distributed-systems/event-time-and-watermarks/) |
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

<a id="ds-lamport"></a>

## Leslie Lamport: Time, Clocks, and the Ordering of Events in a Distributed System

[Open resource](https://www.microsoft.com/en-us/research/publication/time-clocks-ordering-events-distributed-system/)

| Field | Details |
|---|---|
| Type | Research paper |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Concurrency and message passing |
| Good for | Clocks and ordering; Ordering guarantees. |
| Scope | Read happens-before and logical-clock construction; distinguish causal implication from timestamp comparison. |
| Topics | [Clocks and ordering](/technical-foundations/distributed-systems/clocks-and-ordering/) · [Ordering guarantees](/technical-foundations/distributed-systems/ordering-guarantees/) |
| Last reviewed | December 12, 2026 |

<a id="ds-consistency"></a>

## Jepsen: Consistency Models

[Open resource](https://jepsen.io/consistency)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Transactions and concurrent histories |
| Good for | Consistency models. |
| Scope | Compare model definitions and allowed histories; use the linked model pages for precise guarantees. |
| Topics | [Consistency models](/technical-foundations/distributed-systems/consistency-models/) |
| Last reviewed | December 12, 2026 |

<a id="ds-cap-video"></a>

## ByteByteGo: CAP Theorem Simplified

[Open resource](https://www.youtube.com/watch?v=BHqjEjzAicA)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 10–20 min with notes (editorial estimate) |
| Prerequisites | Replication and partitions |
| Good for | Consistency models. |
| Scope | A visual introduction; pair with precise model definitions rather than treating CAP as a general choose-two product label. |
| Topics | [Consistency models](/technical-foundations/distributed-systems/consistency-models/) |
| Last reviewed | December 12, 2026 |

<a id="ds-replication"></a>

## etcd: API Guarantees

[Open resource](https://etcd.io/docs/v3.6/learning/api_guarantees/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Consistency models and replicated state |
| Good for | Replication. |
| Scope | A concrete example of ordering, durability, and consistency scope in a replicated service; guarantees are etcd-specific. |
| Topics | [Replication](/technical-foundations/distributed-systems/replication/) |
| Last reviewed | December 12, 2026 |

<a id="ds-dynamo"></a>

## Amazon: Dynamo — A Highly Available Key-value Store

[Open resource](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)

| Field | Details |
|---|---|
| Type | Research paper |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Replication and consistency |
| Good for | Quorums. |
| Scope | Select replication, versioning, quorums, and failure handling; historical Dynamo is distinct from present-day DynamoDB. |
| Topics | [Quorums](/technical-foundations/distributed-systems/quorums/) |
| Last reviewed | December 12, 2026 |

<a id="ds-raft"></a>

## Diego Ongaro and John Ousterhout: In Search of an Understandable Consensus Algorithm

[Open resource](https://raft.github.io/raft.pdf)

| Field | Details |
|---|---|
| Type | Research paper |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Quorums, replication, and failure assumptions |
| Good for | Quorums; Consensus fundamentals; Split-brain behavior. |
| Scope | Read terms, election, replication, safety, and membership changes; implementing the full protocol is optional. |
| Topics | [Quorums](/technical-foundations/distributed-systems/quorums/) · [Consensus fundamentals](/technical-foundations/distributed-systems/consensus-fundamentals/) · [Split-brain behavior](/technical-foundations/distributed-systems/split-brain-behavior/) |
| Last reviewed | December 12, 2026 |

<a id="ds-raft-video"></a>

## USENIX ATC '14: In Search of an Understandable Consensus Algorithm

[Open resource](https://www.youtube.com/watch?v=no5Im1daS-o)

| Field | Details |
|---|---|
| Type | Research conference video |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 30–45 min with notes (editorial estimate) |
| Prerequisites | Replication and quorums |
| Good for | Consensus fundamentals. |
| Scope | Conference presentation by the original research team; pair the visual explanation with the extended paper. |
| Topics | [Consensus fundamentals](/technical-foundations/distributed-systems/consensus-fundamentals/) |
| Last reviewed | December 12, 2026 |

<a id="ds-etcd-election"></a>

## etcd: Concurrency API

[Open resource](https://etcd.io/docs/v3.6/dev-guide/api_concurrency_reference_v3/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | etcd leases, consensus, and ownership |
| Good for | Leader election; Distributed coordination. |
| Scope | Study lock and election operations, leases, and returned ownership keys; resource-side protection still needs an explicit design. |
| Topics | [Leader election](/technical-foundations/distributed-systems/leader-election/) · [Distributed coordination](/technical-foundations/distributed-systems/distributed-coordination/) |
| Last reviewed | December 12, 2026 |

<a id="ds-fencing"></a>

## Martin Kleppmann: How to do distributed locking

[Open resource](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html)

| Field | Details |
|---|---|
| Type | Engineering article |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Leases, timing, and external side effects |
| Good for | Leader election; Split-brain behavior. |
| Scope | Study paused clients, stale owners, and fencing; distinguish a safety argument from product-specific configuration advice. |
| Topics | [Leader election](/technical-foundations/distributed-systems/leader-election/) · [Split-brain behavior](/technical-foundations/distributed-systems/split-brain-behavior/) |
| Last reviewed | December 12, 2026 |

<a id="ds-etcd-api"></a>

## etcd: Interacting with etcd

[Open resource](https://etcd.io/docs/v3.6/dev-guide/interacting_v3/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Distributed coordination basics |
| Good for | Distributed coordination. |
| Scope | Study transactions, revisions, watches, leases, and compacted history; verify exact server/client behavior. |
| Topics | [Distributed coordination](/technical-foundations/distributed-systems/distributed-coordination/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-delivery"></a>

## Confluent: Kafka Message Delivery Guarantees

[Open resource](https://docs.confluent.io/kafka/design/delivery-semantics.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Kafka records, offsets, and transactions |
| Good for | Delivery semantics; Offsets, checkpointing, lag, and recovery; Duplicate processing and external side effects; Transactions and exactly-once boundaries. |
| Scope | Study producer and consumer guarantees and Kafka transaction boundaries; external effects require separate protection. |
| Topics | [Delivery semantics](/technical-foundations/distributed-systems/delivery-semantics/) · [Offsets, checkpointing, lag, and recovery](/technical-foundations/distributed-systems/kafka-offsets-and-recovery/) · [Duplicate processing and external side effects](/technical-foundations/distributed-systems/kafka-external-effects/) · [Transactions and exactly-once boundaries](/technical-foundations/distributed-systems/kafka-exactly-once/) |
| Last reviewed | December 12, 2026 |

<a id="ds-rabbit-confirms"></a>

## RabbitMQ: Consumer Acknowledgements and Publisher Confirms

[Open resource](https://www.rabbitmq.com/docs/confirms)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Queue producers and consumers |
| Good for | Delivery semantics. |
| Scope | Separate publisher acceptance from consumer completion; includes redelivery, acknowledgement modes, and durability considerations. |
| Topics | [Delivery semantics](/technical-foundations/distributed-systems/delivery-semantics/) · [Queue operations](/designing-and-operating-systems/reliability-and-operations/queue-operations/) |
| Last reviewed | December 12, 2026 |

<a id="ds-idempotent"></a>

## AWS Builders' Library: Making retries safe with idempotent APIs

[Open resource](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Transactions and partial failure |
| Good for | Idempotency; Deduplication; Reconciliation; Duplicate processing and external side effects. |
| Scope | Study caller intent, stable identity, atomic outcome tracking, and duplicate requests; adapt retention to the actual replay horizon. |
| Topics | [Idempotency](/technical-foundations/distributed-systems/idempotency/) · [Deduplication](/technical-foundations/distributed-systems/deduplication/) · [Reconciliation](/technical-foundations/distributed-systems/reconciliation/) · [Duplicate processing and external side effects](/technical-foundations/distributed-systems/kafka-external-effects/) · [Retry policies](/designing-and-operating-systems/reliability-and-operations/retry-policies/) |
| Last reviewed | December 12, 2026 |

<a id="ds-outbox"></a>

## Microservices.io: Transactional Outbox

[Open resource](https://microservices.io/patterns/data/transactional-outbox.html)

| Field | Details |
|---|---|
| Type | Engineering article |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Local transactions and messaging |
| Good for | Deduplication; Transactional outbox. |
| Scope | Original pattern description covering atomic publication intent, relays, ordering, and duplicate handling. |
| Topics | [Deduplication](/technical-foundations/distributed-systems/deduplication/) · [Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/) · [Synchronous versus asynchronous workflows](/designing-and-operating-systems/high-level-system-design/synchronous-versus-asynchronous-workflows/) |
| Last reviewed | December 12, 2026 |

<a id="ds-postgres-2pc"></a>

## PostgreSQL: Two-Phase Transactions

[Open resource](https://www.postgresql.org/docs/current/two-phase.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Transactions and atomic commitment |
| Good for | Distributed transactions. |
| Scope | A concrete prepared-transaction mechanism for external transaction managers; not a recommendation to use prepared transactions for every workflow. |
| Topics | [Distributed transactions](/technical-foundations/distributed-systems/distributed-transactions/) |
| Last reviewed | December 12, 2026 |

<a id="ds-spanner"></a>

## Google Research: Spanner — Google's Globally-Distributed Database

[Open resource](https://research.google/pubs/spanner-googles-globally-distributed-database/)

| Field | Details |
|---|---|
| Type | Research paper |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Consensus and distributed transactions |
| Good for | Distributed transactions. |
| Scope | Select replication and transaction sections; distinguish this system's time and transaction assumptions from general databases. |
| Topics | [Distributed transactions](/technical-foundations/distributed-systems/distributed-transactions/) |
| Last reviewed | December 12, 2026 |

<a id="ds-saga"></a>

## Microsoft: Saga distributed transactions pattern

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Local transactions and idempotency |
| Good for | Sagas. |
| Scope | Compare orchestration/choreography, compensations, and tradeoffs; adapt product examples to business semantics. |
| Topics | [Sagas](/technical-foundations/distributed-systems/sagas/) |
| Last reviewed | December 12, 2026 |

<a id="ds-debezium-outbox"></a>

## Debezium: Outbox Event Router

[Open resource](https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | CDC and transactional outbox |
| Good for | Transactional outbox. |
| Scope | Study an outbox relay implementation, event IDs, routing, and schema choices; connector configuration is version-specific. |
| Topics | [Transactional outbox](/technical-foundations/distributed-systems/transactional-outbox/) |
| Last reviewed | December 12, 2026 |

<a id="ds-event-sourcing"></a>

## Microsoft: Event Sourcing pattern

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Domain modeling and event delivery |
| Good for | Event sourcing. |
| Scope | Study authoritative events, reconstruction, snapshots, evolution, and tradeoffs; compare with ordinary state storage. |
| Topics | [Event sourcing](/technical-foundations/distributed-systems/event-sourcing/) |
| Last reviewed | December 12, 2026 |

<a id="ds-cqrs"></a>

## Microsoft: CQRS pattern

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Domain models and consistency |
| Good for | CQRS. |
| Scope | Study separate read/write models, synchronization, and complexity; CQRS does not require physically separate stores. |
| Topics | [CQRS](/technical-foundations/distributed-systems/cqrs/) |
| Last reviewed | December 12, 2026 |

<a id="ds-flink-state"></a>

## Apache Flink: Stateful Stream Processing

[Open resource](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Streams, partitioning, and delivery semantics |
| Good for | Stream processing. |
| Scope | Study keyed state, recovery, checkpoints, and source/sink boundaries; exact support depends on connectors and version. |
| Topics | [Stream processing](/technical-foundations/distributed-systems/stream-processing/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-design"></a>

## Apache Kafka: Design

[Open resource](https://kafka.apache.org/44/design/design/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Kafka fundamentals and replication |
| Good for | Ordering guarantees; Kafka replication, acknowledgements, and durability; Per-partition versus global ordering. |
| Scope | Select log, replication, partitioning, producer/consumer, and delivery sections; match documentation to the deployed version. |
| Topics | [Ordering guarantees](/technical-foundations/distributed-systems/ordering-guarantees/) · [Kafka replication, acknowledgements, and durability](/technical-foundations/distributed-systems/kafka-durability/) · [Per-partition versus global ordering](/technical-foundations/distributed-systems/kafka-partition-ordering/) |
| Last reviewed | December 12, 2026 |

<a id="ds-reconcile"></a>

## Google SRE: Data Integrity — What You Read Is What You Wrote

[Open resource](https://sre.google/sre-book/data-integrity/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Data storage and recovery |
| Good for | Reconciliation. |
| Scope | Study end-to-end validation, integrity checks, and recovery; derive application-specific authority and repair rules. |
| Topics | [Reconciliation](/technical-foundations/distributed-systems/reconciliation/) · [Availability and durability](/designing-and-operating-systems/reliability-and-operations/availability-and-durability/) |
| Last reviewed | December 12, 2026 |

<a id="ds-overload"></a>

## AWS Builders' Library: Using load shedding to avoid overload

[Open resource](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Queues, latency, and capacity |
| Good for | Overload and backpressure. |
| Scope | Study admission, capacity signals, and overload recovery with bounded work; validate behavior under increasing offered load. |
| Topics | [Overload and backpressure](/technical-foundations/distributed-systems/overload-and-backpressure/) · [Load shedding](/designing-and-operating-systems/reliability-and-operations/load-shedding/) · [Concurrency limits](/designing-and-operating-systems/performance-and-efficiency/concurrency-limits/) |
| Last reviewed | December 12, 2026 |

<a id="ds-load-shed"></a>

## Google SRE: Handling Overload

[Open resource](https://sre.google/sre-book/handling-overload/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Service capacity and latency |
| Good for | Overload and backpressure. |
| Scope | Study resource exhaustion, load shedding, and practical capacity protection; policies depend on work priority and user impact. |
| Topics | [Overload and backpressure](/technical-foundations/distributed-systems/overload-and-backpressure/) · [Queueing fundamentals](/designing-and-operating-systems/performance-and-efficiency/queueing-fundamentals/) |
| Last reviewed | December 12, 2026 |

<a id="ds-rabbit-queues"></a>

## RabbitMQ: Queues

[Open resource](https://www.rabbitmq.com/docs/queues)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Messaging basics |
| Good for | Queues, publish–subscribe, and durable logs. |
| Scope | Study queue lifecycle, consumers, acknowledgement, and message properties; queue behavior is product- and type-specific. |
| Topics | [Queues, publish–subscribe, and durable logs](/technical-foundations/distributed-systems/messaging-patterns/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-intro"></a>

## Apache Kafka: Introduction

[Open resource](https://kafka.apache.org/intro)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Client/server and messaging basics |
| Good for | Queues, publish–subscribe, and durable logs; Kafka brokers, topics, records, and partitions; Choosing a queue, log, or direct workflow. |
| Scope | Study records, topics, partitions, consumers, and core APIs; separate the retained-log model from particular deployment settings. |
| Topics | [Queues, publish–subscribe, and durable logs](/technical-foundations/distributed-systems/messaging-patterns/) · [Kafka brokers, topics, records, and partitions](/technical-foundations/distributed-systems/kafka-fundamentals/) · [Choosing a queue, log, or direct workflow](/technical-foundations/distributed-systems/messaging-selection/) · [Queues and streams](/designing-and-operating-systems/high-level-system-design/queues-and-streams/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-video"></a>

## Confluent: Apache Kafka Fundamentals

[Open resource](https://www.youtube.com/watch?v=B5j3uNBH8X4)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 30–45 min with notes (editorial estimate) |
| Prerequisites | Messaging and event basics |
| Good for | Queues, publish–subscribe, and durable logs; Kafka brokers, topics, records, and partitions. |
| Scope | An established Kafka educator's visual overview; this older course predates current KRaft deployments, so use current docs for architecture. |
| Topics | [Queues, publish–subscribe, and durable logs](/technical-foundations/distributed-systems/messaging-patterns/) · [Kafka brokers, topics, records, and partitions](/technical-foundations/distributed-systems/kafka-fundamentals/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-producer"></a>

## Apache Kafka: Producer Configs

[Open resource](https://kafka.apache.org/44/configuration/producer-configs/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Kafka producers and delivery semantics |
| Good for | Kafka replication, acknowledgements, and durability; Kafka producers, batching, and idempotent writes; Per-partition versus global ordering; Hot partitions and throughput/latency tradeoffs. |
| Scope | Study acks, idempotence, batching, compression, in-flight requests, and timeout interactions; defaults are version-specific. |
| Topics | [Kafka replication, acknowledgements, and durability](/technical-foundations/distributed-systems/kafka-durability/) · [Kafka producers, batching, and idempotent writes](/technical-foundations/distributed-systems/kafka-producers/) · [Per-partition versus global ordering](/technical-foundations/distributed-systems/kafka-partition-ordering/) · [Hot partitions and throughput/latency tradeoffs](/technical-foundations/distributed-systems/kafka-throughput-and-backpressure/) · [Batching](/designing-and-operating-systems/performance-and-efficiency/batching/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-fast-video"></a>

## ByteByteGo: System Design — Why is Kafka fast?

[Open resource](https://www.youtube.com/watch?v=UNUz1-msbOM)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 10–20 min with notes (editorial estimate) |
| Prerequisites | Kafka log and producer basics |
| Good for | Kafka producers, batching, and idempotent writes; Hot partitions and throughput/latency tradeoffs. |
| Scope | A short visual explanation of batching and log-oriented I/O; performance claims require workload-specific measurement. |
| Topics | [Kafka producers, batching, and idempotent writes](/technical-foundations/distributed-systems/kafka-producers/) · [Hot partitions and throughput/latency tradeoffs](/technical-foundations/distributed-systems/kafka-throughput-and-backpressure/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-consumer"></a>

## Apache Kafka: Consumer Configs

[Open resource](https://kafka.apache.org/44/configuration/consumer-configs/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Kafka groups and offsets |
| Good for | Consumer groups, assignment, and rebalancing; Offsets, checkpointing, lag, and recovery; Hot partitions and throughput/latency tradeoffs. |
| Scope | Study group identity, commits, polling, isolation, and reset policies; protocol-specific options vary by client/version. |
| Topics | [Consumer groups, assignment, and rebalancing](/technical-foundations/distributed-systems/kafka-consumer-groups/) · [Offsets, checkpointing, lag, and recovery](/technical-foundations/distributed-systems/kafka-offsets-and-recovery/) · [Hot partitions and throughput/latency tradeoffs](/technical-foundations/distributed-systems/kafka-throughput-and-backpressure/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-groups"></a>

## Apache Kafka: Consumer Rebalance Protocol

[Open resource](https://kafka.apache.org/44/operations/consumer-rebalance-protocol/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Kafka groups and partition ownership |
| Good for | Consumer groups, assignment, and rebalancing. |
| Scope | Concrete current-protocol documentation; compare with the exact server/client version rather than applying new protocol behavior to old clients. |
| Topics | [Consumer groups, assignment, and rebalancing](/technical-foundations/distributed-systems/kafka-consumer-groups/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-transactions"></a>

## Apache Kafka: KafkaProducer API

[Open resource](https://kafka.apache.org/44/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Kafka producers, consumers, and local transactions |
| Good for | Transactions and exactly-once boundaries. |
| Scope | Study transactional lifecycle, sendOffsetsToTransaction, failure handling, and fencing; this link documents the 4.4 API. |
| Topics | [Transactions and exactly-once boundaries](/technical-foundations/distributed-systems/kafka-exactly-once/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-compaction"></a>

## Apache Kafka: Log Compaction

[Open resource](https://kafka.apache.org/44/design/design/#log-compaction)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Partitions, offsets, and state restoration |
| Good for | Retention, replay, compaction, and tombstones. |
| Scope | Study keyed state, compaction guarantees, and tombstone retention within the design guide. |
| Topics | [Retention, replay, compaction, and tombstones](/technical-foundations/distributed-systems/kafka-retention-and-compaction/) |
| Last reviewed | December 12, 2026 |

<a id="ds-kafka-topic-config"></a>

## Apache Kafka: Topic Configs

[Open resource](https://kafka.apache.org/44/configuration/topic-configs/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Kafka logs, replication, and recovery |
| Good for | Retention, replay, compaction, and tombstones. |
| Scope | Study retention, cleanup policies, delete retention, minimum ISR, and related limits; match settings to server version. |
| Topics | [Retention, replay, compaction, and tombstones](/technical-foundations/distributed-systems/kafka-retention-and-compaction/) |
| Last reviewed | December 12, 2026 |

<a id="ds-schema-registry"></a>

## Confluent: Schema Evolution and Compatibility

[Open resource](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Serialization and schema evolution |
| Good for | Event schemas and schema registries. |
| Scope | Study compatibility modes, transitivity, subject scope, and format differences; registry acceptance does not establish business-semantic compatibility. |
| Topics | [Event schemas and schema registries](/technical-foundations/distributed-systems/event-schemas-and-registries/) |
| Last reviewed | December 12, 2026 |

<a id="ds-flink-windows"></a>

## Apache Flink: Windows

[Open resource](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Event time and keyed state |
| Good for | Event time, windows, watermarks, and late data. |
| Scope | Study windows, triggers, allowed lateness, state cleanup, and side outputs using a selected example. |
| Topics | [Event time, windows, watermarks, and late data](/technical-foundations/distributed-systems/event-time-and-watermarks/) |
| Last reviewed | December 12, 2026 |

<a id="ds-connect-errors"></a>

## Confluent: Kafka Connect Error Handling and Dead Letter Queues

[Open resource](https://www.confluent.io/blog/kafka-connect-deep-dive-error-handling-dead-letter-queues/)

| Field | Details |
|---|---|
| Type | Engineering article |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Kafka consumption and failure handling |
| Good for | Dead-letter handling, poison records, and safe replay. |
| Scope | A Kafka Connect example of error classification, tolerance, and dead letters; these settings are not a generic consumer API. |
| Topics | [Dead-letter handling, poison records, and safe replay](/technical-foundations/distributed-systems/dead-letter-handling/) |
| Last reviewed | December 12, 2026 |

<a id="ds-rabbit-dlx"></a>

## RabbitMQ: Dead Letter Exchanges

[Open resource](https://www.rabbitmq.com/docs/dlx)

| Field | Details |
|---|---|
| Type | Documentation or technical guide |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Queues and acknowledgement semantics |
| Good for | Dead-letter handling, poison records, and safe replay. |
| Scope | Study routing, rejection/expiry, cycles, and safety limits; apply the guarantees of the actual queue type. |
| Topics | [Dead-letter handling, poison records, and safe replay](/technical-foundations/distributed-systems/dead-letter-handling/) |
| Last reviewed | December 12, 2026 |

<a id="ds-queue-choice"></a>

## AWS Compute Blog: Choosing between messaging services for serverless applications

[Open resource](https://aws.amazon.com/blogs/compute/choosing-between-messaging-services-for-serverless-applications/)

| Field | Details |
|---|---|
| Type | Engineering article |
| Cost | Free to read or watch; product hosting or optional services may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Queues, pub/sub, and application workflows |
| Good for | Choosing a queue, log, or direct workflow. |
| Scope | Compare messaging requirements through service examples; historical product details and limits need current verification. |
| Topics | [Choosing a queue, log, or direct workflow](/technical-foundations/distributed-systems/messaging-selection/) · [Queues and streams](/designing-and-operating-systems/high-level-system-design/queues-and-streams/) |
| Last reviewed | December 12, 2026 |

<a id="hro-nalsd"></a>

## Google SRE Workbook: Non-Abstract Large System Design

[Open resource](https://sre.google/workbook/non-abstract-design/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Basic services, storage, and arithmetic |
| Good for | Requirements clarification; Capacity estimation; Representative design exercises; Capacity planning. |
| Scope | Use quantitative design, concrete requirements, and failure-domain reasoning; adapt the worked example rather than memorizing it. |
| Topics | [Requirements clarification](/designing-and-operating-systems/high-level-system-design/requirements-clarification/) · [Capacity estimation](/designing-and-operating-systems/high-level-system-design/capacity-estimation/) · [Representative design exercises](/designing-and-operating-systems/high-level-system-design/representative-design-exercises/) · [Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/) |
| Last reviewed | December 12, 2026 |

<a id="hro-quality"></a>

## SEI: Reasoning About Software Quality Attributes

[Open resource](https://www.sei.cmu.edu/library/reasoning-about-software-quality-attributes/)

| Field | Details |
|---|---|
| Type | Research report or paper |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Requirements and basic architecture |
| Good for | Requirements clarification; Quality attributes. |
| Scope | Study scenario-based quality requirements and architectural reasoning through the freely available report; detailed tactics are optional. |
| Topics | [Requirements clarification](/designing-and-operating-systems/high-level-system-design/requirements-clarification/) · [Quality attributes](/designing-and-operating-systems/high-level-system-design/quality-attributes/) |
| Last reviewed | December 12, 2026 |

<a id="hro-well-architected"></a>

## AWS Well-Architected Framework

[Open resource](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Application architecture |
| Good for | Quality attributes. |
| Scope | Use the pillars as a review framework; AWS product choices and implementation examples are not universal architecture requirements. |
| Topics | [Quality attributes](/designing-and-operating-systems/high-level-system-design/quality-attributes/) |
| Last reviewed | December 12, 2026 |

<a id="hro-estimation-video"></a>

## ByteByteGo: Back-Of-The-Envelope Estimation / Capacity Planning

[Open resource](https://www.youtube.com/watch?v=UC5xf8FbdJc)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 10–25 min with notes (editorial estimate) |
| Prerequisites | Arithmetic, requests, latency, and storage |
| Good for | Capacity estimation. |
| Scope | A visual guide to workload estimation; validate production assumptions with measurements and include burst and failure cases. |
| Topics | [Capacity estimation](/designing-and-operating-systems/high-level-system-design/capacity-estimation/) |
| Last reviewed | December 12, 2026 |

<a id="hro-api-design"></a>

## Microsoft: Web API design best practices

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | HTTP and data contracts |
| Good for | APIs. |
| Scope | Study semantics, resources, errors, pagination, versioning, and long-running work; distinguish HTTP conventions from business invariants. |
| Topics | [APIs](/designing-and-operating-systems/high-level-system-design/apis/) |
| Last reviewed | December 12, 2026 |

<a id="hro-domain"></a>

## Microsoft: Domain analysis for microservices

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Business entities and application responsibilities |
| Good for | Data models; Architecture decomposition. |
| Scope | Study domains, bounded contexts, and responsibility boundaries; these modeling ideas can also inform a modular monolith. |
| Topics | [Data models](/designing-and-operating-systems/high-level-system-design/data-models/) · [Architecture decomposition](/designing-and-operating-systems/high-level-system-design/architecture-decomposition/) |
| Last reviewed | December 12, 2026 |

<a id="hro-microservice-boundaries"></a>

## Microsoft: Identify microservice boundaries

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Domain analysis and local invariants |
| Good for | Architecture decomposition. |
| Scope | Study cohesion, coupling, domain boundaries, and deployment tradeoffs; independent services are not a mandatory starting point. |
| Topics | [Architecture decomposition](/designing-and-operating-systems/high-level-system-design/architecture-decomposition/) |
| Last reviewed | December 12, 2026 |

<a id="hro-async-request"></a>

## Microsoft: Asynchronous Request-Reply pattern

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | HTTP and asynchronous work |
| Good for | Synchronous versus asynchronous workflows; Fan-out. |
| Scope | Study acceptance, status, completion, errors, and client behavior; define cancellation and idempotency separately. |
| Topics | [Synchronous versus asynchronous workflows](/designing-and-operating-systems/high-level-system-design/synchronous-versus-asynchronous-workflows/) · [Fan-out](/designing-and-operating-systems/high-level-system-design/fan-out/) |
| Last reviewed | December 12, 2026 |

<a id="hro-cache-aside"></a>

## Microsoft: Cache-Aside pattern

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Data access and caching basics |
| Good for | Caching. |
| Scope | Study cache population, invalidation, lifetime, and consistency; test concurrency and source load on misses. |
| Topics | [Caching](/designing-and-operating-systems/high-level-system-design/caching/) · [Caching](/designing-and-operating-systems/performance-and-efficiency/caching/) |
| Last reviewed | December 12, 2026 |

<a id="hro-cache-challenges"></a>

## AWS Builders' Library: Caching challenges and strategies

[Open resource](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Cache keys and distributed requests |
| Good for | Caching. |
| Scope | Study cache failure, freshness, cold starts, and dependency protection from production examples. |
| Topics | [Caching](/designing-and-operating-systems/high-level-system-design/caching/) · [Caching](/designing-and-operating-systems/performance-and-efficiency/caching/) |
| Last reviewed | December 12, 2026 |

<a id="hro-sharding-pattern"></a>

## Microsoft: Sharding pattern

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Data models and partitioning |
| Good for | Partitioning; Hot spots. |
| Scope | Study shard keys, routing, skew, movement, and query boundaries; partitioning scope depends on the store. |
| Topics | [Partitioning](/designing-and-operating-systems/high-level-system-design/partitioning/) · [Hot spots](/designing-and-operating-systems/high-level-system-design/hot-spots/) |
| Last reviewed | December 12, 2026 |

<a id="hro-load-management"></a>

## Google SRE Workbook: Managing Load

[Open resource](https://sre.google/workbook/managing-load/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Capacity, latency, and dependency graphs |
| Good for | Hot spots; Load shedding; Capacity planning. |
| Scope | Study capacity, load balancing, overload, and handling constrained resources; verify safe limits under a realistic workload. |
| Topics | [Hot spots](/designing-and-operating-systems/high-level-system-design/hot-spots/) · [Load shedding](/designing-and-operating-systems/reliability-and-operations/load-shedding/) · [Capacity planning](/designing-and-operating-systems/reliability-and-operations/capacity-planning/) · [Latency and throughput](/designing-and-operating-systems/performance-and-efficiency/latency-and-throughput/) · [Queueing fundamentals](/designing-and-operating-systems/performance-and-efficiency/queueing-fundamentals/) |
| Last reviewed | December 12, 2026 |

<a id="hro-tail-scale"></a>

## Google Research: The Tail at Scale

[Open resource](https://research.google/pubs/the-tail-at-scale/)

| Field | Details |
|---|---|
| Type | Research report or paper |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Latency distributions and parallel requests |
| Good for | Fan-out. |
| Scope | Study latency variability and fan-out; techniques such as redundant requests have extra load and side-effect constraints. |
| Topics | [Fan-out](/designing-and-operating-systems/high-level-system-design/fan-out/) · [Tail amplification](/designing-and-operating-systems/performance-and-efficiency/tail-amplification/) |
| Last reviewed | December 12, 2026 |

<a id="hro-multitenant"></a>

## Microsoft: Architectural approaches for multitenant solutions

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/overview)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Tenant identity, data models, and resource boundaries |
| Good for | Multi-tenancy. |
| Scope | Study isolation, resource sharing, identity, data, and operations; adapt vendor examples to your platform. |
| Topics | [Multi-tenancy](/designing-and-operating-systems/high-level-system-design/multi-tenancy/) |
| Last reviewed | December 12, 2026 |

<a id="hro-dr-cloud"></a>

## AWS: Disaster Recovery of Workloads on AWS

[Open resource](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Replication, backups, and recovery objectives |
| Good for | Geographic distribution; Disaster recovery; Recovery objectives. |
| Scope | Compare recovery strategies, objectives, dependencies, and exercises; AWS-specific mechanisms illustrate broader patterns. |
| Topics | [Geographic distribution](/designing-and-operating-systems/high-level-system-design/geographic-distribution/) · [Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/) · [Recovery objectives](/designing-and-operating-systems/reliability-and-operations/recovery-objectives/) |
| Last reviewed | December 12, 2026 |

<a id="hro-geo-pattern"></a>

## Microsoft: Geode pattern

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/patterns/geodes)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Regional routing and replication |
| Good for | Geographic distribution. |
| Scope | Study geographic service deployment and local data access; active-active behavior still needs explicit consistency and conflict rules. |
| Topics | [Geographic distribution](/designing-and-operating-systems/high-level-system-design/geographic-distribution/) |
| Last reviewed | December 12, 2026 |

<a id="hro-risk-analysis"></a>

## Microsoft: Failure mode analysis

[Open resource](https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Dependency graphs and critical user journeys |
| Good for | Failure analysis. |
| Scope | Study structured failure discovery, impact, mitigations, and review; validate the most consequential assumptions with controlled tests. |
| Topics | [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/) |
| Last reviewed | December 12, 2026 |

<a id="hro-reliable-product"></a>

## AWS Well-Architected: Reliability Pillar

[Open resource](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Service objectives and application architecture |
| Good for | Failure analysis; Availability and durability; Disaster recovery. |
| Scope | Study foundations, change management, and failure management; AWS implementations illustrate broader reliability requirements. |
| Topics | [Failure analysis](/designing-and-operating-systems/high-level-system-design/failure-analysis/) · [Availability and durability](/designing-and-operating-systems/reliability-and-operations/availability-and-durability/) · [Disaster recovery](/designing-and-operating-systems/reliability-and-operations/disaster-recovery/) |
| Last reviewed | December 12, 2026 |

<a id="hro-cost-framework"></a>

## AWS Well-Architected: Cost Optimization Pillar

[Open resource](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Workload capacity and cloud resource types |
| Good for | Cost analysis. |
| Scope | Study cost ownership, resource usage, pricing models, and optimization; use current regional prices for numerical estimates. |
| Topics | [Cost analysis](/designing-and-operating-systems/high-level-system-design/cost-analysis/) · [Cost attribution](/designing-and-operating-systems/performance-and-efficiency/cost-attribution/) · [Performance-versus-cost tradeoffs](/designing-and-operating-systems/performance-and-efficiency/performance-versus-cost-tradeoffs/) · [Build-versus-buy and platform operating cost](/designing-and-operating-systems/delivery-testing-and-platform/platform-build-versus-buy/) |
| Last reviewed | December 12, 2026 |

<a id="hro-evolution"></a>

## Martin Fowler: Monolith First

[Open resource](https://martinfowler.com/bliki/MonolithFirst.html)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Modularity and deployment boundaries |
| Good for | Architecture evolution. |
| Scope | An architectural perspective on starting simple and learning boundaries; evaluate its assumptions rather than treating it as a universal rule. |
| Topics | [Architecture evolution](/designing-and-operating-systems/high-level-system-design/architecture-evolution/) |
| Last reviewed | December 12, 2026 |

<a id="hro-strangler"></a>

## Microsoft: Strangler Fig pattern

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Interfaces, data ownership, and migration |
| Good for | Architecture evolution; Migration planning. |
| Scope | Study incremental replacement, routing, and transition risks; data convergence and rollback need explicit plans. |
| Topics | [Architecture evolution](/designing-and-operating-systems/high-level-system-design/architecture-evolution/) · [Migration planning](/designing-and-operating-systems/high-level-system-design/migration-planning/) |
| Last reviewed | December 12, 2026 |

<a id="hro-canary"></a>

## Google SRE Workbook: Canarying Releases

[Open resource](https://sre.google/workbook/canarying-releases/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Service metrics and deployment behavior |
| Good for | Migration planning; Mitigation. |
| Scope | Study staged exposure, comparison signals, and release decisions; rollback safety also depends on state and schema compatibility. |
| Topics | [Migration planning](/designing-and-operating-systems/high-level-system-design/migration-planning/) · [Mitigation](/designing-and-operating-systems/reliability-and-operations/mitigation/) · [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/) |
| Last reviewed | December 12, 2026 |

<a id="hro-adr"></a>

## Michael Nygard: Documenting Architecture Decisions

[Open resource](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Architecture tradeoffs |
| Good for | Tradeoff communication. |
| Scope | Original short decision-record guidance; capture context, alternatives, consequences, and evolving status. |
| Topics | [Tradeoff communication](/designing-and-operating-systems/high-level-system-design/tradeoff-communication/) · [Choosing libraries, gateways, or a mesh](/designing-and-operating-systems/delivery-testing-and-platform/connectivity-selection/) · [Build-versus-buy and platform operating cost](/designing-and-operating-systems/delivery-testing-and-platform/platform-build-versus-buy/) |
| Last reviewed | December 12, 2026 |

<a id="hro-c4"></a>

## C4 model: Diagrams

[Open resource](https://c4model.com/diagrams)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Components, interfaces, and system boundaries |
| Good for | Tradeoff communication. |
| Scope | Choose context/container/component views for the audience; do not confuse a C4 container with an operating-system container. |
| Topics | [Tradeoff communication](/designing-and-operating-systems/high-level-system-design/tradeoff-communication/) |
| Last reviewed | December 12, 2026 |

<a id="hro-design-video"></a>

## ByteByteGo: 8 Most Important System Design Concepts You Should Know

[Open resource](https://www.youtube.com/watch?v=BTjxUS_PylA)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 10–25 min with notes (editorial estimate) |
| Prerequisites | Networking, storage, and architecture basics |
| Good for | Representative design exercises. |
| Scope | A compact visual refresher on common design building blocks; practice requirements and failure reasoning beyond the component overview. |
| Topics | [Representative design exercises](/designing-and-operating-systems/high-level-system-design/representative-design-exercises/) |
| Last reviewed | December 12, 2026 |

<a id="hro-slos"></a>

## Google SRE Workbook: Implementing SLOs

[Open resource](https://sre.google/workbook/implementing-slos/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Service behavior and basic measurement |
| Good for | SLIs, SLOs, and SLAs. |
| Scope | Study user-centered indicators, objectives, windows, and adoption; specify eligible events and measurement implementation clearly. |
| Topics | [SLIs, SLOs, and SLAs](/designing-and-operating-systems/reliability-and-operations/slis-slos-and-slas/) |
| Last reviewed | December 12, 2026 |

<a id="hro-slo-video"></a>

## Google Cloud Tech: SLIs, SLOs, SLAs, oh my!

[Open resource](https://www.youtube.com/watch?v=tEylFyxbDLE)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 10–25 min with notes (editorial estimate) |
| Prerequisites | Service availability and ratios |
| Good for | SLIs, SLOs, and SLAs. |
| Scope | A visual introduction from SRE practitioners; use the workbook to write precise indicator and objective definitions. |
| Topics | [SLIs, SLOs, and SLAs](/designing-and-operating-systems/reliability-and-operations/slis-slos-and-slas/) |
| Last reviewed | December 12, 2026 |

<a id="hro-budget-policy"></a>

## Google SRE Workbook: Example Error Budget Policy

[Open resource](https://sre.google/workbook/error-budget-policy/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | SLIs, SLOs, and release ownership |
| Good for | Error budgets. |
| Scope | Study a concrete reliability decision policy; adapt thresholds, ownership, exceptions, and reset behavior to the service. |
| Topics | [Error budgets](/designing-and-operating-systems/reliability-and-operations/error-budgets/) |
| Last reviewed | December 12, 2026 |

<a id="hro-slo-alerts"></a>

## Google SRE Workbook: Alerting on SLOs

[Open resource](https://sre.google/workbook/alerting-on-slos/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | SLIs, budgets, and monitoring |
| Good for | Error budgets; Alert quality. |
| Scope | Study burn rates, precision, detection time, and multiwindow alerting; account for low traffic and missing data. |
| Topics | [Error budgets](/designing-and-operating-systems/reliability-and-operations/error-budgets/) · [Alert quality](/designing-and-operating-systems/reliability-and-operations/alert-quality/) |
| Last reviewed | December 12, 2026 |

<a id="hro-otel-primer"></a>

## OpenTelemetry: Observability primer

[Open resource](https://opentelemetry.io/docs/concepts/observability-primer/)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Application requests and diagnostic evidence |
| Good for | Observability. |
| Scope | Study observability concepts and signal roles; instrumentation must still be designed around concrete questions. |
| Topics | [Observability](/designing-and-operating-systems/reliability-and-operations/observability/) · [Dependency isolation, telemetry, and cross-service debugging](/designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging/) |
| Last reviewed | December 12, 2026 |

<a id="hro-sre-monitoring"></a>

## Google SRE Workbook: Monitoring

[Open resource](https://sre.google/workbook/monitoring/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Metrics and service objectives |
| Good for | Observability. |
| Scope | Study monitoring goals, signals, and practical telemetry design; adapt the examples to the service's failure modes. |
| Topics | [Observability](/designing-and-operating-systems/reliability-and-operations/observability/) |
| Last reviewed | December 12, 2026 |

<a id="hro-otel-signals"></a>

## OpenTelemetry: Signals

[Open resource](https://opentelemetry.io/docs/concepts/signals/)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Requests, events, and asynchronous work |
| Good for | Metrics, logs, and traces. |
| Scope | Study traces, metrics, logs, context, and links to signal-specific concepts; SDK support and defaults vary. |
| Topics | [Metrics, logs, and traces](/designing-and-operating-systems/reliability-and-operations/metrics-logs-and-traces/) |
| Last reviewed | December 12, 2026 |

<a id="hro-prom-histograms"></a>

## Prometheus: Histograms and summaries

[Open resource](https://prometheus.io/docs/practices/histograms/)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Metrics, rates, and percentiles |
| Good for | Metrics, logs, and traces. |
| Scope | Study latency distributions, aggregation, and quantile limits; distinguish classic and native histogram behavior where applicable. |
| Topics | [Metrics, logs, and traces](/designing-and-operating-systems/reliability-and-operations/metrics-logs-and-traces/) · [Percentiles](/designing-and-operating-systems/performance-and-efficiency/percentiles/) |
| Last reviewed | December 12, 2026 |

<a id="hro-prom-alerting"></a>

## Prometheus: Alerting overview

[Open resource](https://prometheus.io/docs/alerting/latest/overview/)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Metric queries and alert conditions |
| Good for | Alert quality. |
| Scope | Study alert rules, routing, grouping, and notification behavior; test delivery and no-data conditions end to end. |
| Topics | [Alert quality](/designing-and-operating-systems/reliability-and-operations/alert-quality/) |
| Last reviewed | December 12, 2026 |

<a id="hro-prom-practices"></a>

## Prometheus: Instrumentation best practices

[Open resource](https://prometheus.io/docs/practices/instrumentation/)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Metrics and labeled time series |
| Good for | Telemetry cardinality. |
| Scope | Study metric choice, naming, labels, and cardinality; retain needed detail through appropriate other signals. |
| Topics | [Telemetry cardinality](/designing-and-operating-systems/reliability-and-operations/telemetry-cardinality/) |
| Last reviewed | December 12, 2026 |

<a id="hro-otel-limits"></a>

## OpenTelemetry: Metrics SDK cardinality limits

[Open resource](https://opentelemetry.io/docs/specs/otel/metrics/sdk/)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Metric labels and SDK aggregation |
| Good for | Telemetry cardinality. |
| Scope | Read cardinality limits and aggregation behavior selectively; implementation support depends on the SDK and version. |
| Topics | [Telemetry cardinality](/designing-and-operating-systems/reliability-and-operations/telemetry-cardinality/) |
| Last reviewed | December 12, 2026 |

<a id="hro-incident"></a>

## Google SRE Workbook: Incident Response

[Open resource](https://sre.google/workbook/incident-response/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Production symptoms and on-call response |
| Good for | Incident response; Runbooks. |
| Scope | Study coordination, roles, communication, and learning from exercises; adapt severity and authority to the organization. |
| Topics | [Incident response](/designing-and-operating-systems/reliability-and-operations/incident-response/) · [Runbooks](/designing-and-operating-systems/reliability-and-operations/runbooks/) · [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/) |
| Last reviewed | December 12, 2026 |

<a id="hro-sre-emergencies"></a>

## Google SRE: Emergency Response

[Open resource](https://sre.google/sre-book/emergency-response/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Service architecture and incident roles |
| Good for | Incident response; Mitigation. |
| Scope | Study mitigating impact, preparing for emergencies, and recovery; verify procedures in an isolated drill. |
| Topics | [Incident response](/designing-and-operating-systems/reliability-and-operations/incident-response/) · [Mitigation](/designing-and-operating-systems/reliability-and-operations/mitigation/) |
| Last reviewed | December 12, 2026 |

<a id="hro-postmortem"></a>

## Google SRE: Postmortem Culture — Learning from Failure

[Open resource](https://sre.google/sre-book/postmortem-culture/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Incident timelines and causal reasoning |
| Good for | Root-cause analysis; Postmortems. |
| Scope | Study incident learning, evidence, and owned actions; investigate contributing conditions rather than assigning personal blame. |
| Topics | [Root-cause analysis](/designing-and-operating-systems/reliability-and-operations/root-cause-analysis/) · [Postmortems](/designing-and-operating-systems/reliability-and-operations/postmortems/) |
| Last reviewed | December 12, 2026 |

<a id="hro-troubleshooting"></a>

## Google SRE: Effective Troubleshooting

[Open resource](https://sre.google/sre-book/effective-troubleshooting/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | System behavior, telemetry, and debugging |
| Good for | Root-cause analysis. |
| Scope | Study hypothesis-driven diagnosis and evidence; distinguish correlated changes from established causes. |
| Topics | [Root-cause analysis](/designing-and-operating-systems/reliability-and-operations/root-cause-analysis/) · [Dependency isolation, telemetry, and cross-service debugging](/designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging/) |
| Last reviewed | December 12, 2026 |

<a id="hro-postmortem-culture"></a>

## Google SRE Workbook: Postmortem Culture — Learning from Failure

[Open resource](https://sre.google/workbook/postmortem-culture/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Incident response and improvement ownership |
| Good for | Postmortems. |
| Scope | Study practical postmortem adoption and follow-through; success requires validated actions rather than document count. |
| Topics | [Postmortems](/designing-and-operating-systems/reliability-and-operations/postmortems/) |
| Last reviewed | December 12, 2026 |

<a id="hro-breaker"></a>

## Microsoft: Circuit Breaker pattern

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Timeouts, retries, and dependency calls |
| Good for | Circuit breakers. |
| Scope | Study states, thresholds, probes, and fallback risks; choose scope and recovery behavior from failure evidence. |
| Topics | [Circuit breakers](/designing-and-operating-systems/reliability-and-operations/circuit-breakers/) |
| Last reviewed | December 12, 2026 |

<a id="hro-fallback"></a>

## AWS Builders' Library: Avoiding fallback in distributed systems

[Open resource](https://aws.amazon.com/builders-library/avoiding-fallback-in-distributed-systems/)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Dependencies, capacity, and partial failure |
| Good for | Circuit breakers. |
| Scope | Study how fallback can amplify load and introduce new failure paths; evaluate semantic safety and tested alternatives. |
| Topics | [Circuit breakers](/designing-and-operating-systems/reliability-and-operations/circuit-breakers/) |
| Last reviewed | December 12, 2026 |

<a id="hro-bulkhead"></a>

## Microsoft: Bulkhead pattern

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Resource pools and service dependencies |
| Good for | Bulkheads. |
| Scope | Study resource isolation, containment, and utilization tradeoffs; verify shared downstream limits. |
| Topics | [Bulkheads](/designing-and-operating-systems/reliability-and-operations/bulkheads/) · [Concurrency limits](/designing-and-operating-systems/performance-and-efficiency/concurrency-limits/) · [Dependency isolation, telemetry, and cross-service debugging](/designing-and-operating-systems/delivery-testing-and-platform/dependency-debugging/) |
| Last reviewed | December 12, 2026 |

<a id="hro-cells"></a>

## AWS: Reducing the Scope of Impact with Cell-Based Architecture

[Open resource](https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Partitioning and operational ownership |
| Good for | Bulkheads. |
| Scope | Study cell boundaries, routing, blast radius, and limits; shared dependencies can undermine apparent isolation. |
| Topics | [Bulkheads](/designing-and-operating-systems/reliability-and-operations/bulkheads/) |
| Last reviewed | December 12, 2026 |

<a id="hro-queue-backlog"></a>

## AWS Builders' Library: Avoiding insurmountable queue backlogs

[Open resource](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Queues, task duration, and downstream capacity |
| Good for | Queue operations. |
| Scope | Study backlog growth, recovery rates, work age, and protective limits; queue depth alone is insufficient. |
| Topics | [Queue operations](/designing-and-operating-systems/reliability-and-operations/queue-operations/) |
| Last reviewed | December 12, 2026 |

<a id="hro-recovery-goals"></a>

## AWS Well-Architected: Define recovery objectives for downtime and data loss

[Open resource](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Backups, replication, and business criticality |
| Good for | Recovery objectives. |
| Scope | Study independent RPO/RTO targets and scenario-specific scope; targets need measured recovery evidence. |
| Topics | [Recovery objectives](/designing-and-operating-systems/reliability-and-operations/recovery-objectives/) |
| Last reviewed | December 12, 2026 |

<a id="hro-dr-test"></a>

## AWS Well-Architected: Test disaster recovery implementation

[Open resource](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp03.html)

| Field | Details |
|---|---|
| Type | Documentation or original technical article |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Recovery objectives and restore procedures |
| Good for | Restore testing. |
| Scope | Study recovery exercises, validation, and documentation; test dependencies and business state rather than only infrastructure. |
| Topics | [Restore testing](/designing-and-operating-systems/reliability-and-operations/restore-testing/) |
| Last reviewed | December 12, 2026 |

<a id="hro-oncall"></a>

## Google SRE Workbook: On-Call

[Open resource](https://sre.google/workbook/on-call/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Service ownership and incident response |
| Good for | Runbooks. |
| Scope | Study sustainable response, preparation, and operational knowledge; adapt coverage to organization and service needs. |
| Topics | [Runbooks](/designing-and-operating-systems/reliability-and-operations/runbooks/) |
| Last reviewed | December 12, 2026 |

<a id="hro-engagement"></a>

## Google SRE Workbook: SRE Engagement Model

[Open resource](https://sre.google/workbook/engagement-model/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Service ownership and production readiness |
| Good for | Operational ownership. |
| Scope | Study responsibility, readiness, collaboration, and engagement boundaries; no specific organization structure is required. |
| Topics | [Operational ownership](/designing-and-operating-systems/reliability-and-operations/operational-ownership/) · [Ownership boundaries and support responsibilities](/designing-and-operating-systems/delivery-testing-and-platform/platform-ownership/) |
| Last reviewed | December 12, 2026 |

<a id="hro-toil"></a>

## Google SRE Workbook: Eliminating Toil

[Open resource](https://sre.google/workbook/eliminating-toil/)

| Field | Details |
|---|---|
| Type | Free online book chapter |
| Cost | Free to read or watch; optional products or hosting can have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Operational workflows and on-call work |
| Good for | Operational ownership. |
| Scope | Study identifying recurring operational work and removing it safely; automation needs bounds, evidence, and ownership. |
| Topics | [Operational ownership](/designing-and-operating-systems/reliability-and-operations/operational-ownership/) · [Ownership boundaries and support responsibilities](/designing-and-operating-systems/delivery-testing-and-platform/platform-ownership/) |
| Last reviewed | December 12, 2026 |

<a id="pse-latency-video"></a>

## ByteByteGo: Latency Numbers Programmer Should Know

[Open resource](https://www.youtube.com/watch?v=FqR5vESuKe0)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 10–25 min with notes (editorial estimate) |
| Prerequisites | Basic CPU, memory, network, and storage |
| Good for | Latency and throughput. |
| Scope | A visual introduction to latency scales; historical example numbers are orders of magnitude, not universal current measurements. |
| Topics | [Latency and throughput](/designing-and-operating-systems/performance-and-efficiency/latency-and-throughput/) |
| Last reviewed | December 12, 2026 |

<a id="pse-hdr"></a>

## HdrHistogram: High Dynamic Range Histogram

[Open resource](https://github.com/HdrHistogram/HdrHistogram)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Latency samples and load-generation models |
| Good for | Percentiles. |
| Scope | Study latency recording, distribution precision, and coordinated-omission discussion; measurement design still determines what is observed. |
| Topics | [Percentiles](/designing-and-operating-systems/performance-and-efficiency/percentiles/) |
| Last reviewed | December 12, 2026 |

<a id="pse-use"></a>

## Brendan Gregg: The USE Method

[Open resource](https://www.brendangregg.com/usemethod.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Operating-system resources |
| Good for | Utilization and saturation; Bottleneck analysis. |
| Scope | Apply utilization, saturation, and errors to a resource inventory; interpret each counter's units and denominator. |
| Topics | [Utilization and saturation](/designing-and-operating-systems/performance-and-efficiency/utilization-and-saturation/) · [Bottleneck analysis](/designing-and-operating-systems/performance-and-efficiency/bottleneck-analysis/) |
| Last reviewed | December 12, 2026 |

<a id="pse-systems-video"></a>

## USENIX LISA 2019: Linux Systems Performance — Brendan Gregg

[Open resource](https://www.youtube.com/watch?v=fhBHvsi0Ql0)

| Field | Details |
|---|---|
| Type | Conference tutorial video |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 30–60 min for selected segments (editorial estimate) |
| Prerequisites | Linux processes, CPU, memory, and I/O |
| Good for | Utilization and saturation. |
| Scope | Original conference tutorial on methods, tools, profiling, and tuning; commands and kernel/tool details may have changed. |
| Topics | [Utilization and saturation](/designing-and-operating-systems/performance-and-efficiency/utilization-and-saturation/) |
| Last reviewed | December 12, 2026 |

<a id="pse-methodology"></a>

## Brendan Gregg: Performance Analysis Methodology

[Open resource](https://www.brendangregg.com/methodology.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Resource measurements and profiling |
| Good for | Bottleneck analysis. |
| Scope | Compare systematic analysis methods and anti-methods; use a specific symptom, boundary, and falsifiable hypothesis. |
| Topics | [Bottleneck analysis](/designing-and-operating-systems/performance-and-efficiency/bottleneck-analysis/) |
| Last reviewed | December 12, 2026 |

<a id="pse-k6-workloads"></a>

## Grafana k6: Open and closed models

[Open resource](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Concurrency and latency |
| Good for | Load and stress testing. |
| Scope | Study arrival-rate versus virtual-user workload behavior and coordinated omission; verify generator capacity separately. |
| Topics | [Load and stress testing](/designing-and-operating-systems/performance-and-efficiency/load-and-stress-testing/) |
| Last reviewed | December 12, 2026 |

<a id="pse-k6-testing"></a>

## Grafana k6: Load testing

[Open resource](https://grafana.com/docs/k6/latest/testing-guides/test-types/load-testing/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Service objectives and traffic models |
| Good for | Load and stress testing. |
| Scope | Study test goals, workload, and expected-load measurement; use related stress/spike/soak guides for failure scenarios. |
| Topics | [Load and stress testing](/designing-and-operating-systems/performance-and-efficiency/load-and-stress-testing/) |
| Last reviewed | December 12, 2026 |

<a id="pse-jmh"></a>

## OpenJDK: Java Microbenchmark Harness

[Open resource](https://openjdk.org/projects/code-tools/jmh/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Java runtime behavior and basic benchmarking |
| Good for | Benchmarking. |
| Scope | Use the maintained harness and linked samples for warmup, compiler effects, and parameters; end-to-end validation remains necessary. |
| Topics | [Benchmarking](/designing-and-operating-systems/performance-and-efficiency/benchmarking/) |
| Last reviewed | December 12, 2026 |

<a id="pse-benchmark-method"></a>

## Brendan Gregg: Active Benchmarking

[Open resource](https://www.brendangregg.com/activebenchmarking.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Benchmark workloads and system metrics |
| Good for | Benchmarking. |
| Scope | Study observing a benchmark while it runs to identify its actual bottleneck and limitations. |
| Topics | [Benchmarking](/designing-and-operating-systems/performance-and-efficiency/benchmarking/) |
| Last reviewed | December 12, 2026 |

<a id="pse-flamegraphs"></a>

## Brendan Gregg: Flame Graphs

[Open resource](https://www.brendangregg.com/flamegraphs.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Sampling profiles and call stacks |
| Good for | Profiling. |
| Scope | Study stack aggregation and event-dependent interpretation; widths are not a timeline. |
| Topics | [Profiling](/designing-and-operating-systems/performance-and-efficiency/profiling/) |
| Last reviewed | December 12, 2026 |

<a id="pse-jfr"></a>

## OpenJDK: JDK Flight Recorder

[Open resource](https://openjdk.org/jeps/328)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Java runtime events, threads, and allocation |
| Good for | Profiling; Memory efficiency. |
| Scope | Read the design and event-recording model; use the installed JDK's tooling documentation for current commands and event support. |
| Topics | [Profiling](/designing-and-operating-systems/performance-and-efficiency/profiling/) · [Memory efficiency](/designing-and-operating-systems/performance-and-efficiency/memory-efficiency/) |
| Last reviewed | December 12, 2026 |

<a id="pse-batch-pattern"></a>

## Amazon DynamoDB: BatchWriteItem API

[Open resource](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Batching and idempotent writes |
| Good for | Batching. |
| Scope | A concrete batch-write contract with limits and unprocessed items; a batch is not a transaction and API behavior is product-specific. |
| Topics | [Batching](/designing-and-operating-systems/performance-and-efficiency/batching/) |
| Last reviewed | December 12, 2026 |

<a id="pse-memory-doc"></a>

## Node.js: Understanding and Tuning Memory

[Open resource](https://nodejs.org/en/learn/diagnostics/memory/understanding-and-tuning-memory)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Virtual memory, processes, and allocation |
| Good for | Memory efficiency. |
| Scope | A concrete runtime example of heap, resident memory, allocation, garbage collection, and diagnostics; configuration and collection behavior depend on Node.js/V8 version. |
| Topics | [Memory efficiency](/designing-and-operating-systems/performance-and-efficiency/memory-efficiency/) |
| Last reviewed | December 12, 2026 |

<a id="pse-allocation"></a>

## FinOps Foundation: Allocation

[Open resource](https://framework.finops.org/framework/capabilities/allocation/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Cloud resource usage and billing |
| Good for | Cost attribution. |
| Scope | Study direct/shared costs, attribution rules, and accountability; allocation is partly policy rather than direct measurement. |
| Topics | [Cost attribution](/designing-and-operating-systems/performance-and-efficiency/cost-attribution/) |
| Last reviewed | December 12, 2026 |

<a id="pse-perf-pillar"></a>

## AWS Well-Architected: Performance Efficiency Pillar

[Open resource](https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/welcome.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Performance measurement and system architecture |
| Good for | Performance-versus-cost tradeoffs. |
| Scope | Study selecting, measuring, and evolving resources for a workload; product examples are not universal prescriptions. |
| Topics | [Performance-versus-cost tradeoffs](/designing-and-operating-systems/performance-and-efficiency/performance-versus-cost-tradeoffs/) |
| Last reviewed | December 12, 2026 |

<a id="pse-threat"></a>

## OWASP: Threat Modeling Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | System boundaries and data flows |
| Good for | Threat modeling. |
| Scope | Study assets, data flows, threats, controls, and continuous review; tailor the method to the workload. |
| Topics | [Threat modeling](/designing-and-operating-systems/security-privacy-and-trust/threat-modeling/) |
| Last reviewed | December 12, 2026 |

<a id="pse-threat-manifesto"></a>

## Threat Modeling Manifesto

[Open resource](https://www.threatmodelingmanifesto.org/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Design review and security risks |
| Good for | Threat modeling. |
| Scope | A concise set of values and principles for useful, collaborative threat modeling; not a complete assessment checklist. |
| Topics | [Threat modeling](/designing-and-operating-systems/security-privacy-and-trust/threat-modeling/) |
| Last reviewed | December 12, 2026 |

<a id="pse-authentication"></a>

## NIST SP 800-63B-4: Authentication and Authenticator Management

[Open resource](https://pages.nist.gov/800-63-4/sp800-63b.html)

| Field | Details |
|---|---|
| Type | Standard, framework, or specification |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Identity, TLS, and sessions |
| Good for | Authentication. |
| Scope | Study authenticator lifecycle, phishing resistance, recovery, and assurance; normative applicability depends on the organization's requirements. |
| Topics | [Authentication](/designing-and-operating-systems/security-privacy-and-trust/authentication/) |
| Last reviewed | December 12, 2026 |

<a id="pse-password-storage"></a>

## OWASP: Password Storage Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Password verification and credential lifecycle |
| Good for | Authentication. |
| Scope | Use current password-hashing guidance and migration considerations; choose parameters using the security and performance context. |
| Topics | [Authentication](/designing-and-operating-systems/security-privacy-and-trust/authentication/) |
| Last reviewed | December 12, 2026 |

<a id="pse-authorization"></a>

## OWASP: Authorization Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Identity and resource ownership |
| Good for | Authorization; Tenant isolation. |
| Scope | Study deny-by-default enforcement, object checks, policy models, and testing across every entry point. |
| Topics | [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) · [Tenant isolation](/designing-and-operating-systems/security-privacy-and-trust/tenant-isolation/) |
| Last reviewed | December 12, 2026 |

<a id="pse-api-security"></a>

## OWASP API Security Top 10

[Open resource](https://owasp.org/www-project-api-security/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | APIs, authentication, and authorization |
| Good for | Authorization. |
| Scope | Use the current project guidance to identify API risk classes; a top-ten list is not a complete verification standard. |
| Topics | [Authorization](/designing-and-operating-systems/security-privacy-and-trust/authorization/) |
| Last reviewed | December 12, 2026 |

<a id="pse-federation"></a>

## NIST SP 800-63C-4: Federation and Assertions

[Open resource](https://pages.nist.gov/800-63-4/sp800-63c.html)

| Field | Details |
|---|---|
| Type | Standard, framework, or specification |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Authentication and identity providers |
| Good for | Identity federation. |
| Scope | Study relying-party trust, assertions, identity mapping, and lifecycle; apply relevant assurance requirements deliberately. |
| Topics | [Identity federation](/designing-and-operating-systems/security-privacy-and-trust/identity-federation/) |
| Last reviewed | December 12, 2026 |

<a id="pse-oidc"></a>

## OpenID Connect Core 1.0

[Open resource](https://openid.net/specs/openid-connect-core-1_0.html)

| Field | Details |
|---|---|
| Type | Standard, framework, or specification |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | OAuth roles, redirects, and token concepts |
| Good for | Identity federation; OAuth and OIDC concepts. |
| Scope | Read roles, code flow, token validation, claims, and security considerations selectively; use maintained protocol libraries. |
| Topics | [Identity federation](/designing-and-operating-systems/security-privacy-and-trust/identity-federation/) · [OAuth and OIDC concepts](/designing-and-operating-systems/security-privacy-and-trust/oauth-oidc-concepts/) |
| Last reviewed | December 12, 2026 |

<a id="pse-oauth-bcp"></a>

## RFC 9700: Best Current Practice for OAuth 2.0 Security

[Open resource](https://www.rfc-editor.org/rfc/rfc9700)

| Field | Details |
|---|---|
| Type | Standard, framework, or specification |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | OAuth authorization roles and HTTP redirects |
| Good for | OAuth and OIDC concepts. |
| Scope | Study current threat mitigations, secure flows, PKCE, redirect protection, and token handling; pair with OIDC for authentication. |
| Topics | [OAuth and OIDC concepts](/designing-and-operating-systems/security-privacy-and-trust/oauth-oidc-concepts/) |
| Last reviewed | December 12, 2026 |

<a id="pse-oauth-video"></a>

## ByteByteGo: OAuth 2 Explained In Simple Terms

[Open resource](https://www.youtube.com/watch?v=ZV5yTm4pT8g)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 10–25 min with notes (editorial estimate) |
| Prerequisites | Client/server requests and identity |
| Good for | OAuth and OIDC concepts. |
| Scope | A visual introduction to delegated access; the older overview is not complete current flow guidance, so use RFC 9700 and OIDC for implementation. |
| Topics | [OAuth and OIDC concepts](/designing-and-operating-systems/security-privacy-and-trust/oauth-oidc-concepts/) |
| Last reviewed | December 12, 2026 |

<a id="pse-least-privilege"></a>

## AWS IAM: Security best practices

[Open resource](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Identity, policies, and resource access |
| Good for | Least privilege. |
| Scope | Study least privilege, temporary credentials, roles, and permission review in a concrete identity platform. |
| Topics | [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/) |
| Last reviewed | December 12, 2026 |

<a id="pse-zero-trust"></a>

## NIST SP 800-207: Zero Trust Architecture

[Open resource](https://csrc.nist.gov/pubs/sp/800/207/final)

| Field | Details |
|---|---|
| Type | Standard, framework, or specification |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Identity, network boundaries, and policy enforcement |
| Good for | Least privilege. |
| Scope | Study explicit trust evaluation and resource-focused access; a product label does not establish zero-trust properties. |
| Topics | [Least privilege](/designing-and-operating-systems/security-privacy-and-trust/least-privilege/) |
| Last reviewed | December 12, 2026 |

<a id="pse-multitenant-security"></a>

## OWASP: Multi-Tenant Application Security Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Authorization and multitenant architecture |
| Good for | Tenant isolation. |
| Scope | Study tenant context, data boundaries, shared infrastructure, and test coverage across indirect paths. |
| Topics | [Tenant isolation](/designing-and-operating-systems/security-privacy-and-trust/tenant-isolation/) |
| Last reviewed | December 12, 2026 |

<a id="pse-secrets"></a>

## OWASP: Secrets Management Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Workload identity and deployment lifecycle |
| Good for | Secrets. |
| Scope | Study creation, delivery, access, rotation, revocation, and detection of exposed secrets. |
| Topics | [Secrets](/designing-and-operating-systems/security-privacy-and-trust/secrets/) |
| Last reviewed | December 12, 2026 |

<a id="pse-crypto-storage"></a>

## OWASP: Cryptographic Storage Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Confidentiality, integrity, and key access |
| Good for | Encryption and key management. |
| Scope | Study threat-driven storage protection and library/service selection; do not implement custom cryptographic primitives. |
| Topics | [Encryption and key management](/designing-and-operating-systems/security-privacy-and-trust/encryption-and-key-management/) |
| Last reviewed | December 12, 2026 |

<a id="pse-key-management"></a>

## OWASP: Key Management Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Encryption and identity boundaries |
| Good for | Encryption and key management. |
| Scope | Study generation, custody, use, rotation, destruction, and recovery as a lifecycle. |
| Topics | [Encryption and key management](/designing-and-operating-systems/security-privacy-and-trust/encryption-and-key-management/) |
| Last reviewed | December 12, 2026 |

<a id="pse-validation"></a>

## OWASP: Input Validation Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Input formats and application invariants |
| Good for | Input validation. |
| Scope | Study syntactic/semantic rules, canonicalization, and bounds; validation complements authorization and context-specific safe APIs. |
| Topics | [Input validation](/designing-and-operating-systems/security-privacy-and-trust/input-validation/) |
| Last reviewed | December 12, 2026 |

<a id="pse-sql-injection"></a>

## OWASP: SQL Injection Prevention Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | SQL and trusted/untrusted data |
| Good for | Injection. |
| Scope | Study bound parameters, safe dynamic structure, and least privilege; verify actual use of ORM and query APIs. |
| Topics | [Injection](/designing-and-operating-systems/security-privacy-and-trust/injection/) |
| Last reviewed | December 12, 2026 |

<a id="pse-injection-prevention"></a>

## OWASP: Injection Prevention Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Commands, templates, and input processing |
| Good for | Injection. |
| Scope | Study interpretation boundaries and context-specific defenses across interpreters; escaping is not universally portable. |
| Topics | [Injection](/designing-and-operating-systems/security-privacy-and-trust/injection/) |
| Last reviewed | December 12, 2026 |

<a id="pse-injection-video"></a>

## Computerphile: Hacking Websites with SQL Injection

[Open resource](https://www.youtube.com/watch?v=_jKylhJtPmI)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 10–25 min with notes (editorial estimate) |
| Prerequisites | SQL and web input |
| Good for | Injection. |
| Scope | A historical educational demonstration of instruction/data confusion; use only an authorized local lab and current prevention guidance. |
| Topics | [Injection](/designing-and-operating-systems/security-privacy-and-trust/injection/) |
| Last reviewed | December 12, 2026 |

<a id="pse-ssrf"></a>

## OWASP: Server Side Request Forgery Prevention Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | HTTP, DNS, and server network access |
| Good for | Server-side request forgery (SSRF). |
| Scope | Study destination validation, redirects, DNS behavior, egress boundaries, and constrained fetch designs. |
| Topics | [Server-side request forgery (SSRF)](/designing-and-operating-systems/security-privacy-and-trust/ssrf/) |
| Last reviewed | December 12, 2026 |

<a id="pse-asvs"></a>

## OWASP Application Security Verification Standard

[Open resource](https://owasp.org/www-project-application-security-verification-standard/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Web architecture and security controls |
| Good for | Common web vulnerabilities. |
| Scope | Select applicable verification requirements for the actual application; version and applicability need explicit recording. |
| Topics | [Common web vulnerabilities](/designing-and-operating-systems/security-privacy-and-trust/common-web-vulnerabilities/) |
| Last reviewed | December 12, 2026 |

<a id="pse-xss"></a>

## OWASP: Cross Site Scripting Prevention Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Browser origins and HTML/JavaScript contexts |
| Good for | Common web vulnerabilities. |
| Scope | Study output contexts, encoding, sanitization, framework behavior, and defense-in-depth limits. |
| Topics | [Common web vulnerabilities](/designing-and-operating-systems/security-privacy-and-trust/common-web-vulnerabilities/) |
| Last reviewed | December 12, 2026 |

<a id="pse-csrf"></a>

## OWASP: Cross-Site Request Forgery Prevention Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Cookies, browser requests, and sessions |
| Good for | Common web vulnerabilities. |
| Scope | Study credential attachment, tokens, origin checks, and SameSite behavior; CORS and authentication are distinct concerns. |
| Topics | [Common web vulnerabilities](/designing-and-operating-systems/security-privacy-and-trust/common-web-vulnerabilities/) |
| Last reviewed | December 12, 2026 |

<a id="pse-slsa"></a>

## SLSA: Specification

[Open resource](https://slsa.dev/spec/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Build pipelines and artifact promotion |
| Good for | Dependency and supply-chain risks. |
| Scope | Study source/build tracks, provenance, assurance levels, and verification policy in the current specification; provenance alone is not a safety verdict. |
| Topics | [Dependency and supply-chain risks](/designing-and-operating-systems/security-privacy-and-trust/dependency-and-supply-chain-risks/) · [Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/) · [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/) |
| Last reviewed | December 12, 2026 |

<a id="pse-ssdf"></a>

## NIST: Secure Software Development Framework

[Open resource](https://csrc.nist.gov/projects/ssdf)

| Field | Details |
|---|---|
| Type | Standard, framework, or specification |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Software delivery and security ownership |
| Good for | Dependency and supply-chain risks. |
| Scope | Use the published framework and implementation resources for development and supply-chain practices; distinguish final publications from drafts. |
| Topics | [Dependency and supply-chain risks](/designing-and-operating-systems/security-privacy-and-trust/dependency-and-supply-chain-risks/) |
| Last reviewed | December 12, 2026 |

<a id="pse-dependency-security"></a>

## OWASP: Vulnerable Dependency Management Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Dependencies, builds, and deployment inventory |
| Good for | Dependency and supply-chain risks. |
| Scope | Study inventory, advisory response, prioritization, and update processes; scanners do not prove the absence of risk. |
| Topics | [Dependency and supply-chain risks](/designing-and-operating-systems/security-privacy-and-trust/dependency-and-supply-chain-risks/) |
| Last reviewed | December 12, 2026 |

<a id="pse-logging"></a>

## OWASP: Logging Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Structured logs and access control |
| Good for | Audit logging. |
| Scope | Study security-event meaning, identity, integrity, sensitive fields, and collection failure behavior. |
| Topics | [Audit logging](/designing-and-operating-systems/security-privacy-and-trust/audit-logging/) |
| Last reviewed | December 12, 2026 |

<a id="pse-automated-threats"></a>

## OWASP Automated Threats to Web Applications

[Open resource](https://owasp.org/www-project-automated-threats-to-web-applications/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Threat modeling and application workflows |
| Good for | Abuse prevention. |
| Scope | Use the threat taxonomy to model harmful use of legitimate functions; adapt controls and false-positive analysis to users. |
| Topics | [Abuse prevention](/designing-and-operating-systems/security-privacy-and-trust/abuse-prevention/) |
| Last reviewed | December 12, 2026 |

<a id="pse-credential-stuffing"></a>

## OWASP: Credential Stuffing Prevention Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Authentication and abuse scenarios |
| Good for | Abuse prevention. |
| Scope | Study layered detection and prevention, identity signals, and legitimate-user impact. |
| Topics | [Abuse prevention](/designing-and-operating-systems/security-privacy-and-trust/abuse-prevention/) |
| Last reviewed | December 12, 2026 |

<a id="pse-resource-consumption"></a>

## OWASP API4: Unrestricted Resource Consumption

[Open resource](https://owasp.org/API-Security/editions/2023/en/0xa4-unrestricted-resource-consumption/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | API workload, quotas, and resource costs |
| Good for | Abuse prevention. |
| Scope | A specific risk example covering workload bounds and resource abuse; the 2023 taxonomy is not an exhaustive current assessment. |
| Topics | [Abuse prevention](/designing-and-operating-systems/security-privacy-and-trust/abuse-prevention/) |
| Last reviewed | December 12, 2026 |

<a id="pse-privacy-framework"></a>

## NIST Privacy Framework

[Open resource](https://www.nist.gov/privacy-framework)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Data flows, purpose, and ownership |
| Good for | Sensitive-data handling; Retention and deletion. |
| Scope | Use privacy risk, data processing, governance, and lifecycle resources; a framework does not establish legal compliance by itself. |
| Topics | [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/) · [Retention and deletion](/designing-and-operating-systems/security-privacy-and-trust/retention-and-deletion/) |
| Last reviewed | December 12, 2026 |

<a id="pse-privacy-cheatsheet"></a>

## OWASP: User Privacy Protection Cheat Sheet

[Open resource](https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Sensitive data and trust boundaries |
| Good for | Sensitive-data handling. |
| Scope | Study privacy-oriented protection and data-handling controls; contextual obligations need organization-specific requirements. |
| Topics | [Sensitive-data handling](/designing-and-operating-systems/security-privacy-and-trust/sensitive-data-handling/) |
| Last reviewed | December 12, 2026 |

<a id="pse-incident-security"></a>

## NIST SP 800-61 Revision 3: Incident Response Recommendations and Considerations

[Open resource](https://csrc.nist.gov/pubs/sp/800/61/r3/final)

| Field | Details |
|---|---|
| Type | Standard, framework, or specification |
| Cost | Free to read or watch; optional products or hosting may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Incident response, identity, and security risk |
| Good for | Security incident considerations. |
| Scope | Study cybersecurity response within risk management and clean recovery; adapt roles, evidence, and notification decisions to context. |
| Topics | [Security incident considerations](/designing-and-operating-systems/security-privacy-and-trust/security-incident-considerations/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-reproducible"></a>

## Reproducible Builds: Definitions

[Open resource](https://reproducible-builds.org/docs/definition/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Build inputs and artifact identity |
| Good for | Reproducible builds and dependency management. |
| Scope | Study reproducibility and declared inputs; repeatable output is distinct from trusted provenance. |
| Topics | [Reproducible builds and dependency management](/designing-and-operating-systems/delivery-testing-and-platform/reproducible-builds/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-docker-containers"></a>

## Docker: What is a container?

[Open resource](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Processes and operating systems |
| Good for | Containers versus virtual machines. |
| Scope | Study processes, images, and VM differences; portability and isolation still depend on platform and configuration. |
| Topics | [Containers versus virtual machines](/designing-and-operating-systems/delivery-testing-and-platform/containers-versus-vms/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-docker-video"></a>

## TechWorld with Nana: Docker Tutorial for Beginners

[Open resource](https://www.youtube.com/watch?v=3c-iBn73dDE)

| Field | Details |
|---|---|
| Type | YouTube course |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 45–90 min for selected chapters; full course is longer (editorial estimate) |
| Prerequisites | Basic applications and command-line use |
| Good for | Containers versus virtual machines; Docker images, containers, Dockerfiles, and build contexts. |
| Scope | Select image, container, build, networking, and storage chapters; this older course requires current documentation for commands and security defaults. |
| Topics | [Containers versus virtual machines](/designing-and-operating-systems/delivery-testing-and-platform/containers-versus-vms/) · [Docker images, containers, Dockerfiles, and build contexts](/designing-and-operating-systems/delivery-testing-and-platform/docker-fundamentals/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-docker-build"></a>

## Docker: Build overview

[Open resource](https://docs.docker.com/build/concepts/overview/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Images and containers |
| Good for | Docker images, containers, Dockerfiles, and build contexts. |
| Scope | Study Dockerfile, context, builder, and artifact responsibilities; follow linked context and Dockerfile references. |
| Topics | [Docker images, containers, Dockerfiles, and build contexts](/designing-and-operating-systems/delivery-testing-and-platform/docker-fundamentals/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-docker-cache"></a>

## Docker: Build cache

[Open resource](https://docs.docker.com/build/cache/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Docker builds and lockfiles |
| Good for | Image layers, caching, multi-stage builds, tags, and digests. |
| Scope | Study cache reuse, invalidation, ordering, and mounts; cache hits do not prove dependency freshness or trust. |
| Topics | [Image layers, caching, multi-stage builds, tags, and digests](/designing-and-operating-systems/delivery-testing-and-platform/image-layers-and-digests/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-docker-multistage"></a>

## Docker: Multi-stage builds

[Open resource](https://docs.docker.com/build/building/multi-stage/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Dockerfiles and images |
| Good for | Image layers, caching, multi-stage builds, tags, and digests. |
| Scope | Study build/runtime separation and copying artifacts between stages; verify required runtime libraries and permissions. |
| Topics | [Image layers, caching, multi-stage builds, tags, and digests](/designing-and-operating-systems/delivery-testing-and-platform/image-layers-and-digests/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-oci-image"></a>

## OCI: Image Format Specification

[Open resource](https://github.com/opencontainers/image-spec)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Image content and digests |
| Good for | Image layers, caching, multi-stage builds, tags, and digests. |
| Scope | Select image configuration, manifests, indexes, and layers; a format specification is not a full runtime or trust policy. |
| Topics | [Image layers, caching, multi-stage builds, tags, and digests](/designing-and-operating-systems/delivery-testing-and-platform/image-layers-and-digests/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-oci"></a>

## Open Container Initiative: Specifications

[Open resource](https://opencontainers.org/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Containers and artifact distribution |
| Good for | OCI image/runtime concepts and container registries. |
| Scope | Compare image, runtime, and distribution responsibilities through linked specifications. |
| Topics | [OCI image/runtime concepts and container registries](/designing-and-operating-systems/delivery-testing-and-platform/oci-and-registries/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-registry"></a>

## CNCF Distribution: Documentation

[Open resource](https://distribution.github.io/distribution/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Images, manifests, and network access |
| Good for | OCI image/runtime concepts and container registries. |
| Scope | Study registry operation and distribution interfaces; authentication, retention, availability, and promotion need explicit policy. |
| Topics | [OCI image/runtime concepts and container registries](/designing-and-operating-systems/delivery-testing-and-platform/oci-and-registries/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-namespaces"></a>

## Linux man-pages: namespaces(7)

[Open resource](https://man7.org/linux/man-pages/man7/namespaces.7.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Linux processes and permissions |
| Good for | Namespaces, cgroups, and the shared kernel. |
| Scope | Study namespace-scoped views and types; namespace isolation is not an independent guest kernel. |
| Topics | [Namespaces, cgroups, and the shared kernel](/designing-and-operating-systems/delivery-testing-and-platform/namespaces-and-cgroups/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-cgroups"></a>

## Linux man-pages: cgroups(7)

[Open resource](https://man7.org/linux/man-pages/man7/cgroups.7.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | CPU, memory, and processes |
| Good for | Namespaces, cgroups, and the shared kernel. |
| Scope | Study resource organization, accounting, and control; behavior depends on hierarchy, kernel, and runtime configuration. |
| Topics | [Namespaces, cgroups, and the shared kernel](/designing-and-operating-systems/delivery-testing-and-platform/namespaces-and-cgroups/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-docker-security"></a>

## Docker Engine: Security

[Open resource](https://docs.docker.com/engine/security/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Container isolation and least privilege |
| Good for | Namespaces, cgroups, and the shared kernel; Rootless execution and container supply-chain controls. |
| Scope | Study kernel isolation, capabilities, daemon authority, and security profiles; verify effective deployed settings. |
| Topics | [Namespaces, cgroups, and the shared kernel](/designing-and-operating-systems/delivery-testing-and-platform/namespaces-and-cgroups/) · [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-docker-network"></a>

## Docker: Container networking

[Open resource](https://docs.docker.com/engine/network/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | TCP/IP, DNS, and containers |
| Good for | Container networking, ports, volumes, and persistent data. |
| Scope | Study networks, reachability, ports, and DNS; runtime networking differs from Kubernetes service routing. |
| Topics | [Container networking, ports, volumes, and persistent data](/designing-and-operating-systems/delivery-testing-and-platform/container-networking-and-storage/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-docker-storage"></a>

## Docker: Storage

[Open resource](https://docs.docker.com/engine/storage/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Files, ownership, and container lifecycle |
| Good for | Container networking, ports, volumes, and persistent data. |
| Scope | Compare writable layers, volumes, bind mounts, and lifecycle; persistence is distinct from backup. |
| Topics | [Container networking, ports, volumes, and persistent data](/designing-and-operating-systems/delivery-testing-and-platform/container-networking-and-storage/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-docker-init"></a>

## Docker: Run multiple processes in a container

[Open resource](https://docs.docker.com/engine/containers/multi-service_container/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Processes and signals |
| Good for | Resource limits, signals, and graceful shutdown. |
| Scope | Study entrypoints, signal delivery, init behavior, and child reaping; prefer a deliberate process model over an unmanaged supervisor. |
| Topics | [Resource limits, signals, and graceful shutdown](/designing-and-operating-systems/delivery-testing-and-platform/container-lifecycle/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-pod-lifecycle"></a>

## Kubernetes: Pod Lifecycle

[Open resource](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Containers and Pod responsibilities |
| Good for | Resource limits, signals, and graceful shutdown; Autoscaling, rollout, rollback, and safe termination. |
| Scope | Study phases, conditions, restart, termination, and grace behavior; application durability remains a separate concern. |
| Topics | [Resource limits, signals, and graceful shutdown](/designing-and-operating-systems/delivery-testing-and-platform/container-lifecycle/) · [Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-rootless"></a>

## Docker: Rootless mode

[Open resource](https://docs.docker.com/engine/security/rootless/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Linux user namespaces and runtime identity |
| Good for | Rootless execution and container supply-chain controls. |
| Scope | Study rootless runtime operation, prerequisites, and limitations; distinguish it from merely setting a non-root application user. |
| Topics | [Rootless execution and container supply-chain controls](/designing-and-operating-systems/delivery-testing-and-platform/container-supply-chain/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-compose"></a>

## Docker Compose: Introduction

[Open resource](https://docs.docker.com/compose/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Container images and local dependencies |
| Good for | Environment consistency and local multi-service development. |
| Scope | Study multi-service declarations, configuration, networking, and lifecycle; local composition is not proof of production equivalence. |
| Topics | [Environment consistency and local multi-service development](/designing-and-operating-systems/delivery-testing-and-platform/local-development/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-dora-ci"></a>

## DORA: Continuous integration

[Open resource](https://dora.dev/capabilities/continuous-integration/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Version control and automated testing |
| Good for | CI/CD and infrastructure as code. |
| Scope | Study small integration steps and fast reliable feedback; adapt workflow thresholds to risk and evidence. |
| Topics | [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-iac"></a>

## HashiCorp: Introduction to Terraform

[Open resource](https://developer.hashicorp.com/terraform/intro)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Infrastructure resources and desired state |
| Good for | CI/CD and infrastructure as code. |
| Scope | A concrete IaC model for declared resources, plans, providers, and state; tool syntax does not eliminate drift or destructive transitions. |
| Topics | [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-cicd-video"></a>

## ByteByteGo: CI/CD In 5 Minutes

[Open resource](https://www.youtube.com/watch?v=42UP1fxi2SY)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 10–25 min including notes (editorial estimate) |
| Prerequisites | Source changes and deployment basics |
| Good for | CI/CD and infrastructure as code. |
| Scope | A visual introduction to integration and delivery; implementation still needs trusted artifacts, identities, tests, and safe transitions. |
| Topics | [CI/CD and infrastructure as code](/designing-and-operating-systems/delivery-testing-and-platform/ci-cd-and-iac/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-swe-testing"></a>

## Software Engineering at Google: Testing Overview

[Open resource](https://abseil.io/resources/swe-book/html/ch11.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Basic automated tests |
| Good for | Test pyramids and alternatives; Unit, integration, contract, and end-to-end testing; Deterministic testing. |
| Scope | Study test scope, confidence, scale, determinism, and tradeoffs; focus on useful behavioral evidence rather than test-count targets. |
| Topics | [Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/) · [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/) · [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-pyramid"></a>

## Martin Fowler: Test Pyramid

[Open resource](https://martinfowler.com/bliki/TestPyramid.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Unit and broad-scope tests |
| Good for | Test pyramids and alternatives. |
| Scope | Original heuristic for balancing test cost and feedback; the shape is guidance rather than a universal numeric ratio. |
| Topics | [Test pyramids and alternatives](/designing-and-operating-systems/delivery-testing-and-platform/test-strategy/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-pact"></a>

## Pact: Documentation

[Open resource](https://docs.pact.io/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | APIs and independently deployed consumers |
| Good for | Unit, integration, contract, and end-to-end testing. |
| Scope | Study consumer/provider contracts and verification; schema compatibility alone does not establish business semantics. |
| Topics | [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-playwright"></a>

## Playwright: Best Practices

[Open resource](https://playwright.dev/docs/best-practices)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Browser behavior and test assertions |
| Good for | Unit, integration, contract, and end-to-end testing. |
| Scope | Study resilient browser tests, isolation, web-first assertions, and diagnostics; choose critical journeys deliberately. |
| Topics | [Unit, integration, contract, and end-to-end testing](/designing-and-operating-systems/delivery-testing-and-platform/test-levels/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-playwright-isolation"></a>

## Playwright: Isolation

[Open resource](https://playwright.dev/docs/browser-contexts)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Browser sessions and parallel tests |
| Good for | Deterministic testing. |
| Scope | A concrete example of isolated browser state; database and external effects still need separate control. |
| Topics | [Deterministic testing](/designing-and-operating-systems/delivery-testing-and-platform/deterministic-testing/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-flags"></a>

## Martin Fowler: Feature Toggles

[Open resource](https://martinfowler.com/articles/feature-toggles.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Application configuration and releases |
| Good for | Feature flags, deployment strategies, and compatibility. |
| Scope | Study flag categories, lifecycle, testing, and complexity; access, defaults, propagation, and cleanup need ownership. |
| Topics | [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-db-evolution"></a>

## Martin Fowler: Evolutionary Database Design

[Open resource](https://martinfowler.com/articles/evodb.html)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | SQL schemas and deployment compatibility |
| Good for | Feature flags, deployment strategies, and compatibility. |
| Scope | Study staged schema and application change with migrations and compatibility; test actual engine lock and rewrite behavior separately. |
| Topics | [Feature flags, deployment strategies, and compatibility](/designing-and-operating-systems/delivery-testing-and-platform/feature-flags-and-deployments/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-controllers"></a>

## Kubernetes: Controllers

[Open resource](https://kubernetes.io/docs/concepts/architecture/controller/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Declarative resources and processes |
| Good for | Orchestration: desired state and reconciliation. |
| Scope | Study desired state, observed state, control loops, and ownership; convergence can fail or be delayed. |
| Topics | [Orchestration: desired state and reconciliation](/designing-and-operating-systems/delivery-testing-and-platform/orchestration/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-k8s-video"></a>

## ByteByteGo: Kubernetes Explained in 6 Minutes

[Open resource](https://www.youtube.com/watch?v=TlHvYWVUZyc)

| Field | Details |
|---|---|
| Type | YouTube lesson |
| Cost | Free to read or watch; may include ads or promotions |
| Suggested scope / length | 10–25 min including notes (editorial estimate) |
| Prerequisites | Containers and service deployment |
| Good for | Orchestration: desired state and reconciliation; Kubernetes control plane, nodes, pods, and controllers. |
| Scope | A visual architecture refresher; use current official docs for APIs, runtime integration, and supported features. |
| Topics | [Orchestration: desired state and reconciliation](/designing-and-operating-systems/delivery-testing-and-platform/orchestration/) · [Kubernetes control plane, nodes, pods, and controllers](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-architecture/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-k8s-components"></a>

## Kubernetes: Components

[Open resource](https://kubernetes.io/docs/concepts/overview/components/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Distributed systems and containers |
| Good for | Kubernetes control plane, nodes, pods, and controllers; Control plane versus data plane. |
| Scope | Study control-plane and node responsibilities; managed services and plugins change operating boundaries. |
| Topics | [Kubernetes control plane, nodes, pods, and controllers](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-architecture/) · [Control plane versus data plane](/designing-and-operating-systems/delivery-testing-and-platform/control-and-data-planes/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-pods"></a>

## Kubernetes: Pods

[Open resource](https://kubernetes.io/docs/concepts/workloads/pods/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Container lifecycle and networking |
| Good for | Kubernetes control plane, nodes, pods, and controllers. |
| Scope | Study shared context, scheduling unit, and replacement; Pods are not persistent virtual machines. |
| Topics | [Kubernetes control plane, nodes, pods, and controllers](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-architecture/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-workloads"></a>

## Kubernetes: Workloads

[Open resource](https://kubernetes.io/docs/concepts/workloads/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Pods and controllers |
| Good for | Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs. |
| Scope | Compare controllers for replaceable, stateful, node-wide, and finite work; application guarantees remain explicit. |
| Topics | [Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-workloads/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-jobs"></a>

## Kubernetes: Jobs

[Open resource](https://kubernetes.io/docs/concepts/workloads/controllers/job/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Finite work and idempotency |
| Good for | Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs. |
| Scope | Study completion, parallelism, retries, and related CronJob scheduling; business effects must tolerate repeats and delays. |
| Topics | [Deployments, StatefulSets, DaemonSets, Jobs, and CronJobs](/designing-and-operating-systems/delivery-testing-and-platform/kubernetes-workloads/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-k8s-config"></a>

## Kubernetes: ConfigMaps

[Open resource](https://kubernetes.io/docs/concepts/configuration/configmap/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Application configuration |
| Good for | Configuration, ConfigMaps, Secrets, and access controls. |
| Scope | Study configuration delivery and update behavior; environment and mounted data do not refresh identically. |
| Topics | [Configuration, ConfigMaps, Secrets, and access controls](/designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-k8s-secrets"></a>

## Kubernetes: Secrets

[Open resource](https://kubernetes.io/docs/concepts/configuration/secret/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Secrets and workload identity |
| Good for | Configuration, ConfigMaps, Secrets, and access controls. |
| Scope | Study delivery, access, and protection; encoding is not encryption and effective protection depends on cluster configuration. |
| Topics | [Configuration, ConfigMaps, Secrets, and access controls](/designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-config-design"></a>

## Google SRE Workbook: Configuration Design and Best Practices

[Open resource](https://sre.google/workbook/configuration-design/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Service operation and rollout |
| Good for | Configuration, ConfigMaps, Secrets, and access controls. |
| Scope | Study configuration interfaces, validation, change safety, and ownership; treat configuration as a release surface. |
| Topics | [Configuration, ConfigMaps, Secrets, and access controls](/designing-and-operating-systems/delivery-testing-and-platform/configuration-and-secrets/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-k8s-resources"></a>

## Kubernetes: Resource Management for Pods and Containers

[Open resource](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | CPU/memory pressure and scheduling |
| Good for | Requests, limits, quotas, placement, and disruption budgets. |
| Scope | Study requests, limits, scheduling, and enforcement; behavior depends on resource type and runtime. |
| Topics | [Requests, limits, quotas, placement, and disruption budgets](/designing-and-operating-systems/delivery-testing-and-platform/resource-placement-and-disruption/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-disruptions"></a>

## Kubernetes: Disruptions

[Open resource](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Replicas, maintenance, and availability |
| Good for | Requests, limits, quotas, placement, and disruption budgets. |
| Scope | Study voluntary/involuntary disruption and budget limits; a budget cannot supply spare capacity or prevent every outage. |
| Topics | [Requests, limits, quotas, placement, and disruption budgets](/designing-and-operating-systems/delivery-testing-and-platform/resource-placement-and-disruption/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-placement"></a>

## Kubernetes: Assigning Pods to Nodes

[Open resource](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Nodes, resources, and failure domains |
| Good for | Requests, limits, quotas, placement, and disruption budgets. |
| Scope | Study selectors, affinity, topology, and related scheduling constraints; verify recovery remains schedulable. |
| Topics | [Requests, limits, quotas, placement, and disruption budgets](/designing-and-operating-systems/delivery-testing-and-platform/resource-placement-and-disruption/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-probes"></a>

## Kubernetes: Configure Liveness, Readiness and Startup Probes

[Open resource](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Application lifecycle and traffic admission |
| Good for | Startup, readiness, and liveness probes. |
| Scope | Study distinct probe behaviors and implementation options; test initialization, overload, and dependency failure. |
| Topics | [Startup, readiness, and liveness probes](/designing-and-operating-systems/delivery-testing-and-platform/probes/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-hpa"></a>

## Kubernetes: Horizontal Pod Autoscaling

[Open resource](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Metrics, Pods, and capacity |
| Good for | Autoscaling, rollout, rollback, and safe termination. |
| Scope | Study control-loop signals, metrics, scaling behavior, and limits; scaling delay and shared destinations still constrain recovery. |
| Topics | [Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-deployments"></a>

## Kubernetes: Deployments

[Open resource](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Replica controllers and version transitions |
| Good for | Autoscaling, rollout, rollback, and safe termination. |
| Scope | Study rollout and rollback, revisions, surge, and availability; database and external effects remain outside workload rollback. |
| Topics | [Autoscaling, rollout, rollback, and safe termination](/designing-and-operating-systems/delivery-testing-and-platform/autoscaling-and-safe-rollouts/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-persistent-volumes"></a>

## Kubernetes: Persistent Volumes

[Open resource](https://kubernetes.io/docs/concepts/storage/persistent-volumes/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Storage and stateful workloads |
| Good for | Persistent volumes and stateful workload tradeoffs. |
| Scope | Study claims, binding, access modes, reclaim, and lifecycle; persistent storage does not provide application-consistent backup. |
| Topics | [Persistent volumes and stateful workload tradeoffs](/designing-and-operating-systems/delivery-testing-and-platform/persistent-workloads/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-storage-classes"></a>

## Kubernetes: Storage Classes

[Open resource](https://kubernetes.io/docs/concepts/storage/storage-classes/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Volumes, topology, and storage operations |
| Good for | Persistent volumes and stateful workload tradeoffs. |
| Scope | Study provisioners, binding, reclaim, and topology options; behavior is provider-specific. |
| Topics | [Persistent volumes and stateful workload tradeoffs](/designing-and-operating-systems/delivery-testing-and-platform/persistent-workloads/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-k8s-tenancy"></a>

## Kubernetes: Multi-tenancy

[Open resource](https://kubernetes.io/docs/concepts/security/multi-tenancy/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Tenant identity and resource boundaries |
| Good for | Namespaces, RBAC, and workload isolation. |
| Scope | Study isolation models, namespace/cluster boundaries, and trust assumptions; no single namespace control establishes complete isolation. |
| Topics | [Namespaces, RBAC, and workload isolation](/designing-and-operating-systems/delivery-testing-and-platform/workload-isolation/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-rbac"></a>

## Kubernetes: RBAC

[Open resource](https://kubernetes.io/docs/reference/access-authn-authz/rbac/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Identity and authorization |
| Good for | Namespaces, RBAC, and workload isolation. |
| Scope | Study role/binding scope, service identities, and privilege implications; test effective authority and escalation paths. |
| Topics | [Namespaces, RBAC, and workload isolation](/designing-and-operating-systems/delivery-testing-and-platform/workload-isolation/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-pod-security"></a>

## Kubernetes: Pod Security Standards

[Open resource](https://kubernetes.io/docs/concepts/security/pod-security-standards/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Container privilege and admission |
| Good for | Namespaces, RBAC, and workload isolation. |
| Scope | Study runtime security profiles and restricted capabilities; enforcement and version policy require deliberate configuration. |
| Topics | [Namespaces, RBAC, and workload isolation](/designing-and-operating-systems/delivery-testing-and-platform/workload-isolation/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-services"></a>

## Kubernetes: Service

[Open resource](https://kubernetes.io/docs/concepts/services-networking/service/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Networking, Pods, and discovery |
| Good for | Service discovery, Services, DNS, ingress, and gateways; Load balancing and network policies. |
| Scope | Study logical endpoints, types, selectors, and routing responsibilities; implementation and connection reuse affect observed behavior. |
| Topics | [Service discovery, Services, DNS, ingress, and gateways](/designing-and-operating-systems/delivery-testing-and-platform/service-discovery-and-gateways/) · [Load balancing and network policies](/designing-and-operating-systems/delivery-testing-and-platform/network-policies/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-gateway"></a>

## Kubernetes: Gateway API

[Open resource](https://kubernetes.io/docs/concepts/services-networking/gateway/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Services, ingress, routing, and TLS |
| Good for | Service discovery, Services, DNS, ingress, and gateways. |
| Scope | Study role-oriented routing resources and controller support; installing an API does not supply every implementation component. |
| Topics | [Service discovery, Services, DNS, ingress, and gateways](/designing-and-operating-systems/delivery-testing-and-platform/service-discovery-and-gateways/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-network-policy"></a>

## Kubernetes: Network Policies

[Open resource](https://kubernetes.io/docs/concepts/services-networking/network-policies/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Network connections and namespaces |
| Good for | Load balancing and network policies. |
| Scope | Study additive ingress/egress policy, selectors, and implementation requirements; transport reachability is not application authorization. |
| Topics | [Load balancing and network policies](/designing-and-operating-systems/delivery-testing-and-platform/network-policies/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-mesh-concepts"></a>

## Istio: What is a service mesh?

[Open resource](https://istio.io/latest/about/service-mesh/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Proxies, TLS, and services |
| Good for | Service mesh purpose and operational costs; Choosing libraries, gateways, or a mesh. |
| Scope | Study communication capabilities and operating responsibilities through one implementation; evaluate applicability against simpler alternatives. |
| Topics | [Service mesh purpose and operational costs](/designing-and-operating-systems/delivery-testing-and-platform/service-mesh/) · [Choosing libraries, gateways, or a mesh](/designing-and-operating-systems/delivery-testing-and-platform/connectivity-selection/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-mesh-modes"></a>

## Istio: Data Plane Modes

[Open resource](https://istio.io/latest/docs/overview/dataplane-modes/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Mesh control/data responsibilities |
| Good for | Service mesh purpose and operational costs; Sidecar and sidecarless or ambient approaches. |
| Scope | Compare sidecar and ambient placement and capabilities; verify support and behavior for the selected version. |
| Topics | [Service mesh purpose and operational costs](/designing-and-operating-systems/delivery-testing-and-platform/service-mesh/) · [Sidecar and sidecarless or ambient approaches](/designing-and-operating-systems/delivery-testing-and-platform/mesh-deployment-modes/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-mesh-architecture"></a>

## Istio: Architecture

[Open resource](https://istio.io/latest/docs/ops/deployment/architecture/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Service mesh and proxies |
| Good for | Control plane versus data plane. |
| Scope | Study control and data components and configuration flow; identify what continues or becomes stale during control-plane failure. |
| Topics | [Control plane versus data plane](/designing-and-operating-systems/delivery-testing-and-platform/control-and-data-planes/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-ambient"></a>

## Istio: Ambient data plane

[Open resource](https://istio.io/latest/docs/ambient/architecture/data-plane/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Mesh identity and data-plane modes |
| Good for | Sidecar and sidecarless or ambient approaches. |
| Scope | Study node-level transport and waypoint processing boundaries; sidecarless does not mean proxyless or universally equivalent. |
| Topics | [Sidecar and sidecarless or ambient approaches](/designing-and-operating-systems/delivery-testing-and-platform/mesh-deployment-modes/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-spiffe"></a>

## SPIFFE: Overview

[Open resource](https://spiffe.io/docs/latest/spiffe-about/overview/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | TLS and workload identity |
| Good for | Workload identity, mutual TLS, and certificate lifecycle. |
| Scope | Study workload identity, trust domains, and identity documents; identity authentication still needs authorization policy. |
| Topics | [Workload identity, mutual TLS, and certificate lifecycle](/designing-and-operating-systems/delivery-testing-and-platform/mesh-identity/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-mesh-security"></a>

## Istio: Security

[Open resource](https://istio.io/latest/docs/concepts/security/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | mTLS and authorization |
| Good for | Workload identity, mutual TLS, and certificate lifecycle. |
| Scope | Study identity, peer authentication, authorization, and certificate lifecycle; verify gateways and mixed-mode boundaries. |
| Topics | [Workload identity, mutual TLS, and certificate lifecycle](/designing-and-operating-systems/delivery-testing-and-platform/mesh-identity/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-mesh-traffic"></a>

## Istio: Traffic Management

[Open resource](https://istio.io/latest/docs/concepts/traffic-management/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | HTTP/RPC and distributed failures |
| Good for | Traffic splitting, routing, retries, and timeouts. |
| Scope | Study routes, traffic splitting, retries, and timeouts; coordinate end-to-end budgets and business semantics. |
| Topics | [Traffic splitting, routing, retries, and timeouts](/designing-and-operating-systems/delivery-testing-and-platform/traffic-policies/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-api-gateway"></a>

## Microsoft: API gateways

[Open resource](https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | HTTP, routing, and service boundaries |
| Good for | Choosing libraries, gateways, or a mesh. |
| Scope | Study entry-point responsibilities and tradeoffs; gateways do not replace every east-west or application control. |
| Topics | [Choosing libraries, gateways, or a mesh](/designing-and-operating-systems/delivery-testing-and-platform/connectivity-selection/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-platform-whitepaper"></a>

## CNCF: Platforms White Paper

[Open resource](https://tag-app-delivery.cncf.io/whitepapers/platforms/)

| Field | Details |
|---|---|
| Type | Technical white paper |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 45–90 min for selected sections (editorial estimate) |
| Prerequisites | Developer workflows and shared infrastructure |
| Good for | Developer experience, self-service, and paved paths; Platform adoption, documentation, and feedback; Build-versus-buy and platform operating cost. |
| Scope | Study platforms as products, users, capabilities, and operating considerations; adopt according to demonstrated needs. |
| Topics | [Developer experience, self-service, and paved paths](/designing-and-operating-systems/delivery-testing-and-platform/developer-experience/) · [Platform adoption, documentation, and feedback](/designing-and-operating-systems/delivery-testing-and-platform/platform-adoption/) · [Build-versus-buy and platform operating cost](/designing-and-operating-systems/delivery-testing-and-platform/platform-build-versus-buy/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-dora-platform"></a>

## DORA: Platform engineering

[Open resource](https://dora.dev/capabilities/platform-engineering/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Developer outcomes and platform ownership |
| Good for | Developer experience, self-service, and paved paths. |
| Scope | Study user-centered platform capabilities and research context; observed associations are not universal causal guarantees. |
| Topics | [Developer experience, self-service, and paved paths](/designing-and-operating-systems/delivery-testing-and-platform/developer-experience/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-crossplane"></a>

## Crossplane: Compositions

[Open resource](https://docs.crossplane.io/latest/composition/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Declarative APIs, controllers, and infrastructure |
| Good for | Templates, platform APIs, and policy enforcement. |
| Scope | A concrete model for platform APIs and resource composition; production use needs version, policy, ownership, and provider review. |
| Topics | [Templates, platform APIs, and policy enforcement](/designing-and-operating-systems/delivery-testing-and-platform/platform-apis-and-policies/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-opa"></a>

## Open Policy Agent: Policy Language

[Open resource](https://www.openpolicyagent.org/docs/policy-language)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Authorization and structured data |
| Good for | Templates, platform APIs, and policy enforcement. |
| Scope | Study explicit policy inputs, rules, decisions, and tests; enforcement point and trustworthy context remain separate responsibilities. |
| Topics | [Templates, platform APIs, and policy enforcement](/designing-and-operating-systems/delivery-testing-and-platform/platform-apis-and-policies/) |
| Last reviewed | December 12, 2026 |

<a id="dpe-backstage"></a>

## Backstage: Documentation

[Open resource](https://backstage.io/docs/overview/what-is-backstage/)

| Field | Details |
|---|---|
| Type | Official documentation or original technical guide |
| Cost | Free to read or watch; product usage or optional hosting may have separate costs |
| Suggested scope / length | 25–60 min for selected sections (editorial estimate) |
| Prerequisites | Developer workflows and service ownership |
| Good for | Templates, platform APIs, and policy enforcement; Platform adoption, documentation, and feedback. |
| Scope | Study developer-portal discovery, templates, and documentation as implementation examples; a portal alone is not the whole platform. |
| Topics | [Templates, platform APIs, and policy enforcement](/designing-and-operating-systems/delivery-testing-and-platform/platform-apis-and-policies/) · [Platform adoption, documentation, and feedback](/designing-and-operating-systems/delivery-testing-and-platform/platform-adoption/) |
| Last reviewed | December 12, 2026 |

