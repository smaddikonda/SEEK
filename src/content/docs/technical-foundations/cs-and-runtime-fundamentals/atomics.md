---
title: "Atomics"
description: "A field guide to atomics."
sidebar:
  order: 7
---

## Definition

An atomic operation is indivisible with respect to the guarantees supplied by its API and memory model. Atomic read–modify–write operations can update shared state without exposing the intermediate steps of a separate read and write.

Compare-and-set conditionally updates a value when it still matches an expected value. It can support retry-based algorithms, but contention may cause repeated failed attempts. Several individually atomic operations do not automatically form one atomic transaction.

Atomicity, memory ordering, and progress guarantees are separate questions. A single atomic counter may suit a statistic or sequence, while an invariant spanning multiple fields may need a lock or a different representation. Using an atomic variable does not prove an entire algorithm is lock-free, wait-free, or correct.

## Why it matters

Choosing simple thread-safe updates without mistaking them for complete synchronization.

## What to know

- [ ] Atomic reads, writes, increments, and compare-and-set
- [ ] Read–modify–write versus check-then-act sequences
- [ ] CAS retry loops, contention, and the ABA problem
- [ ] Single-variable guarantees versus multi-variable invariants
- [ ] Memory-ordering guarantees; lock-free versus wait-free progress

## Depth and priority

**Depth:** Implement. **Priority:** Core for this track. **Prerequisites:** Synchronization and memory visibility.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

- **Primary:** [Java atomic package specification](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/concurrent/atomic/package-summary.html) — Atomic update APIs and their guarantees. <a class="resource-details" href="/start-here/resource-catalog/#atomics" aria-label="Resource details for Java atomic package specification">Resource details</a>

## Practice

- Build a concurrent sequence generator with an atomic increment. Then consider transferring a balance between two accounts: explain why two atomic updates alone do not preserve the transfer invariant.
- Write a CAS-based update with bounded or observable retry behavior; consider how contention changes performance.
- Review a check-then-act sequence composed of atomic operations and identify the missing compound guarantee.

## Readiness check

Identify the operation’s linearization point and its limits. Explain when you would replace an atomic-based approach with a lock or a higher-level abstraction.

## Related topics

[Synchronization](/technical-foundations/cs-and-runtime-fundamentals/synchronization/) · [Memory visibility](/technical-foundations/cs-and-runtime-fundamentals/memory-visibility/) · [CPU and memory bottlenecks](/technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._
