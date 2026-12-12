---
title: "Scheduling"
description: "A field guide to scheduling."
sidebar:
  order: 2
---

## Definition

Scheduling decides which runnable work receives CPU time and when. An operating system schedules threads; a runtime or executor can add another scheduling layer for application tasks. Work waiting for I/O or a lock differs from work that is ready to run but waiting for CPU time.

Policies balance competing goals such as responsiveness, throughput, fairness, and turnaround time. Preemption allows the scheduler to interrupt execution. Context switches and migration between cores introduce costs, so adding workers can eventually reduce useful throughput.

Scheduling is also a capacity question. Runnable queues, CPU quotas, task priorities, and oversubscribed pools can affect latency even when application code has not changed. Distinguish the scheduling policy from the amount of CPU capacity actually available.

## Why it matters

Explaining queueing latency, choosing pool sizes, and diagnosing CPU contention.

## What to know

- [ ] Runnable, running, and blocked states
- [ ] Preemption, time slices, context switches, and fairness
- [ ] FIFO, shortest-job, round-robin, and feedback scheduling tradeoffs
- [ ] Starvation and priority inversion
- [ ] CPU-bound versus I/O-bound workloads; runtime pools and CPU quotas

## Depth and priority

**Depth:** Apply. **Priority:** Core for this track. **Prerequisites:** Processes and threads.

Explain the general model first; implementation details depend on the language, runtime, and operating system. Specialist internals are optional unless relevant to your work.

## Learn

Start with the shortest explanation that addresses your gap. The videos and readings offer complementary routes; advanced talks and full API references are optional after the introductory examples. Java, Node.js, Go, and Linux illustrate particular implementations.

- **Watch · YouTube:** [Neso Academy: Introduction to CPU Scheduling](https://www.youtube.com/watch?v=EWkQl0n0w5M) — Build the ready-queue model and distinguish CPU bursts from I/O waits.
- **Watch · YouTube:** [Neso Academy: Round Robin Scheduling — worked timing example](https://www.youtube.com/watch?v=7TpxxTNrcTg) — Trace preemption and calculate waiting and turnaround times.
- **Read · book chapter:** [OSTEP: Multi-level Feedback Queue](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf) — Work through the rules, starvation, and priority boosting; advanced tuning is optional.
- **Read · book chapter:** [OSTEP: Proportional Share Scheduling](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-lottery.pdf) — Compare proportional-share fairness with turnaround and responsiveness goals.
- **Read · guide:** [Kubernetes: CPU resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu) — Read CPU requests versus limits and throttling to connect scheduler theory with container latency.
- **Read · book chapter:** [OSTEP: Limited Direct Execution](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf) — Focus on user/kernel mode, traps, timer interrupts, and context switches.
- **Reference · Linux:** [Linux man-pages: sched(7)](https://man7.org/linux/man-pages/man7/sched.7.html) — Optional reference: policy overview and priority inversion, after the introductory scheduling material.
- **Further reading:** [OSTEP: Scheduling — Introduction](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf) — Comparing scheduling policies and metrics. <a class="resource-details" href="/start-here/resource-catalog/#scheduling" aria-label="Resource details for OSTEP: Scheduling — Introduction">Resource details</a>

## Practice

- Compare a pool with fewer, equal, and more workers than available cores on a CPU-heavy task. Measure throughput and latency rather than assuming more workers is better.
- Investigate a latency increase caused by CPU quotas despite low whole-machine utilization. Specify useful measurements.
- Explain how a high-priority task can wait behind lower-priority work holding a shared resource.

## Readiness check

Explain why a runnable task may wait and why a blocked task is different. Defend a pool-size starting point and describe the measurements that would change it.

## Related topics

[Processes and threads](/technical-foundations/cs-and-runtime-fundamentals/processes-and-threads/) · [Deadlocks](/technical-foundations/cs-and-runtime-fundamentals/deadlocks/) · [CPU and memory bottlenecks](/technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)

_Resources reviewed: December 12, 2026._

