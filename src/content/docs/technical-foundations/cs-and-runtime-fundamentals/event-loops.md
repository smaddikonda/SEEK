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

Start with the shortest explanation that addresses your gap. The videos and readings offer complementary routes; advanced talks and full API references are optional after the introductory examples. Java, Node.js, Go, and Linux illustrate particular implementations.

- **Watch · YouTube:** [Philip Roberts: What the heck is the event loop anyway?](https://www.youtube.com/watch?v=8aGhZQkoFbQ) — Visualize the call stack, callback queue, and asynchronous completion.
- **Watch · YouTube:** [Jake Archibald: In The Loop](https://www.youtube.com/watch?v=cCOL7MC4Pl0) — Browser-focused: compare tasks, microtasks, and rendering. Transfer the queue model, not browser phases, to Node.js.
- **Read · illustrated original article:** [Jake Archibald: Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/) — Run the animated ordering examples and predict callbacks before advancing each step.
- **Read · guide:** [MDN: Using microtasks in JavaScript with queueMicrotask](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide) — Read task versus microtask order and why recursively adding microtasks can starve other work.
- **Read · guide:** [Node.js: Don’t Block the Event Loop (or the Worker Pool)](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) — Read the event-loop/worker-pool distinction and bounded-work examples; start with the first half.
- **Read · guide:** [Node.js: worker_threads](https://nodejs.org/api/worker_threads.html) — Read the introduction and CPU-intensive-work example; compare pool reuse with spawning a worker per request.
- **Explore · diagnostic API:** [Node.js: monitorEventLoopDelay](https://nodejs.org/api/perf_hooks.html#perf_hooksmonitoreventloopdelayoptions) — Try the histogram example and distinguish delay from CPU utilization.
- **Further reading:** [Node.js: The Node.js Event Loop](https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick) — Event-loop phases, timers, and callback scheduling. <a class="resource-details" href="/start-here/resource-catalog/#event-loop" aria-label="Resource details for Node.js: The Node.js Event Loop">Resource details</a>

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

