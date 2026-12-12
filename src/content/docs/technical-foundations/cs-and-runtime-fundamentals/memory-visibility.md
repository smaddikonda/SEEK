---
title: "Memory visibility"
description: "A field guide to memory visibility."
sidebar:
  order: 8
---

## Definition

Memory visibility concerns which writes one execution flow is allowed to observe from another. A language memory model defines legal observations and ordering guarantees; reasoning only from the apparent order of source statements is insufficient for shared-memory programs.

Synchronization can establish a happens-before relationship that makes earlier writes available to a later reader. This is a semantic guarantee, not an instruction to imagine every variable being immediately flushed to physical RAM. Compiler and processor optimizations must preserve the guarantees that the language requires.

In Java, volatile accesses, monitor operations, thread start, and thread completion provide specific ordering relationships. Volatile does not make compound updates such as increment atomic. Other languages have different rules, so use the memory model of the language in which the code actually runs.

## Why it matters

Publishing initialized state safely and explaining concurrency bugs that ordinary tests may miss.

## What to know

- [ ] Visibility, ordering, and atomicity as distinct properties
- [ ] Happens-before and safe publication
- [ ] Data races and language-specific guarantees
- [ ] Java volatile, monitor release/acquire, start, and join
- [ ] Why sleeps and repeated successful tests do not establish correctness

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Processes and threads; synchronization.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

Start with the shortest explanation that addresses your gap. The videos and readings offer complementary routes; advanced talks and full API references are optional after the introductory examples. Java, Node.js, Go, and Linux illustrate particular implementations.

- **Watch · YouTube:** [Aleksey Shipilëv: Java Memory Model Pragmatics (English)](https://www.youtube.com/watch?v=TxqsKzxyySo) — Advanced talk: choose the happens-before, volatile, and publication sections; stop between sections and trace each example.
- **Watch · YouTube:** [Aleksey Shipilëv: Java Memory Model — Unlearning Experience](https://www.youtube.com/watch?v=TK-7GCCDF_I) — Advanced follow-up: examine counterexamples to intuitive ordering assumptions; use after the short written introduction.
- **Read · guide:** [Oracle Java tutorial: Memory Consistency Errors](https://docs.oracle.com/javase/tutorial/essential/concurrency/memconsist.html) — Start with the short happens-before example before formal ordering rules.
- **Read · original technical article:** [Aleksey Shipilëv: Safe Publication and Safe Initialization](https://shipilev.net/blog/2014/safe-public-construction/) — Read the safe-publication overview and compare volatile, synchronization, and final-field initialization.
- **Read · expert FAQ:** [JSR-133 FAQ: volatile, synchronization, and final fields](https://www.cs.umd.edu/~pugh/java/memoryModel/jsr-133-faq.html) — Choose the questions on the memory model, volatile, and final fields; leave the historical discussion optional.
- **Read · guide:** [Oracle Java tutorial: Synchronized Methods](https://docs.oracle.com/javase/tutorial/essential/concurrency/syncmeth.html) — Follow mutual exclusion and visibility guarantees with a minimal Java class.
- **Explore · runnable experiments:** [OpenJDK: jcstress samples](https://github.com/openjdk/jcstress/tree/master/jcstress-samples/src/main/java/org/openjdk/jcstress/samples) — Choose a basic atomicity or happens-before sample and predict the outcomes; stress results are evidence, not a proof.
- **Optional reference:** [Java Language Specification: Threads and Locks](https://docs.oracle.com/javase/specs/jls/se25/html/jls-17.html) — Happens-before, visibility, and safe publication. <a class="resource-details" href="/start-here/resource-catalog/#memory-model" aria-label="Resource details for Java Language Specification: Threads and Locks">Resource details</a>

## Practice

- Analyze a producer writing a payload and a readiness flag read by a consumer. Add a valid publication mechanism in your language and explain the exact ordering relationship.
- Compare publishing immutable state through a valid synchronization mechanism with assigning it to an ordinary shared field.
- Review a worker-stop flag implementation and justify its visibility guarantee without relying on sleeps.

## Readiness check

Explain why the consumer can trust the payload after publication, why a volatile increment can still lose updates, and why stress testing alone is not a proof.

## Related topics

[Atomics](/technical-foundations/cs-and-runtime-fundamentals/atomics/) · [Synchronization](/technical-foundations/cs-and-runtime-fundamentals/synchronization/) · [Compilation and runtime behavior](/technical-foundations/cs-and-runtime-fundamentals/compilation-and-runtime-behavior/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._

