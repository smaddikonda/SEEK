---
title: "Processes and threads"
description: "Choosing worker models, containing failures, and understanding why shared state needs coordination."
sidebar:
  order: 1
---

## What it is

A process is an operating-system abstraction for a running program, with an address space and resources such as open files. A thread is an execution flow within a process. Threads generally share process memory and resources while maintaining their own execution state, including registers and a stack.

Concurrency means work can make progress during overlapping periods; parallelism means work executes simultaneously. Multiple threads can be concurrent on one CPU core without being parallel. Isolation between processes and sharing between threads create different communication, coordination, and failure tradeoffs.

Language runtimes may schedule lightweight tasks or virtual threads onto operating-system threads. Keep these layers distinct when reasoning about capacity: a large number of application tasks does not imply an equally large number of CPU cores or runnable OS threads.

## Why it matters

Choosing worker models, containing failures, and understanding why shared state needs coordination.

## What to know

- [ ] Process lifecycle; address spaces; user mode, kernel mode, and system calls
- [ ] Thread lifecycle; shared resources versus per-thread state
- [ ] Context switching; concurrency versus parallelism
- [ ] Process communication versus shared-memory coordination
- [ ] OS threads versus runtime-managed tasks; pools and bounded concurrency

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Basic program execution.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.
- **Start with this · Watch · YouTube:** [Neso Academy: Process Management](https://www.youtube.com/watch?v=OrM7nZcxXZU) — Start with the process/thread distinction and the resources a process owns.
- **Watch · YouTube:** [Neso Academy: Introduction to Threads](https://www.youtube.com/watch?v=LOfGJcVnvAk) — Compare single-threaded and multithreaded execution, shared state, and benefits.
- **Read · book chapter:** [OSTEP: Process API](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf) — Read fork, exec, and wait examples; predict child/parent output before running them.
- **Read · book chapter:** [OSTEP: Limited Direct Execution](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf) — Focus on user/kernel mode, traps, timer interrupts, and context switches.
- **Read · guide:** [Oracle Java tutorial: Defining and Starting a Thread](https://docs.oracle.com/javase/tutorial/essential/concurrency/runthread.html) — Use the short Thread/Runnable examples; the tutorial is JDK 8-era, so separate the model from current API choices.
- **Read · guide:** [Oracle Java tutorial: Executors](https://docs.oracle.com/javase/tutorial/essential/concurrency/executors.html) — Read the task/executor distinction and bounded pool responsibilities; use current APIs for implementation.
- **Read · guide:** [Python: concurrent.futures](https://docs.python.org/3/library/concurrent.futures.html) — Read Executor objects and ThreadPoolExecutor examples, especially the examples of futures waiting on one another.
- **Further reading:** [OSTEP: The Abstraction — The Process](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf) — Process state and OS abstractions. <a class="resource-details" href="/start-here/resource-catalog/#processes" aria-label="Resource details for OSTEP: The Abstraction — The Process">Resource details</a>
- **Further reading:** [OSTEP: Concurrency — An Introduction](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf) — Thread state, shared memory, and races. <a class="resource-details" href="/start-here/resource-catalog/#threads" aria-label="Resource details for OSTEP: Concurrency — An Introduction">Resource details</a>

## Practice

- Run a small CPU-heavy workload with one worker, several threads, and several processes. Record wall time, CPU time, and worker count. Explain which results depend on the language runtime and available cores.
- Choose process or thread isolation for a plugin that may crash. Explain communication and failure boundaries.
- Draw the execution model of a runtime you use, distinguishing application tasks, OS threads, and available CPU cores.

## Readiness check

Draw two processes with two threads each. Identify what can be shared, what is isolated, and what evidence you would collect before increasing worker count.

## Related topics

- [App lifecycle, process death, and state restoration](/specialization-paths/mobile-application-engineering/app-lifecycle-and-process-death/)
- [Kernel, user space, and system calls](/technical-foundations/cs-and-runtime-fundamentals/kernel-and-system-calls/)
- [Scheduling](/technical-foundations/cs-and-runtime-fundamentals/scheduling/)
- [Synchronization](/technical-foundations/cs-and-runtime-fundamentals/synchronization/)
- [Stack and heap](/technical-foundations/cs-and-runtime-fundamentals/stack-and-heap/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)
