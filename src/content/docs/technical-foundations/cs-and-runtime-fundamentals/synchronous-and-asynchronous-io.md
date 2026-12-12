---
title: "Synchronous and asynchronous I/O"
description: "A field guide to synchronous and asynchronous i/o."
sidebar:
  order: 9
---

## Definition

Synchronous and asynchronous describe how an operation’s completion relates to the caller’s control flow. Blocking and non-blocking describe whether an attempted operation waits. The terms are related but are not interchangeable across APIs.

An asynchronous interface can report completion through a callback, future, or event. Underneath, work may use operating-system facilities, a worker pool, or both. Returning a promise does not establish that no thread blocks, nor does it make CPU-intensive work execute in parallel.

As concurrency grows, pending work consumes resources even while the caller is free to continue. Robust I/O designs therefore need bounded outstanding requests, backpressure, deadlines, cancellation, and explicit handling of partial results or failures.

## Why it matters

Choosing an I/O model and preventing unbounded concurrency from exhausting resources.

## What to know

- [ ] Blocking versus non-blocking calls; synchronous versus asynchronous completion
- [ ] Readiness notifications versus completion notifications
- [ ] Callbacks, futures, promises, and runtime worker pools
- [ ] Partial reads/writes, errors, and resource cleanup
- [ ] Deadlines, cancellation, bounded concurrency, and backpressure

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Processes and threads; basic networking.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

- **Primary:** [Node.js: Overview of Blocking vs Non-Blocking](https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking) — Relating asynchronous APIs to runtime execution. <a class="resource-details" href="/start-here/resource-catalog/#blocking-io" aria-label="Resource details for Node.js: Overview of Blocking vs Non-Blocking">Resource details</a>

## Practice

- Compare sequential I/O with bounded concurrent I/O against a local delayed test service. Measure latency and maximum outstanding work; include timeout and failure cases.
- Design a bounded fan-out request flow and define timeout, cancellation, partial success, and cleanup behavior.
- Trace an asynchronous file read through your runtime; identify any underlying worker threads or completion facilities.

## Readiness check

Trace what executes on the caller, a worker, and the operating system. Explain how you limit outstanding work and what cancellation actually stops.

## Related topics

[Event loops](/technical-foundations/cs-and-runtime-fundamentals/event-loops/) · [Scheduling](/technical-foundations/cs-and-runtime-fundamentals/scheduling/) · [Processes and threads](/technical-foundations/cs-and-runtime-fundamentals/processes-and-threads/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._
