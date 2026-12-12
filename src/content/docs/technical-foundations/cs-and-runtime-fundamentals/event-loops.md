---
title: "Event loops"
description: "A field guide to event loops."
sidebar:
  order: 10
---

## Definition

An event loop coordinates queued work and events, allowing a runtime to resume application logic when timers, I/O, or other events become ready. A callback runs according to the runtime’s scheduling rules, so long-running application code can delay unrelated callbacks.

An event-driven runtime is not necessarily a single-threaded process. It can use additional threads for runtime services or worker tasks while an event loop executes application callbacks on one thread. Asynchronous syntax changes how continuation is expressed; it does not remove the cost of synchronous computation.

Timer delays usually specify when work becomes eligible rather than guaranteeing an exact execution time. Task queues, promise continuations, and runtime-specific priorities influence when it actually runs. Node.js and browser event loops share ideas but should not be treated as identical implementations.

## Why it matters

Understanding responsiveness, callback ordering, and latency in event-driven services and interfaces.

## What to know

- [ ] Run-to-completion behavior and queued callbacks
- [ ] Timers, I/O callbacks, promise continuations, and microtasks
- [ ] Runtime-specific phases and queue priorities
- [ ] Event-loop delay, starvation, and CPU-heavy callbacks
- [ ] Offloading CPU work; bounded work and cooperative yielding

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Asynchronous I/O and basic promises.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

- **Primary:** [Node.js: The Node.js Event Loop](https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick) — Event-loop phases, timers, and callback scheduling. <a class="resource-details" href="/start-here/resource-catalog/#event-loop" aria-label="Resource details for Node.js: The Node.js Event Loop">Resource details</a>

## Practice

- In Node.js, schedule a timer and promise continuation, then perform synchronous CPU work. Predict and observe the output. Replace the CPU work with a worker or bounded chunks and compare timer delay.
- Create a long chain of immediate continuations and investigate whether unrelated callbacks receive timely execution.
- Design a request handler that offloads CPU-heavy work while limiting the number of outstanding tasks.

## Readiness check

Explain why an async function can still block the loop and why a timer fires late. Separate portable concepts from Node-specific ordering rules.

## Related topics

[Synchronous and asynchronous I/O](/technical-foundations/cs-and-runtime-fundamentals/synchronous-and-asynchronous-io/) · [Scheduling](/technical-foundations/cs-and-runtime-fundamentals/scheduling/) · [Profiling](/technical-foundations/cs-and-runtime-fundamentals/profiling/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._
