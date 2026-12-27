---
title: "Synchronous and asynchronous I/O"
description: "Choosing an I/O model and preventing unbounded concurrency from exhausting resources."
sidebar:
  order: 9
---

## What it is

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

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Watch · YouTube:** [Philip Roberts: What the heck is the event loop anyway?](https://www.youtube.com/watch?v=8aGhZQkoFbQ) — Visualize the call stack, callback queue, and asynchronous completion.
- **Watch · YouTube:** [Jake Archibald: In The Loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Browser-focused: compare tasks, microtasks, and rendering. Transfer the queue model, not browser phases, to Node.js.
- **Read · guide:** [libuv: Design Overview](https://docs.libuv.org/en/v1.x/design.html) — Read event-loop and I/O polling diagrams to distinguish readiness-driven sockets from worker-pool file operations.
- **Read · guide:** [Node.js: Backpressuring in Streams](https://nodejs.org/en/learn/modules/backpressuring-in-streams) — Trace write returning false and the drain event; follow one producer/consumer example.
- **Read · guide:** [MDN: AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) — Follow cancellation of a fetch and connect cancellation signals to resource cleanup.
- **Read · guide:** [Python: Coroutines and Tasks](https://docs.python.org/3/library/asyncio-task.html) — Choose task cancellation, timeouts, and TaskGroup; distinguish awaiting an operation from parallel CPU execution.
- **Read · guide:** [Node.js: Don’t Block the Event Loop (or the Worker Pool)](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) — Read the event-loop/worker-pool distinction and bounded-work examples; start with the first half.
- **Further reading:** [Node.js: Overview of Blocking vs Non-Blocking](https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking) — Relating asynchronous APIs to runtime execution. <a class="resource-details" href="/start-here/resource-catalog/#blocking-io" aria-label="Resource details for Node.js: Overview of Blocking vs Non-Blocking">Resource details</a>

## Practice

- Compare sequential I/O with bounded concurrent I/O against a local delayed test service. Measure latency and maximum outstanding work; include timeout and failure cases.
- Design a bounded fan-out request flow and define timeout, cancellation, partial success, and cleanup behavior.
- Trace an asynchronous file read through your runtime; identify any underlying worker threads or completion facilities.

## Readiness check

Trace what executes on the caller, a worker, and the operating system. Explain how you limit outstanding work and what cancellation actually stops.

## Related topics

- [File descriptors, filesystems, and durable I/O](/technical-foundations/cs-and-runtime-fundamentals/file-descriptors-and-filesystems/)
- [Event loops](/technical-foundations/cs-and-runtime-fundamentals/event-loops/)
- [Scheduling](/technical-foundations/cs-and-runtime-fundamentals/scheduling/)
- [Processes and threads](/technical-foundations/cs-and-runtime-fundamentals/processes-and-threads/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)
