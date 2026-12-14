---
title: "Python asyncio and cancellation"
description: "An async function can still block the event loop or leave orphaned tasks after failure."
sidebar:
  order: 13
---

## What it is

asyncio coordinates cooperative tasks that yield while waiting for supported operations. Task groups, timeouts, cancellation, and bounded queues make lifetime and failure behavior explicit without creating implicit CPU parallelism.

## Why it matters

An async function can still block the event loop or leave orphaned tasks after failure.

## What to know

- [ ] Coroutines, tasks, awaits, and blocking work
- [ ] TaskGroup, exceptions, deadlines, and cancellation propagation
- [ ] Bounded queues and concurrency limits
- [ ] Cleanup, async iteration, and offloading CPU work

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Worked documentation:** [Python: asyncio tasks](https://docs.python.org/3/library/asyncio-task.html) — Select tasks, TaskGroup, cancellation, and timeouts.
- **Worked documentation:** [Python: asyncio queues](https://docs.python.org/3/library/asyncio-queue.html) — Use bounded queues and completion accounting.
- **Worked documentation:** [Python: Developing with asyncio](https://docs.python.org/3/library/asyncio-dev.html) — Find blocking work, un-awaited coroutines, and debug signals.
- **Worked documentation:** [Python: concurrent.futures](https://docs.python.org/3/library/concurrent.futures.html) — Compare thread/process pools and failure propagation.
- **Worked documentation:** [Python: Errors and exceptions](https://docs.python.org/3/tutorial/errors.html) — Read narrow handling, cleanup, and exception chaining.
- **Worked documentation:** [Python: Functional programming HOWTO](https://docs.python.org/3/howto/functional.html) — Select iterator, generator, and pipeline examples.
- **YouTube video:** [mCoding: Async Python crawler](https://www.youtube.com/watch?v=ftmdDlwMwwQ) — Follow asynchronous I/O and task coordination.
- **YouTube video:** [mCoding: Async iteration](https://www.youtube.com/watch?v=dEZKySL3M9c) — Compare async iterators and generators.

## Practice

- Run bounded concurrent requests with an explicit deadline.
- Cancel a task group and verify cleanup.
- Find a blocking call inside an async handler and move it appropriately.

## Readiness check

Demonstrate bounded task lifetime and cancellation with no un-awaited work, swallowed cancellation, or blocked event loop.

## Related topics

- [Python threads, processes, and free threading](/specialization-paths/python-refresher/threads-processes-and-free-threading/)
- [Python iterators, generators, and comprehensions](/specialization-paths/python-refresher/iterators-generators-and-comprehensions/)
- [Python syntax, functions, and errors](/specialization-paths/python-refresher/syntax-functions-and-errors/)

[Back to Python refresher](/specialization-paths/python-refresher/)
