---
title: "Python threads, processes, and free threading"
description: "A blanket statement about the GIL can produce the wrong architecture for the actual runtime."
sidebar:
  order: 12
---

## Definition

Python concurrency depends on workload and interpreter configuration. Threads, processes, and optional free-threaded CPython have different sharing and execution costs; none removes the need to protect multi-step shared-state invariants.

## Why it matters

A blanket statement about the GIL can produce the wrong architecture for the actual runtime.

## What to know

- [ ] GIL-enabled versus free-threaded CPython and extension behavior
- [ ] I/O concurrency versus CPU parallelism
- [ ] Locks, race conditions, process serialization, and startup
- [ ] Pool limits, failure handling, and clean shutdown

## Depth and priority

**Depth:** Implement. **Priority:** Role-dependent. **Prerequisites:** Basic programming and a runnable Python environment; confirm version support.

## Learn

Free reading and videos. Allow roughly 10–20 minutes per selected reading (editorial estimate). Use the indicated sections; older videos explain concepts, while current documentation and your pinned runtime govern APIs.

- **Worked documentation:** [Python: threading](https://docs.python.org/3/library/threading.html) — Read locks, thread lifecycle, and GIL version notes.
- **Worked documentation:** [Python: multiprocessing](https://docs.python.org/3/library/multiprocessing.html) — Read process startup, serialization, and protected entry points.
- **Worked documentation:** [Python: Free-threaded CPython](https://docs.python.org/3/howto/free-threading-python.html) — Distinguish build/runtime modes and shared-state safety.
- **Worked documentation:** [Python: concurrent.futures](https://docs.python.org/3/library/concurrent.futures.html) — Compare thread/process pools and failure propagation.
- **Worked documentation:** [Python: collections](https://docs.python.org/3/library/collections.html) — Select deque, Counter, defaultdict, and OrderedDict.
- **Worked documentation:** [Python: Profilers](https://docs.python.org/3/library/profile.html) — Select cProfile output and cumulative versus self time.
- **YouTube video:** [Corey Schafer: Threading](https://www.youtube.com/watch?v=IEEhzQoKtQU) — Follow I/O concurrency; pair GIL discussion with current build notes.
- **YouTube video:** [Corey Schafer: Multiprocessing](https://www.youtube.com/watch?v=fKl2JW_qrso) — Trace process pools and result collection.

## Practice

- Compare thread and process execution for I/O and CPU tasks.
- Protect a compound shared-state update.
- Record interpreter/build settings before interpreting a benchmark.

## Readiness check

Choose a model from workload evidence and demonstrate bounded execution and safe sharing under the actual interpreter configuration.

## Related topics

[Python asyncio and cancellation](/specialization-paths/python-refresher/asyncio-and-cancellation/) · [Python identity, copying, and mutation](/specialization-paths/python-refresher/identity-copying-and-mutation/) · [Python testing, environments, and profiling](/specialization-paths/python-refresher/testing-environments-and-profiling/)

[Back to Python refresher](/specialization-paths/python-refresher/)

_Resources reviewed: December 12, 2026._
