---
title: "CPU architecture and instruction execution"
description: "Connect machine instructions, registers, cores, and hardware execution to software behavior."
sidebar:
  order: 16
---

## What it is

A CPU executes instructions defined by an instruction set architecture; registers hold small, fast execution state, while instructions operate on data or alter control flow. Microarchitecture implements that contract using pipelines, execution units, caches, and mechanisms such as branch prediction.

A core, hardware thread, and software thread are different abstractions. Instruction throughput depends on data dependencies, memory access, and hardware capabilities rather than clock frequency alone. Understand the general model before selecting architecture-specific optimizations.

## Why it matters

Connect machine instructions, registers, cores, and hardware execution to software behavior.

## What to know

- [ ] Instruction set versus microarchitecture; registers and program counter
- [ ] Fetch, decode, execute, load/store and control flow
- [ ] Pipelining, branches, out-of-order execution and dependencies
- [ ] Cores, hardware threads, vector instructions and parallelism
- [ ] CPU time, instructions, cycles, and performance-counter evidence

## Depth and priority

**Depth:** Explain. **Priority:** Core for this track. **Prerequisites:** Basic program execution.

## Learn

Start with the highlighted pick, then use the other resources to close specific gaps in **What to know**. You do not need to finish them all.

- **Start with this · Read · course notes:** [Cornell CS 3410: CPU Architecture](https://www.cs.cornell.edu/courses/cs3410/2026fa/notes/arch.html) — Read instruction processing and the CPU datapath as a concrete model.
- **Watch · YouTube:** [Computerphile: Inside the CPU](https://www.youtube.com/watch?v=IAkj32VPcUE) — Follow instructions, arithmetic, registers, and control at a conceptual level.
- **Watch · YouTube:** [How a Processor Works: Instruction Cycle](https://www.youtube.com/watch?v=D54q1CpMERI) — Trace fetch, decode, and execute; compare the simplified model with modern processors.
- **Read · course notes:** [Cornell CS 3410: Instruction Processing](https://www.cs.cornell.edu/courses/cs3410/2025sp/lectures/08-riscv-notes.pdf) — Use the instruction encoding and fetch-execute examples; syntax is illustrative.
- **Read · sample chapter:** [CS:APP: A Tour of Computer Systems](https://csapp.cs.cmu.edu/2e/ch1-preview.pdf) — Read the sample program's path through compilation and hardware execution.
- **Read · course notes:** [Cornell CS 5220: Single-core performance](https://www.cs.cornell.edu/courses/cs5220/2024fa/slides/03-single-core.html) — Connect processor behavior with bandwidth, locality, and instruction-level parallelism.
- **Read · sample chapter:** [CS:APP: The Memory Hierarchy](https://csapp.cs.cmu.edu/2e/ch6-preview.pdf) — Focus on storage hierarchy and locality.
- **Read · guide:** [Brendan Gregg: CPU Utilization is Wrong](https://www.brendangregg.com/blog/2017-05-09/cpu-utilization-is-wrong.html) — Understand why CPU time can include stalls and why instructions matter.

## Practice

- Draw the instruction path for a loop loading data, adding values, and branching; identify data dependencies.
- Compare two hypothetical workloads with equal CPU utilization but different instruction throughput and memory stalls.

## Readiness check

Explain why doubling clock speed or hardware threads does not necessarily double application throughput.

## Related topics

- [CPU caches, memory hierarchy, and locality](/technical-foundations/cs-and-runtime-fundamentals/cpu-caches-and-locality/)
- [Processes and threads](/technical-foundations/cs-and-runtime-fundamentals/processes-and-threads/)
- [CPU and memory bottlenecks](/technical-foundations/cs-and-runtime-fundamentals/cpu-and-memory-bottlenecks/)

[Back to Computer science and runtime fundamentals](/technical-foundations/cs-and-runtime-fundamentals/)
